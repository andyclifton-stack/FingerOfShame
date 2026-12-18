// Estimate only from consistent onsets. Reject irregular spacing instead of
// displaying a continuously changing number when the room goes quiet.
export function estimateTempo(gaps: number[]) {
  if (gaps.length < 3) return null;
  const sorted = [...gaps].sort((a, b) => a - b);
  const median = sorted[Math.floor(sorted.length / 2)];
  const close = gaps.filter((g) => Math.abs(g - median) < median * 0.14);
  if (close.length < Math.max(3, gaps.length * 0.72)) return null;
  const mean = close.reduce((a, b) => a + b, 0) / close.length;
  const bpm = Math.round(60 / mean);
  return bpm >= 40 && bpm <= 220 ? bpm : null;
}

export class BeatClock {
  private last = -10;
  private high = false;
  private gaps: number[] = [];
  sample(now: number, pulse: number, silent: boolean) {
    const gap = now - this.last;
    if (gap > 1.5) this.gaps = [];
    if (!silent && pulse > 0.24 && !this.high && gap > 0.27) {
      if (gap <= 1.5) this.gaps = [...this.gaps.slice(-7), gap];
      this.last = now;
    }
    this.high = pulse > 0.24;
    return silent ? null : estimateTempo(this.gaps);
  }
}
