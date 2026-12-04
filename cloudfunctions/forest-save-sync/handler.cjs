"use strict";

const maxSnapshotBytes = 2 * 1024 * 1024;
const voucherAmounts = new Set([1, 2, 5, 10, 20, 50]);
const validWriteId = id => typeof id === "string" && /^[\w-]{1,64}$/.test(id);

function createSaveHandler({ getUid, load, compareAndSet, now = () => new Date() }) {
  return async event => {
    try {
      const uid = getUid();
      if (!uid || uid !== event?.expectedUid) return { ok: false, code: "LOGIN_REQUIRED" };

      const batchExchange = event.voucherBatchExchange !== undefined;
      if (batchExchange || event.voucherExchange !== undefined || event.listForestVouchers === true) {
        if (event.experiment !== undefined) return { ok: false, code: "INVALID_SAVE" };
        const cloud = await load(uid, "daily");
        const vouchers = cloud?.forestVouchers ?? [];
        if (event.listForestVouchers === true) return { ok: true, vouchers };
        const exchange = (batchExchange ? event.voucherBatchExchange : event.voucherExchange) ?? {};
        const { id, revision, amountYuan = 1 } = exchange;
        const quantity = batchExchange ? exchange.quantity : 1;
        if (!validWriteId(id) || !Number.isSafeInteger(revision) || revision < 0 || revision >= Number.MAX_SAFE_INTEGER ||
            !voucherAmounts.has(amountYuan) || !Number.isSafeInteger(quantity) || quantity < 1) {
          return { ok: false, code: "INVALID_VOUCHER" };
        }
        const amountCents = amountYuan * 100;
        const goldCost = amountCents * quantity;
        if (!Number.isSafeInteger(goldCost)) return { ok: false, code: "INVALID_VOUCHER" };
        const voucherId = `voucher:forest:${id}`;
        const issued = vouchers.find(voucher => voucher.id === voucherId);
        if (issued) {
          const result = { ok: true, amountYuan: issued.amountCents / 100 };
          if (batchExchange) result.quantity = 1 + vouchers.filter(voucher => voucher.id.startsWith(voucherId + ":")).length;
          return result;
        }
        if (!cloud || cloud.revision !== revision) return { ok: false, code: "VOUCHER_RETRY" };
        const gold = cloud.snapshot.player?.gold;
        if (!Number.isSafeInteger(gold) || gold < goldCost) return { ok: false, code: "INSUFFICIENT_GOLD" };
        const exchangedAt = now();
        const day = new Date(exchangedAt.getTime() + 8 * 60 * 60 * 1000).toISOString().slice(0, 10);
        const voucher = {
          id: voucherId, type: "voucher", source: "forest", amountCents, savingsCents: 0,
          periodStart: day, periodEnd: day, validFrom: day, validThrough: "9999-12-31",
        };
        if (quantity * Buffer.byteLength(JSON.stringify(voucher)) > maxSnapshotBytes) return { ok: false, code: "TOO_LARGE" };
        const nextVouchers = [...vouchers, voucher];
        for (let number = 2; number <= quantity; number++) {
          nextVouchers.push({ ...voucher, id: `${voucherId}:${number}` });
        }
        const snapshot = {
          ...cloud.snapshot,
          voucherGoldSpent: (cloud.snapshot.voucherGoldSpent ?? 0) + goldCost,
          player: { ...cloud.snapshot.player, gold: gold - goldCost },
        };
        const next = { revision: revision + 1, writeId: voucherId, snapshot, forestVouchers: nextVouchers, updatedAt: exchangedAt.toISOString() };
        if (Buffer.byteLength(JSON.stringify(next)) > maxSnapshotBytes) return { ok: false, code: "TOO_LARGE" };
        if (!(await compareAndSet(uid, revision, next, "daily"))) return { ok: false, code: "VOUCHER_RETRY" };
        return batchExchange ? { ok: true, amountYuan, quantity } : { ok: true, amountYuan };
      }

      // Nested requests have no top-level revision, so old deployments reject them before touching daily saves.
      const experiment = event.experiment !== undefined;
      const scope = experiment ? "experiment" : "daily";
      const payload = experiment ? event.experiment : event;
      if (!payload || typeof payload !== "object" || Array.isArray(payload)) return { ok: false, code: "INVALID_SAVE" };
      const { revision, snapshot, writeId } = payload;
      const responseScope = experiment ? { scope } : {};
      if (!Number.isSafeInteger(revision) || revision < 0) return { ok: false, code: "INVALID_SAVE" };
      if (writeId === undefined && snapshot === undefined) {
        const cloud = await load(uid, scope);
        if (!cloud || cloud.revision === revision) return { ...responseScope, ok: true, revision: cloud?.revision ?? 0 };
        return { ...responseScope, ok: true, revision: cloud.revision, snapshot: cloud.snapshot };
      }

      if (!validWriteId(writeId) ||
        revision >= Number.MAX_SAFE_INTEGER || !Array.isArray(snapshot?.entries) || !Array.isArray(snapshot.trees)) {
        return { ok: false, code: "INVALID_SAVE" };
      }
      if (Buffer.byteLength(JSON.stringify(snapshot)) > maxSnapshotBytes) return { ...responseScope, ok: false, code: "TOO_LARGE" };
      const previous = scope === "daily" ? await load(uid, scope) : undefined;
      if (scope === "daily" && (snapshot.voucherGoldSpent ?? 0) !== (previous?.snapshot.voucherGoldSpent ?? 0)) {
        return previous ? { ok: false, code: "CONFLICT", revision: previous.revision, snapshot: previous.snapshot }
          : { ok: false, code: "INVALID_SAVE" };
      }
      const next = { revision: revision + 1, writeId, snapshot, updatedAt: now().toISOString() };
      if (await compareAndSet(uid, revision, next, scope)) return { ...responseScope, ok: true, revision: next.revision };
      const cloud = await load(uid, scope);
      // A write can succeed even when the browser never receives its response.
      if (cloud?.writeId === writeId && cloud.revision === next.revision) return { ...responseScope, ok: true, revision: cloud.revision };
      if (!cloud) return { ok: false, code: "SAVE_UNAVAILABLE" };
      return { ...responseScope, ok: false, code: "CONFLICT", revision: cloud.revision, snapshot: cloud.snapshot };
    } catch {
      return { ok: false, code: "SAVE_UNAVAILABLE" };
    }
  };
}

module.exports = { createSaveHandler };
