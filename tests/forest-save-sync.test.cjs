"use strict";

const assert = require("node:assert/strict");
const { test } = require("node:test");
const { createForestSaveSync } = require("../save-sync.js");
const { createSaveHandler } = require("../cloudfunctions/forest-save-sync/handler.cjs");

const legacyKey = "life-forest-v2";
const experimentKey = "life-forest-experiment-v1";
const snapshot = (name, entries = []) => ({
  entries, trees: [], player: { name, xp: 420, avatar: "data:image/png;base64,AA==" },
});

function makeStorage() {
  const records = new Map();
  return {
    getItem: key => records.get(key) ?? null,
    setItem: (key, value) => records.set(key, value),
  };
}

function makeCloud() {
  const records = new Map();
  const experimentRecords = new Map();
  const collections = { daily: records, experiment: experimentRecords };
  const handle = uid => createSaveHandler({
    getUid: () => uid,
    load: async (key, scope) => collections[scope].get(key),
    compareAndSet: async (key, base, next, scope) => {
      const records = collections[scope];
      if ((records.get(key)?.revision ?? 0) !== base) return false;
      records.set(key, { ...records.get(key), ...next });
      return true;
    },
  });
  return { handle, records, experimentRecords };
}

function makeClient(storage = makeStorage(), key = legacyKey, online = () => true) {
  const statuses = [];
  const sync = createForestSaveSync({
    legacyKey: key, storage, onChange: () => sync.read(), onStatus: status => statuses.push(status),
    schedule: () => {}, online, visible: () => true,
  });
  return { sync, storage, statuses };
}

test("imports existing progress once and loads the full save on another device", async () => {
  const { handle } = makeCloud();
  const { sync: local, storage } = makeClient();
  const { sync: pages } = makeClient();
  const save = snapshot("森林旅人", [{ id: "grant", kind: "sample", reward: 50, collected: true }]);
  storage.setItem(legacyKey, JSON.stringify(save));
  local.connect("owner", handle("owner"));
  await local.sync();
  pages.connect("owner", handle("owner"));
  await pages.sync();
  assert.deepEqual(pages.read(), save);
  assert.equal(storage.getItem(legacyKey), JSON.stringify(save));
  local.connect("another", handle("another"));
  await local.sync();
  assert.equal(local.read(), null);
  local.connect("owner", handle("owner"));
  assert.deepEqual(local.read(), save);
});

test("a stale device cannot erase a newer version and keeps both saves on conflict", async () => {
  const { handle, records } = makeCloud();
  const { sync: local } = makeClient();
  const { sync: phone, storage, statuses } = makeClient();
  local.connect("owner", handle("owner"));
  local.write(snapshot("原始存档", [{ id: "old" }]));
  await local.sync();
  phone.connect("owner", handle("owner"));
  await phone.sync();
  phone.write(snapshot("离线改过", [{ id: "old" }]));
  local.write(snapshot("删除行动"));
  await local.sync();
  await phone.sync();
  assert.equal(statuses.at(-1), "conflict");
  assert.equal(phone.read().player.name, "离线改过");
  assert.equal(records.get("owner").snapshot.player.name, "删除行动");
  phone.resolveConflict("cloud");
  assert.equal(phone.read().entries.length, 0);
  assert.equal(JSON.parse(storage.getItem(phone.key() + ":backup")).snapshot.player.name, "离线改过");
});

test("journal notes keep all pages across device sync, reload and account switches", async () => {
  const { handle } = makeCloud();
  const { sync: desktop } = makeClient();
  const { sync: phone, storage } = makeClient();
  const now = new Date().toISOString();
  const todayNotes = { activePageId: "new", pages: [
    {
      id: "new", title: "这一年的 AI 使用记录", content: "今日安排\n✅ 完成\n<原样保留>", createdAt: now, updatedAt: now,
      html: "<b>今日安排</b>\n✅ 完成\n&lt;原样保留&gt;", layout: "split",
      leftTitle: "待验证", rightTitle: "已验证", rightContent: "对照内容",
      rightHtml: '<font color="#245eb0">对照内容</font>',
    },
    { id: "old", content: "往日记录".repeat(2500), createdAt: now, updatedAt: now },
  ] };
  desktop.connect("owner", handle("owner"));
  desktop.write({ ...snapshot("笔记主人"), todayNotes });
  await desktop.sync();
  phone.connect("owner", handle("owner"));
  await phone.sync();
  assert.deepEqual(phone.read().todayNotes, todayNotes);
  const { sync: reloaded } = makeClient(storage);
  reloaded.connect("owner", handle("owner"));
  assert.deepEqual(reloaded.read().todayNotes, todayNotes);
  reloaded.connect("another", handle("another"));
  await reloaded.sync();
  assert.equal(reloaded.read(), null);
  reloaded.connect("owner", handle("owner"));
  assert.deepEqual(reloaded.read().todayNotes, todayNotes);
});

test("a late response cannot overwrite edits made while uploading", async () => {
  const { handle, records } = makeCloud();
  const { sync } = makeClient();
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  sync.connect("owner", async request => {
    await gate;
    return handle("owner")(request);
  });
  sync.write(snapshot("第一笔"));
  const uploading = sync.sync();
  sync.write(snapshot("第二笔"));
  release();
  await uploading;
  assert.equal(sync.read().player.name, "第二笔");
  await sync.sync();
  assert.equal(records.get("owner").snapshot.player.name, "第二笔");
});

test("a lost response keeps local progress and retries the same write after a reload", async () => {
  const { handle, records } = makeCloud();
  const { sync, storage, statuses } = makeClient();
  sync.connect("owner", async request => {
    await handle("owner")(request);
    throw new Error("connection closed");
  });
  const progress = snapshot("断网前的存档");
  sync.write(progress);
  await sync.sync();
  assert.equal(statuses.at(-1), "unavailable");
  assert.deepEqual(sync.read(), progress);

  const { sync: reloaded, statuses: restoredStatuses } = makeClient(storage);
  reloaded.connect("owner", handle("owner"));
  await reloaded.sync();
  assert.equal(restoredStatuses.at(-1), "synced");
  assert.equal(records.get("owner").revision, 1);
  assert.deepEqual(reloaded.read(), progress);
});

test("switching accounts ignores the previous account's delayed cloud read", async () => {
  const { sync } = makeClient();
  let respond;
  sync.connect("owner", () => new Promise(resolve => { respond = resolve; }));
  const loading = sync.sync();
  const { handle } = makeCloud();
  sync.connect("another", handle("another"));
  sync.write(snapshot("另一个账号"));
  respond({ ok: true, revision: 1, snapshot: snapshot("原账号") });
  await loading;
  await sync.sync();
  assert.equal(sync.read().player.name, "另一个账号");
});

test("concurrent first uploads save once, and a retry of the same write succeeds", async () => {
  const { handle } = makeCloud();
  const request = (name, writeId) => ({ expectedUid: "owner", revision: 0, snapshot: snapshot(name), writeId });
  const first = request("第一个设备", "first");
  const second = request("第二个设备", "second");
  const results = await Promise.all([handle("owner")(first), handle("owner")(second)]);
  assert.equal(results.filter(result => result.code === "CONFLICT").length, 1);
  assert.deepEqual(await handle("owner")(first), { ok: true, revision: 1 });
  assert.equal((await handle("other")(first)).code, "LOGIN_REQUIRED");
  assert.equal((await handle(undefined)(first)).code, "LOGIN_REQUIRED");
});

test("experiment sync imports existing progress and keeps farm and account saves independent", async () => {
  const { handle, records, experimentRecords } = makeCloud();
  const requestExperiment = uid => ({ expectedUid, ...experiment }) => handle(uid)({ expectedUid, experiment });
  const { sync: daily, storage } = makeClient();
  const { sync: experiment } = makeClient(storage, experimentKey);
  const { sync: phone } = makeClient(makeStorage(), experimentKey);
  const dailySave = snapshot("日常田");
  const experimentSave = {
    ...snapshot("试验田", [{ id: "experiment:starter", kind: "sample", reward: 100, collected: true }]),
    trees: [{ plot: 4, species: "pumpkin" }],
    experimentExpansions: [[4]], allPlantsUnlocked: true, warehouse: { pumpkin: 3 },
  };
  storage.setItem(experimentKey, JSON.stringify(experimentSave));
  daily.connect("owner", handle("owner"));
  daily.write(dailySave);
  experiment.connect("owner", requestExperiment("owner"));
  await Promise.all([daily.sync(), experiment.sync()]);
  assert.deepEqual(records.get("owner").snapshot, dailySave);
  assert.deepEqual(experimentRecords.get("owner").snapshot, experimentSave);
  assert.equal(storage.getItem(experimentKey), JSON.stringify(experimentSave));

  phone.connect("owner", requestExperiment("owner"));
  await phone.sync();
  assert.deepEqual(phone.read(), experimentSave);
  phone.write({ ...experimentSave, trees: [] });
  await phone.sync();
  await experiment.sync();
  assert.deepEqual(experiment.read().trees, []);
  assert.equal(records.get("owner").revision, 1);
  assert.equal(experimentRecords.get("owner").revision, 2);

  phone.connect("another", requestExperiment("another"));
  await phone.sync();
  assert.equal(phone.read(), null);
  assert.equal((await requestExperiment("another")({ expectedUid: "owner", revision: 0 })).code, "LOGIN_REQUIRED");
  assert.equal((await handle("owner")({ expectedUid: "owner", revision: 0, experiment: null })).code, "INVALID_SAVE");
});

test("offline experiment edits conflict safely with changes from another device", async () => {
  const { handle, experimentRecords } = makeCloud();
  const request = ({ expectedUid, ...experiment }) => handle("owner")({ expectedUid, experiment });
  const { sync: desktop } = makeClient(makeStorage(), experimentKey);
  let online = true;
  const { sync: phone, storage, statuses } = makeClient(makeStorage(), experimentKey, () => online);
  desktop.connect("owner", request);
  desktop.write(snapshot("原试验田"));
  await desktop.sync();
  phone.connect("owner", request);
  await phone.sync();

  online = false;
  phone.write(snapshot("离线更改"));
  await phone.sync();
  assert.equal(statuses.at(-1), "offline");
  desktop.write(snapshot("桌面更改"));
  await desktop.sync();
  online = true;
  await phone.sync();
  assert.equal(statuses.at(-1), "conflict");
  assert.equal(experimentRecords.get("owner").snapshot.player.name, "桌面更改");

  phone.resolveConflict("local");
  await phone.sync();
  assert.equal(experimentRecords.get("owner").snapshot.player.name, "离线更改");
  assert.equal(JSON.parse(storage.getItem(phone.key() + ":backup")).snapshot.player.name, "桌面更改");
});

test("one exchange atomically deducts 100 gold and issues a single voucher through concurrent requests", async () => {
  const { handle, records } = makeCloud();
  const save = { ...snapshot("庄园"), player: { gold: 100 } };
  await handle("owner")({ expectedUid: "owner", revision: 0, writeId: "initial", snapshot: save });
  const request = (id, revision = 1, amountYuan) => handle("owner")({ expectedUid: "owner", voucherExchange: { id, revision, amountYuan } });
  const results = await Promise.all([request("first"), request("second")]);
  assert.equal(results.filter(result => result.ok).length, 1);
  const record = records.get("owner");
  assert.equal(record.snapshot.player.gold, 0);
  assert.equal(record.snapshot.voucherGoldSpent, 100);
  assert.equal(record.forestVouchers.length, 1);
  assert.equal(record.forestVouchers[0].amountCents, 100);
  const issuedId = record.forestVouchers[0].id.split(":").at(-1);
  assert.deepEqual(await request(issuedId), { ok: true, amountYuan: 1 });
  assert.deepEqual(await request(issuedId, 2, 50), { ok: true, amountYuan: 1 });
  assert.equal((await request("third", 2)).code, "INSUFFICIENT_GOLD");
  assert.equal((await handle("another")({ expectedUid: "owner", listForestVouchers: true })).code, "LOGIN_REQUIRED");
  assert.deepEqual((await handle("another")({ expectedUid: "another", listForestVouchers: true })).vouchers, []);
  assert.equal((await handle("owner")({ expectedUid: "owner", experiment: {}, listForestVouchers: true })).code, "INVALID_SAVE");
  assert.equal((await handle("owner")({ expectedUid: "owner", revision: 2, writeId: "stale", snapshot: save })).code, "CONFLICT");
  assert.deepEqual(records.get("owner"), record);
});

test("all six voucher denominations charge 100 gold per yuan and appear in the linked backpack", async () => {
  const { handle, records } = makeCloud();
  const save = { ...snapshot("庄园"), player: { gold: 8800 } };
  await handle("owner")({ expectedUid: "owner", revision: 0, writeId: "initial", snapshot: save });
  const request = (amountYuan, revision) => handle("owner")({
    expectedUid: "owner", voucherExchange: { id: `voucher-${amountYuan}`, revision, amountYuan },
  });
  assert.equal((await request(3, 1)).code, "INVALID_VOUCHER");
  const amounts = [1, 2, 5, 10, 20, 50];
  let remaining = save.player.gold;
  for (const [index, amountYuan] of amounts.entries()) {
    assert.deepEqual(await request(amountYuan, index + 1), { ok: true, amountYuan });
    remaining -= amountYuan * 100;
    assert.equal(records.get("owner").snapshot.player.gold, remaining);
  }
  const { vouchers } = await handle("owner")({ expectedUid: "owner", listForestVouchers: true });
  assert.deepEqual(vouchers.map(voucher => voucher.amountCents), [100, 200, 500, 1000, 2000, 5000]);
});

test("batch redemption charges once and issues separate vouchers, with no partial exchange", async () => {
  const { handle, records } = makeCloud();
  const request = handle("owner");
  const save = { ...snapshot("庄园"), player: { gold: 1100 } };
  await request({ expectedUid: "owner", revision: 0, writeId: "initial", snapshot: save });
  const exchange = (id, quantity, revision = 1) => request({
    expectedUid: "owner", voucherBatchExchange: { id, revision, amountYuan: 5, quantity },
  });

  for (const quantity of [undefined, 0, 1.5, Number.MAX_SAFE_INTEGER]) {
    assert.equal((await exchange("invalid", quantity)).code, "INVALID_VOUCHER");
  }
  assert.equal((await exchange("over-budget", 3)).code, "INSUFFICIENT_GOLD");
  assert.equal(records.get("owner").snapshot.player.gold, 1100);
  assert.equal(records.get("owner").forestVouchers, undefined);

  const results = await Promise.all([exchange("first", 2), exchange("second", 2)]);
  const winner = results[0].ok ? "first" : "second";
  assert.equal(results.filter(result => result.ok).length, 1);
  assert.deepEqual(await exchange(winner, 3, 2), { ok: true, amountYuan: 5, quantity: 2 });
  const record = records.get("owner");
  assert.equal(record.snapshot.player.gold, 100);
  assert.equal(record.snapshot.voucherGoldSpent, 1000);
  const { vouchers } = await request({ expectedUid: "owner", listForestVouchers: true });
  assert.deepEqual(vouchers.map(voucher => voucher.amountCents), [500, 500]);
  assert.equal(new Set(vouchers.map(voucher => voucher.id)).size, 2);
});

test("retrying a batch after a lost response preserves its denomination and quantity", async () => {
  const { handle, records } = makeCloud();
  const { sync: desktop, storage } = makeClient();
  desktop.connect("owner", async request => {
    const result = await handle("owner")(request);
    if (request.voucherBatchExchange) throw new Error("response was lost");
    return result;
  });
  desktop.write({ ...snapshot("庄园"), player: { gold: 650 } });
  await desktop.sync();
  assert.equal((await desktop.redeemForestVoucher(2, 3)).code, "SAVE_UNAVAILABLE");

  const { sync: afterReload } = makeClient(storage);
  afterReload.connect("owner", handle("owner"));
  const pending = { ok: false, code: "VOUCHER_PENDING", amountYuan: 2, quantity: 3 };
  assert.deepEqual(await afterReload.redeemForestVoucher(2, 2), pending);
  assert.deepEqual(await afterReload.redeemForestVoucher(1, 3), pending);
  assert.deepEqual(await afterReload.redeemForestVoucher(2, 3), { ok: true, amountYuan: 2, quantity: 3 });
  assert.equal(afterReload.read().player.gold, 50);
  assert.equal(records.get("owner").forestVouchers.length, 3);
});

test("a lost exchange response can be retried after reload and conflicts keep the original gold deduction", async () => {
  const { handle, records } = makeCloud();
  const { sync: desktop, storage } = makeClient();
  const { sync: offlineDevice } = makeClient();
  desktop.connect("owner", async request => {
    const result = await handle("owner")(request);
    if (request.voucherExchange) throw new Error("response was lost");
    return result;
  });
  const original = { ...snapshot("庄园"), player: { gold: 230 } };
  desktop.write(original);
  await desktop.sync();
  offlineDevice.connect("owner", handle("owner"));
  await offlineDevice.sync();
  offlineDevice.write({ ...original, player: { gold: 235 }, note: "离线改动" });
  assert.equal((await desktop.redeemForestVoucher()).code, "SAVE_UNAVAILABLE");
  const { sync: afterReload } = makeClient(storage);
  afterReload.connect("owner", handle("owner"));
  assert.deepEqual(await afterReload.redeemForestVoucher(2), { ok: false, code: "VOUCHER_PENDING", amountYuan: 1 });
  // The first released client stored the pending request as a plain ID.
  const pendingKey = `${afterReload.key()}:voucher-exchange`;
  storage.setItem(pendingKey, JSON.parse(storage.getItem(pendingKey)).id);
  assert.deepEqual(await afterReload.redeemForestVoucher(), { ok: true, amountYuan: 1 });
  assert.equal(afterReload.read().player.gold, 130);
  await offlineDevice.sync();
  offlineDevice.resolveConflict("local");
  await offlineDevice.sync();
  const record = records.get("owner");
  assert.equal(record.snapshot.player.gold, 135);
  assert.equal(record.snapshot.note, "离线改动");
  assert.equal(record.forestVouchers.length, 1);
});
