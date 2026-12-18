import { requireEnabled, countAttempt } from "./lookups";
export type Song = { title: string; artist: string };
export type Phase = "permission" | "listening" | "searching";
export const sampleSeconds = 8;

export function readMatch(data: unknown): Song | null {
  const { status, result, error } = (data ?? {}) as {
    status?: string;
    result?: Song | null;
    error?: { error_code?: number };
  };
  if (status === "success") {
    if (result === null) return null;
    if (
      typeof result?.artist === "string" &&
      typeof result.title === "string" &&
      result.title.trim() &&
      result.artist.trim()
    ) {
      return {
        title: result.title.trim().slice(0, 240),
        artist: result.artist.trim().slice(0, 240),
      };
    }
  }
  if ([19, 900, 901, 902, 903].includes(Number(error?.error_code)))
    throw new Error(
      "The free trial is unavailable or at its limit. Try Shazam or come back tomorrow.",
    );
  throw new Error(
    "AudD couldn’t read this clip. Try Shazam or check your connection.",
  );
}

// AudD documents "test" for limited, no-account evaluations. There is no
// private API key, billing account, retry or automatic background request.
export async function queryAudD(form: FormData, signal: AbortSignal) {
  form.set("api_token", "test");
  const response = await fetch("https://api.audd.io/", {
    method: "POST",
    body: form,
    credentials: "omit",
    redirect: "error",
    referrerPolicy: "no-referrer",
    signal,
  });
  if (response.status === 429)
    throw new Error("AudD’s trial limit has been reached. Try Shazam instead.");
  if (!response.ok)
    throw new Error("Song ID is unavailable right now. Try Shazam instead.");
  return readMatch(await response.json());
}

export function record(
  stream: MediaStream,
  signal: AbortSignal,
  started: () => void,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const type = [
      "audio/webm;codecs=opus",
      "audio/mp4",
      "audio/ogg;codecs=opus",
    ].find((t) => MediaRecorder.isTypeSupported(t));
    const recorder = new MediaRecorder(
      stream,
      type ? { mimeType: type } : undefined,
    );
    const chunks: Blob[] = [];
    let timer: number,
      watchdog: number,
      ready = false,
      finished = false;
    const start = performance.now();
    function finish(error?: Error) {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      clearTimeout(watchdog);
      signal.removeEventListener("abort", cancel);
      recorder.onstop = recorder.ondataavailable = recorder.onerror = null;
      if (recorder.state !== "inactive") recorder.stop();
      if (error) {
        reject(error);
        return;
      }
      const clip = new Blob(chunks, {
        type: recorder.mimeType || chunks[0]?.type,
      });
      if (!ready || !clip.size || clip.size > 4000000)
        reject(new Error("The microphone was interrupted. No clip was sent."));
      else resolve(clip);
    }
    const cancel = () => finish(new DOMException("Cancelled", "AbortError"));
    recorder.ondataavailable = (event) => {
      if (event.data.size) chunks.push(event.data);
    };
    recorder.onerror = () =>
      finish(new Error("The microphone stopped. No clip was sent."));
    recorder.onstop = () => finish();
    recorder.start();
    signal.addEventListener("abort", cancel, { once: true });
    timer = window.setTimeout(() => {
      if (
        performance.now() - start > sampleSeconds * 1000 + 500 ||
        recorder.state !== "recording"
      ) {
        finish(new Error("Recording interrupted. No clip was sent."));
        return;
      }
      ready = true;
      recorder.stop();
    }, sampleSeconds * 1000);
    watchdog = window.setTimeout(
      () => finish(new Error("Microphone timeout. No clip was sent.")),
      (sampleSeconds + 3) * 1000,
    );
    started();
  });
}

export async function identify(
  signal: AbortSignal,
  progress: (phase: Phase) => void,
  activeMic?: MediaStreamTrack,
) {
  requireEnabled();
  if (!navigator.onLine)
    throw new Error(
      "Song ID needs an internet connection. Your saved songs are available offline.",
    );
  if (
    !navigator.mediaDevices?.getUserMedia ||
    typeof MediaRecorder === "undefined"
  )
    throw new Error(
      "Try Shazam or open Music Wall in a browser with microphone support.",
    );
  signal.throwIfAborted();
  progress("permission");
  // Clone only an already active room microphone. Never read tab audio or queued files.
  const stream = activeMic
    ? new MediaStream([activeMic.clone()])
    : await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
        video: false,
      });
  let clip: Blob;
  try {
    signal.throwIfAborted();
    if (document.hidden) throw new Error("Keep Music Wall visible to listen.");
    clip = await record(stream, signal, () => progress("listening"));
  } finally {
    stream.getTracks().forEach((track) => track.stop());
  }
  signal.throwIfAborted();
  if (document.hidden)
    throw new Error("Music Wall was hidden. No clip was sent.");
  const form = new FormData();
  const ext = clip.type.includes("mp4")
    ? "m4a"
    : clip.type.includes("ogg")
      ? "ogg"
      : "webm";
  form.set("file", clip, "sample." + ext);
  requireEnabled();
  countAttempt();
  progress("searching");
  const transfer = new AbortController();
  const cancel = () => transfer.abort();
  const timeout = window.setTimeout(cancel, 15000);
  signal.addEventListener("abort", cancel, { once: true });
  try {
    return await queryAudD(form, transfer.signal);
  } catch (error) {
    if (transfer.signal.aborted && !signal.aborted)
      throw new Error("AudD took too long. Try Shazam instead.");
    throw error;
  } finally {
    clearTimeout(timeout);
    signal.removeEventListener("abort", cancel);
  }
}

export function explainError(error: unknown) {
  if (error instanceof DOMException) {
    if (error.name === "NotAllowedError")
      return "Microphone access was declined. Allow it in site settings or try Shazam.";
    if (error.name === "NotFoundError")
      return "No microphone was found. Check your input device.";
    return "The microphone is unavailable. Check your permissions or try Shazam.";
  }
  if (error instanceof TypeError)
    return "Couldn’t reach AudD. Check your connection or try Shazam.";
  return error instanceof Error
    ? error.message
    : "Song ID is unavailable right now.";
}
