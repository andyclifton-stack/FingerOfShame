import {
  attemptsToday,
  lookupsEnabled,
  setLookupsEnabled,
} from "./audio/lookups";
import { useEffect, useRef, useState } from "react";
import {
  AudioLines,
  ArrowUpRight,
  Bookmark,
  Check,
  Disc3,
  Download,
  Music2,
  Trash2,
} from "lucide-react";
import {
  identify,
  explainError,
  sampleSeconds,
  type Phase,
  type Song,
} from "./audio/identify";
import { estimateTempo } from "./audio/tempo";
import type { AudioEngine } from "./audio/engine";
import "./song.css";

type Find = Song & { when: number };
const storeKey = "music-wall.discoveries.v1";
const same = (a: Song, b: Song) => a.title === b.title && a.artist === b.artist;
function readSongs(): Find[] {
  try {
    const all = JSON.parse(localStorage.getItem(storeKey) ?? "[]");
    if (Array.isArray(all))
      return all.filter(
        (s) =>
          s &&
          typeof s.title === "string" &&
          typeof s.artist === "string" &&
          Number.isFinite(s.when) &&
          Math.abs(s.when) < 8e15,
      );
  } catch {}
  return [];
}
function Links({ song }: { song: Song }) {
  const term = encodeURIComponent(song.artist + " " + song.title);
  return (
    <div className="song-links">
      <a
        target="_blank"
        rel="noreferrer"
        href={"https://open.spotify.com/search/" + term}
      >
        Spotify <ArrowUpRight />
      </a>
      <a
        target="_blank"
        rel="noreferrer"
        href={"https://www.youtube.com/results?search_query=" + term}
      >
        YouTube <ArrowUpRight />
      </a>
    </div>
  );
}
function Tempo({ bpm, demo }: { bpm: number | null; demo: boolean }) {
  const [taps, setTaps] = useState<number[]>([]);
  useEffect(() => {
    if (!taps.length) return;
    const timer = setTimeout(() => setTaps([]), 4000);
    return () => clearTimeout(timer);
  }, [taps]);
  const manual = estimateTempo(taps.slice(1).map((v, i) => v - taps[i]));
  return (
    <div className="tempo">
      <div>
        <strong>
          {taps.length
            ? manual
              ? manual + " BPM"
              : taps.length < 4
                ? "Keep tapping"
                : "Tap steadily"
            : bpm
              ? "≈ " + bpm + " BPM"
              : "Finding tempo"}
        </strong>
        <small>
          {taps.length
            ? "Your taps"
            : demo
              ? "Simulated beat"
              : "Live estimate"}
        </small>
      </div>
      <button
        onClick={() => {
          const now = performance.now() / 1000;
          setTaps((values) =>
            now - values.at(-1)! > 1.5 ? [now] : [...values.slice(-8), now],
          );
        }}
      >
        Tap tempo
      </button>
    </div>
  );
}
export default function SongID({
  engine,
  bpm,
}: {
  engine: AudioEngine;
  bpm: number | null;
}) {
  const [enabled, setEnabled] = useState(lookupsEnabled);
  const [attempts, setAttempts] = useState(() => attemptsToday());
  const [temporary, setTemporary] = useState(false);
  const [phase, setPhase] = useState<Phase | null>(null);
  const [left, setLeft] = useState(sampleSeconds);
  const [message, setMessage] = useState("");
  const [match, setMatch] = useState<Song | null>(null);
  const [songs, setSongs] = useState(readSongs);
  const [notice, setNotice] = useState("");
  const [filter, setFilter] = useState("");
  const [remove, setRemove] = useState<Find | null>(null);
  const [artist, setArtist] = useState(""),
    [title, setTitle] = useState("");
  const [tab, setTab] = useState<"find" | "library">("find");
  const request = useRef<AbortController | null>(null);
  const playing = engine.state.kind === "files" && !engine.media.paused;
  function cancel() {
    if (!request.current) return;
    request.current.abort();
    request.current = null;
    setMessage("Song ID cancelled.");
    setPhase(null);
  }
  function toggleLookups() {
    if (enabled) cancel();
    setTemporary(!setLookupsEnabled(!enabled));
    setEnabled(!enabled);
  }
  useEffect(() => {
    const sync = () => {
      const on = lookupsEnabled();
      if (!on) cancel();
      setEnabled(on);
      setAttempts(attemptsToday());
    };
    window.addEventListener("storage", sync);
    window.addEventListener("pageshow", sync);
    const clock = window.setInterval(() => setAttempts(attemptsToday()), 30000);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("pageshow", sync);
      window.clearInterval(clock);
    };
  }, []);
  useEffect(() => {
    const hide = () => {
      if (document.hidden) cancel();
    };
    const key = (e: KeyboardEvent) => {
      if (
        e.key.toLowerCase() === "s" &&
        !(e.target instanceof HTMLInputElement)
      )
        cancel();
    };
    window.addEventListener("pagehide", cancel);
    window.addEventListener("keydown", key);
    document.addEventListener("visibilitychange", hide);
    return () => {
      request.current?.abort();
      request.current = null;
      window.removeEventListener("pagehide", cancel);
      window.removeEventListener("keydown", key);
      document.removeEventListener("visibilitychange", hide);
    };
  }, []);
  useEffect(() => {
    if (phase !== "listening") return;
    const start = performance.now();
    const id = setInterval(
      () =>
        setLeft(
          Math.max(
            0,
            sampleSeconds - Math.floor((performance.now() - start) / 1000),
          ),
        ),
      200,
    );
    return () => clearInterval(id);
  }, [phase]);
  async function start() {
    if (!enabled || request.current) return;
    const current = (request.current = new AbortController());
    setMessage("");
    setNotice("");
    setMatch(null);
    setLeft(sampleSeconds);
    try {
      const result = await identify(
        current.signal,
        (next) => {
          setPhase(next);
          if (next === "searching") setAttempts(attemptsToday());
        },
        engine.microphoneTrack,
      );
      if (current.signal.aborted) return;
      setMatch(result);
      if (!result)
        setMessage(
          "No match this time. Try a clear section of the recorded song, away from conversation. Live covers can be harder to match.",
        );
    } catch (e) {
      if (!current.signal.aborted) setMessage(explainError(e));
    } finally {
      if (request.current === current) {
        request.current = null;
        setPhase(null);
      }
    }
  }
  function update(next: Find[]) {
    try {
      localStorage.setItem(storeKey, JSON.stringify(next));
      setNotice("");
    } catch {
      setNotice(
        "Storage unavailable. Changes will last only until this panel closes.",
      );
    }
    setSongs(next);
  }
  function save(song: Song) {
    if (!songs.some((s) => same(s, song)))
      update([{ ...song, when: Date.now() }, ...songs]);
  }
  function download() {
    const text = songs
      .map(
        (s) =>
          new Date(s.when).toLocaleString() +
          " · " +
          s.title +
          " — " +
          s.artist,
      )
      .join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob([text], { type: "text/plain;charset=utf-8" }),
    );
    link.download = "Music Wall songs.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10000);
  }
  const saved = match && songs.some((song) => same(song, match));
  const visible = songs.filter((s) =>
    (s.title + " " + s.artist)
      .toLowerCase()
      .includes(filter.trim().toLowerCase()),
  );
  const activeMic = !!engine.microphoneTrack;
  return (
    <section className="song-id">
      <div className="id-switch">
        <button aria-pressed={tab === "find"} onClick={() => setTab("find")}>
          Identify
        </button>
        <button
          aria-pressed={tab === "library"}
          disabled={!!phase}
          onClick={() => setTab("library")}
        >
          Saved songs · {songs.length}
        </button>
      </div>
      {tab === "find" ? (
        <>
          <button
            role="switch"
            aria-checked={enabled}
            aria-label="AudD lookups"
            className="lookup-setting"
            onClick={toggleLookups}
          >
            <span>
              AudD lookups
              <small>
                {attempts} {attempts === 1 ? "attempt" : "attempts"} today in
                this browser
              </small>
            </span>
            <span>{enabled ? "On" : "Off"}</span>
            <i aria-hidden="true" />
          </button>
          {temporary && (
            <p role="alert">
              This setting lasts until you reload. Browser storage is
              unavailable.
            </p>
          )}
          {(enabled || match) && (
            <div
              className={"id-card " + (phase === "listening" ? "sampling" : "")}
            >
              <div className="id-disc">
                {phase === "listening" ? (
                  left
                ) : match ? (
                  <Disc3 />
                ) : (
                  <AudioLines />
                )}
              </div>
              <div role="status">
                <h3>
                  {phase === "permission"
                    ? "Allow the microphone"
                    : phase === "listening"
                      ? "Listening to the room…"
                      : phase === "searching"
                        ? "Looking for a match…"
                        : match
                          ? match.title
                          : "What’s playing?"}
                </h3>
                {match && <div className="id-artist">{match.artist}</div>}
                {message && <p className="id-info">{message}</p>}
              </div>
              {match && (
                <>
                  <Links song={match} />
                  <button
                    className="wide-button"
                    disabled={!!saved}
                    onClick={() => save(match)}
                  >
                    {saved ? <Check /> : <Bookmark />}
                    {saved ? "Saved" : "Save song"}
                  </button>
                </>
              )}
              {!enabled ? null : phase ? (
                <>
                  <p>
                    {phase === "searching"
                      ? "The clip has been sent to AudD."
                      : "Keep this panel open. Cancel before the countdown ends to discard the clip."}
                  </p>
                  <button className="wide-button" onClick={cancel}>
                    {phase === "searching" ? "Stop waiting" : "Cancel"}
                  </button>
                </>
              ) : (
                <>
                  <p>
                    Only when you tap Record &amp; send, Music Wall sends{" "}
                    {sampleSeconds} seconds of microphone audio to{" "}
                    <a
                      href="https://docs.audd.io/"
                      rel="noreferrer"
                      target="_blank"
                    >
                      AudD
                    </a>
                    . Nearby voices may be included. Music Wall doesn’t save the
                    clip.
                  </p>
                  {playing ? (
                    <button
                      className="wide-button"
                      onClick={() => engine.toggle()}
                    >
                      Pause playback to identify room music
                    </button>
                  ) : (
                    <button className="primary-button id-start" onClick={start}>
                      <AudioLines size={19} />
                      Record &amp; send {sampleSeconds} seconds
                    </button>
                  )}
                  <small>
                    AudD test limit · up to 10 requests a day. Your available
                    share may vary.
                  </small>
                </>
              )}
              {activeMic && (
                <small>
                  Room visuals keep using the microphone until you stop
                  listening.
                </small>
              )}
            </div>
          )}
          {!enabled && (
            <p className="intro" role="status">
              AudD is off. Music Wall won’t record or send a clip for Song ID.
              Visuals, tempo and saved songs still work.
            </p>
          )}
          {!phase && (
            <>
              <a
                className="shazam"
                href="https://www.shazam.com/"
                target="_blank"
                rel="noreferrer"
              >
                <Music2 />
                <span>
                  Open Shazam<small>Separate from your AudD allowance</small>
                </span>
                <ArrowUpRight />
              </a>
              <Tempo bpm={bpm} demo={engine.state.kind === "demo"} />
            </>
          )}
        </>
      ) : (
        <>
          <p className="intro">
            Kept in this browser. Save a match or add a song you found
            elsewhere.
          </p>
          <details className="manual-track">
            <summary>Add a song</summary>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (artist.trim() && title.trim()) {
                  save({ artist: artist.trim(), title: title.trim() });
                  setTitle("");
                  setArtist("");
                  setFilter("");
                }
              }}
            >
              <input
                type="text"
                aria-label="Song title"
                placeholder="Song title"
                value={title}
                maxLength={240}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
              <input
                type="text"
                aria-label="Artist"
                placeholder="Artist"
                value={artist}
                maxLength={240}
                onChange={(e) => setArtist(e.target.value)}
                required
              />
              <button
                className="primary-button"
                disabled={!artist.trim() || !title.trim()}
              >
                Save song
              </button>
            </form>
          </details>
          {songs.length > 0 ? (
            <>
              <input
                type="text"
                placeholder="Search songs and artists"
                aria-label="Search songs and artists"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
              {!visible.length && <p>No songs match that search.</p>}
              {visible.map((song) => (
                <article key={song.when} className="saved-song">
                  <button
                    aria-label={"Remove " + song.title}
                    onClick={() => setRemove(song)}
                  >
                    <Trash2 size={16} />
                  </button>
                  <strong>{song.title}</strong>
                  <div>{song.artist}</div>
                  <small>{new Date(song.when).toLocaleString()}</small>
                  {remove === song ? (
                    <div className="two-buttons">
                      <button
                        onClick={() => {
                          update(songs.filter((s) => s !== song));
                          setRemove(null);
                        }}
                      >
                        Remove song
                      </button>
                      <button onClick={() => setRemove(null)}>Keep</button>
                    </div>
                  ) : (
                    <Links song={song} />
                  )}
                </article>
              ))}
              <button className="wide-button" onClick={download}>
                <Download size={16} />
                Export song list
              </button>
            </>
          ) : (
            <div className="empty-state">
              <Bookmark />
              <p>Your saved songs will appear here.</p>
            </div>
          )}
        </>
      )}
      {notice && <p role="alert">{notice}</p>}
    </section>
  );
}
