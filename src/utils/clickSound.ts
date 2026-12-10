import { getClickSoundParams } from "../data/portfolioData";

let sharedAudioCtx: AudioContext | null = null;
let clickPlayCount = 0;

function getOrCreateAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (sharedAudioCtx) return sharedAudioCtx;
  const AudioCtxConstructor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtxConstructor) return null;
  try {
    sharedAudioCtx = new AudioCtxConstructor();
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

export function isInteractiveElement(target: EventTarget | null): boolean {
  if (!target || !(target instanceof HTMLElement)) return false;
  return Boolean(
    target.closest(
      'a, button, input, textarea, select, [role="tab"], [role="button"], [role="slider"], .project-card, .career-info-box'
    )
  );
}

export function playMouseClickSound(
  isInteractive: boolean,
  soundEnabled: boolean = true
): boolean {
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const params = getClickSoundParams(
    isInteractive,
    soundEnabled,
    prefersReducedMotion
  );

  if (!params.shouldPlay) {
    return false;
  }

  clickPlayCount += 1;
  if (typeof document !== "undefined" && document.documentElement) {
    document.documentElement.setAttribute(
      "data-click-sound-count",
      String(clickPlayCount)
    );
    document.documentElement.setAttribute(
      "data-last-click-sound-variant",
      params.variant
    );
  }

  const ctx = getOrCreateAudioContext();
  if (!ctx) return true;

  try {
    if (ctx.state === "suspended") {
      void ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    // Crisp tactile UI click envelope
    osc.type = isInteractive ? "triangle" : "sine";
    osc.frequency.setValueAtTime(params.primaryFreqHz, now);
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(80, params.endFreqHz),
      now + params.durationSec
    );

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(params.peakGain, now + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + params.durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + params.durationSec + 0.004);
    return true;
  } catch {
    return true;
  }
}
