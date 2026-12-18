// Nightfall · original 16-bar instrumental. Render on demand into a local WAV,
// so it uses exactly the same analysis, transport and cleanup as a chosen file.
const rate = 24000,
  beat = 60 / 96,
  length = rate * beat * 64;
export function nightfall() {
  const mix = new Float32Array(length);
  const tau = 2 * Math.PI;
  const sine = new Float32Array(16384);
  for (let i = 0; i < sine.length; i++)
    sine[i] = Math.sin((tau * i) / sine.length);
  const sin = (phase: number) => sine[Math.floor(phase * 16384) & 16383];
  function note(
    start: number,
    duration: number,
    pitch: number,
    level: number,
    voice: "pad" | "pluck" | "bass",
  ) {
    const hz = 440 * 2 ** ((pitch - 69) / 12);
    const at = Math.round(start * beat * rate),
      count = Math.min(length - at, Math.round(duration * beat * rate));
    for (let n = 0; n < count; n++) {
      const t = n / rate,
        p = t * hz;
      const env = Math.min(
        1,
        t * (voice === "pad" ? 3 : 220),
        ((count - n) / rate) * 6,
      );
      let value;
      if (voice === "pad")
        value = (sin(p) + 0.52 * sin(p * 1.004) + 0.22 * sin(p * 2.003)) * 0.66;
      else if (voice === "bass") value = sin(p) + 0.23 * sin(p * 2);
      else
        value =
          (sin(p) +
            0.35 * sin(p * 2) * Math.exp(-t * 6) +
            0.14 * sin(p * 3.002)) *
          Math.exp(-t * 3.8);
      mix[at + n] += level * value * env;
    }
  }
  // Dmaj9, F#m7, Eadd9, C#m7 with moving upper voices.
  const chords = [
    [38, 57, 61, 64, 66],
    [42, 57, 61, 64, 68],
    [40, 56, 59, 64, 66],
    [37, 56, 59, 61, 64],
  ];
  for (let bar = 0; bar < 16; bar++) {
    const [root, ...tones] = chords[bar % 4],
      b = bar * 4;
    tones.forEach((tone, i) => note(b + i * 0.035, 4.55, tone, 0.067, "pad"));
    note(b + 0.08, 1.82, root, 0.22, "bass");
    note(b + 2, 1.78, root + (bar % 4 === 3 ? 7 : 0), 0.18, "bass");
    const phrase = bar % 2 ? [2, 1, 0, 3, 2] : [0, 2, 1, 3, 1];
    phrase.forEach((i, j) => {
      if ((bar < 4 || bar >= 14) && j % 2 === 1) return;
      const pos = b + [0, 0.75, 1.5, 2.5, 3.25][j];
      const pitch = tones[i] + (j === 3 && bar >= 8 ? 24 : 12);
      note(pos, 1.65, pitch, 0.118, "pluck");
      note(pos + 0.75, 1.35, pitch, 0.042, "pluck");
    });
  }
  let seed = 127,
    previous = 0;
  for (let b = 0; b < 60; b++) {
    for (let n = 0; n < rate * 0.42; n++) {
      const t = n / rate,
        at = b * beat * rate + n;
      if (b >= 8 || b % 2 === 0)
        mix[at] +=
          0.53 *
          Math.min(1, t * 300) *
          sin(49 * t + 2.6 * (1 - Math.exp(-t * 37))) *
          Math.exp(-t * 10);
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const noise = seed / 2147483648 - 1;
      if (b >= 16 && b % 2) mix[at] += 0.12 * noise * Math.exp(-t * 21);
      if (b >= 8)
        mix[at + (rate * beat) / 2] +=
          (noise - previous) * 0.065 * Math.exp(-t * (b >= 32 ? 46 : 74));
      previous = noise;
    }
  }
  const wav = new ArrayBuffer(44 + length * 2),
    view = new DataView(wav);
  const word = (at: number, text: string) =>
    [...text].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)));
  const u32 = (at: number, x: number) => view.setUint32(at, x, true);
  const u16 = (at: number, x: number) => view.setUint16(at, x, true);
  word(0, "RIFF");
  u32(4, wav.byteLength - 8);
  word(8, "WAVEfmt ");
  u32(16, 16);
  u16(20, 1);
  u16(22, 1);
  u32(24, rate);
  u32(28, rate * 2);
  u16(32, 2);
  u16(34, 16);
  word(36, "data");
  u32(40, length * 2);
  for (let i = 0; i < length; i++) {
    const fade = Math.min(1, i / (rate * 0.08), (length - i) / (rate * 1.8));
    view.setInt16(
      44 + 2 * i,
      Math.round(29000 * fade * Math.tanh(mix[i])),
      true,
    );
  }
  return new File([wav], "Nightfall · Music Wall", { type: "audio/wav" });
}
