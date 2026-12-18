// Local settings and attempts only. AudD does not report the remaining test allowance.
const preference = "music-wall.audd.enabled";
const attempts = "music-wall.audd.attempts";
const session = new Map<string, string>();
function read(key: string) {
  if (session.has(key)) return session.get(key);
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
    session.delete(key);
    return true;
  } catch {
    session.set(key, value);
    return false;
  }
}
export function lookupsEnabled() {
  return read(preference) !== "off";
}
export function setLookupsEnabled(value: boolean) {
  return write(preference, value ? "on" : "off");
}
export function attemptsToday(now = new Date()) {
  try {
    const log = JSON.parse(read(attempts) ?? "null");
    if (
      log?.day === now.toDateString() &&
      Number.isSafeInteger(log.count) &&
      log.count > 0
    )
      return log.count as number;
  } catch {}
  return 0;
}
export function countAttempt() {
  const now = new Date();
  write(
    attempts,
    JSON.stringify({ day: now.toDateString(), count: attemptsToday(now) + 1 }),
  );
}
export function requireEnabled() {
  if (!lookupsEnabled()) throw new Error("AudD lookups are off.");
}
