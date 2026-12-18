import { attemptsToday, setLookupsEnabled, lookupsEnabled } from "./lookups";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { identify, readMatch, explainError } from "./identify";
import { BeatClock, estimateTempo } from "./tempo";

const match = { title: "Title", artist: "Artist" };
const stop = vi.fn();
const stream = { getTracks: () => [{ stop }] };
const openMic = vi.fn();
const send = vi.fn();
class Recorder {
  static isTypeSupported() {
    return true;
  }
  state = "inactive";
  mimeType = "audio/webm";
  ondataavailable?: (e: { data: Blob }) => void;
  onstop?: () => void;
  start() {
    this.state = "recording";
  }
  stop() {
    this.state = "inactive";
    this.ondataavailable?.({ data: new Blob(["example"]) });
    this.onstop?.();
  }
}
beforeEach(() => {
  vi.useFakeTimers();
  const data = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => data.set(k, v),
  });
  vi.stubGlobal("window", globalThis);
  vi.stubGlobal("document", { hidden: false });
  vi.stubGlobal("navigator", {
    onLine: true,
    mediaDevices: { getUserMedia: openMic },
  });
  vi.stubGlobal("MediaRecorder", Recorder);
  vi.stubGlobal("fetch", send);
  openMic.mockResolvedValue(stream);
  send.mockResolvedValue({
    ok: true,
    json: async () => ({ status: "success", result: match }),
  });
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.resetAllMocks();
});
it("records once, releases before sending and strips extra provider fields", async () => {
  const updates = vi.fn();
  const result = identify(new AbortController().signal, updates);
  await vi.advanceTimersByTimeAsync(7999);
  expect(send).not.toHaveBeenCalled();
  await vi.advanceTimersByTimeAsync(1);
  expect(await result).toEqual(match);
  expect(stop).toHaveBeenCalledOnce();
  expect(stop.mock.invocationCallOrder[0]).toBeLessThan(
    send.mock.invocationCallOrder[0],
  );
  expect(send).toHaveBeenCalledOnce();
  expect(attemptsToday()).toBe(1);
  const [url, opts] = send.mock.calls[0];
  expect(url).toBe("https://api.audd.io/");
  expect(opts.credentials).toBe("omit");
  expect(opts.body.get("file").name).toBe("sample.webm");
  expect(opts.body.get("api_token")).toBe("test");
  expect(updates.mock.calls.flat()).toEqual([
    "permission",
    "listening",
    "searching",
  ]);
  expect(
    readMatch({ status: "success", result: { ...match, other: "ignored" } }),
  ).toEqual(match);
});
it("discards an unfinished clip when cancelled", async () => {
  const control = new AbortController();
  const result = identify(control.signal, vi.fn());
  await vi.advanceTimersByTimeAsync(4000);
  control.abort();
  await expect(result).rejects.toMatchObject({ name: "AbortError" });
  await vi.advanceTimersByTimeAsync(12000);
  expect(attemptsToday()).toBe(0);
  expect(stop).toHaveBeenCalledOnce();
  expect(send).not.toHaveBeenCalled();
});
it("releases late microphone permission without uploading", async () => {
  const control = new AbortController();
  const result = identify(control.signal, vi.fn());
  control.abort();
  await expect(result).rejects.toMatchObject({ name: "AbortError" });
  expect(stop).toHaveBeenCalledOnce();
  expect(send).not.toHaveBeenCalled();
});
it("does not send a clip if the page is hidden", async () => {
  const result = identify(new AbortController().signal, vi.fn());
  await vi.advanceTimersByTimeAsync(300);
  vi.stubGlobal("document", { hidden: true });
  const checked = expect(result).rejects.toThrow(/hidden/);
  await vi.advanceTimersByTimeAsync(8000);
  await checked;
  expect(stop).toHaveBeenCalledOnce();
  expect(send).not.toHaveBeenCalled();
});
it("leaves an existing mic alone by using an independent clone", async () => {
  const mic = { clone: vi.fn(() => ({ stop })), stop: vi.fn() };
  vi.stubGlobal(
    "MediaStream",
    class {
      constructor(private tracks: unknown[]) {}
      getTracks() {
        return this.tracks;
      }
    },
  );
  const result = identify(
    new AbortController().signal,
    vi.fn(),
    mic as unknown as MediaStreamTrack,
  );
  await vi.advanceTimersByTimeAsync(8000);
  await result;
  expect(openMic).not.toHaveBeenCalled();
  expect(stop).toHaveBeenCalledOnce();
  expect(mic.stop).not.toHaveBeenCalled();
});
it("fails before asking for a mic when offline", async () => {
  vi.stubGlobal("navigator", { onLine: false });
  await expect(identify(new AbortController().signal, vi.fn())).rejects.toThrow(
    /internet/,
  );
  expect(openMic).not.toHaveBeenCalled();
});
it("handles denial", async () => {
  const err = new DOMException("Blocked", "NotAllowedError");
  openMic.mockRejectedValue(err);
  await expect(identify(new AbortController().signal, vi.fn())).rejects.toBe(
    err,
  );
  expect(explainError(err)).toMatch(/declined/);
  expect(send).not.toHaveBeenCalled();
});
it("times out once without retrying", async () => {
  send.mockImplementationOnce(
    (_, opts) =>
      new Promise((_, reject) =>
        opts.signal.addEventListener("abort", () => reject(new Error())),
      ),
  );
  const result = expect(
    identify(new AbortController().signal, vi.fn()),
  ).rejects.toThrow(/too long/);
  await vi.advanceTimersByTimeAsync(24000);
  await result;
  expect(send).toHaveBeenCalledOnce();
  expect(stop).toHaveBeenCalledOnce();
});
it("distinguishes no match from trial limits and malformed replies", () => {
  expect(readMatch({ status: "success", result: null })).toBeNull();
  expect(() =>
    readMatch({ status: "error", error: { error_code: 901 } }),
  ).toThrow(/limit/);
  expect(() =>
    readMatch({ status: "success", result: { title: "" } }),
  ).toThrow();
});
it("estimates a steady pulse and drops stale or irregular tempos", () => {
  expect(estimateTempo([0.5, 0.51, 0.49, 0.5])).toBe(120);
  expect(estimateTempo([0.7, 0.5, 0.35, 1.2])).toBeNull();
  const clock = new BeatClock();
  let result;
  for (let i = 0; i < 8; i++) {
    result = clock.sample(i * 0.625, 0.83, false);
    clock.sample(i * 0.625 + 0.25, 0, false);
  }
  expect(result).toBe(96);
  expect(clock.sample(10, 0, false)).toBeNull();
});

it("defaults to on without starting a lookup and blocks the microphone when off", async () => {
  expect(lookupsEnabled()).toBe(true);
  expect(send).not.toHaveBeenCalled();
  setLookupsEnabled(false);
  await expect(identify(new AbortController().signal, vi.fn())).rejects.toThrow(
    /off/,
  );
  expect(openMic).not.toHaveBeenCalled();
  expect(attemptsToday()).toBe(0);
  setLookupsEnabled(true);
  expect(lookupsEnabled()).toBe(true);
  expect(send).not.toHaveBeenCalled();
});
it("checks the stored preference again before sending a completed recording", async () => {
  const result = expect(
    identify(new AbortController().signal, vi.fn()),
  ).rejects.toThrow(/off/);
  await vi.advanceTimersByTimeAsync(3000);
  setLookupsEnabled(false);
  await vi.advanceTimersByTimeAsync(5000);
  await result;
  expect(stop).toHaveBeenCalledOnce();
  expect(send).not.toHaveBeenCalled();
  expect(attemptsToday()).toBe(0);
});
it("counts a no-match and a rejected request once each and rolls over at local midnight", async () => {
  vi.setSystemTime(new Date(2026, 11, 18, 23, 58));
  send.mockResolvedValueOnce({
    ok: true,
    json: async () => ({ status: "success", result: null }),
  });
  const first = identify(new AbortController().signal, vi.fn());
  await vi.advanceTimersByTimeAsync(8000);
  expect(await first).toBeNull();
  expect(attemptsToday()).toBe(1);
  send.mockResolvedValueOnce({ ok: false, status: 429 });
  const next = expect(
    identify(new AbortController().signal, vi.fn()),
  ).rejects.toThrow(/limit/);
  await vi.advanceTimersByTimeAsync(8000);
  await next;
  expect(attemptsToday()).toBe(2);
  vi.setSystemTime(new Date(2026, 11, 19));
  expect(attemptsToday()).toBe(0);
});
