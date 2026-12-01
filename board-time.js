const yibiBoardTasksKey = "time-efficiency-tasks-v1";

function yibiBoardStorageKey(uid, key) {
  return `life-forest-yibi-board:${uid || "guest"}:${key}`;
}

function yibiBoardOccupiedMinutes(tasks, rangeStart, rangeEnd) {
  if (!(rangeStart < rangeEnd)) return 0;
  const intervals = [];
  for (const task of tasks) {
    const deletedAt = Number(task?.deletedAt);
    if (!task || Number.isFinite(deletedAt) && Math.round(deletedAt) > 0) continue;
    const sessions = Array.isArray(task.sessions) && task.sessions.length ? task.sessions
      : [{ startAt: task.startAt || task.start, endAt: task.endAt || task.end }];
    for (const session of sessions) {
      if (!session?.startAt || !session.endAt) continue;
      const startAt = new Date(String(session.startAt));
      const endAt = new Date(String(session.endAt));
      const start = Math.max(startAt.setSeconds(0, 0), rangeStart);
      const end = Math.min(endAt.setSeconds(0, 0), rangeEnd);
      if (end - start >= 30_000) intervals.push([start, end]);
    }
  }
  intervals.sort((a, b) => a[0] - b[0]);
  let covered = 0;
  let end = -Infinity;
  for (const [start, stop] of intervals) {
    covered += Math.max(0, stop - Math.max(start, end));
    end = Math.max(end, stop);
  }
  return Math.round(covered / 60_000);
}
