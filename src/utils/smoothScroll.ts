export interface SmoothScrollOptions {
  /** Override duration in ms; if omitted, scales smoothly with scroll distance */
  durationMs?: number;
  /** Offset from top of viewport in px (e.g. for fixed navbar) */
  offsetPx?: number;
  /** Respect user prefers-reduced-motion setting (defaults to true) */
  respectReducedMotion?: boolean;
  /** Optional easing curve function (defaults to easeOutExpoQuart) */
  easing?: (progress: number) => number;
  /** Optional callback invoked when animation completes (not on manual cancel) */
  onComplete?: () => void;
}

/**
 * Curated cubic-bezier easing curves shared across CSS transitions and JS scroll math.
 * Tuned for ultra-smooth, deceleration-heavy motion without bounce or overshoot.
 */
export const SCROLL_EASING_CURVES = {
  expoOut: "cubic-bezier(0.16, 1, 0.3, 1)",
  quartOut: "cubic-bezier(0.22, 1, 0.36, 1)",
  quintInOut: "cubic-bezier(0.83, 0, 0.17, 1)",
  cardExpand: "cubic-bezier(0.16, 1, 0.3, 1)",
  modalSpring: "cubic-bezier(0.16, 1, 0.3, 1)",
} as const;

export function clampUnit(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

/**
 * Exponential-out curve: fast, responsive start with a silky long glide to rest.
 */
export function easeOutExpo(t: number): number {
  const x = clampUnit(t);
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
}

/**
 * Smooth quartic ease-in-out for full-page anchor jumps so departure is gentle
 * and landing settles smoothly without abrupt halting.
 */
export function easeInOutQuart(t: number): number {
  const x = clampUnit(t);
  return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;
}

/**
 * Hybrid quintic/exponential glide: gentle departure (first 12%) paired with a
 * buttery deceleration tail ideal for portfolio section navigation.
 */
export function easeOutGlide(t: number): number {
  const x = clampUnit(t);
  return 1 - Math.pow(1 - x, 4.2);
}

/**
 * Computes an ergonomically bounded animation duration (420ms - 960ms)
 * scaled smoothly with scroll distance in pixels.
 */
export function computeSmoothScrollDuration(distancePx: number): number {
  const absDist = Math.abs(Number.isFinite(distancePx) ? distancePx : 0);
  if (absDist < 2) return 0;
  const scaled = 420 + Math.sqrt(absDist) * 11.5;
  return Math.round(Math.max(420, Math.min(960, scaled)));
}

/**
 * Computes the interpolated scroll position at normalized progress [0, 1].
 */
export function computeSmoothScrollPosition(
  startY: number,
  targetY: number,
  progress: number,
  easing: (t: number) => number = easeInOutQuart
): number {
  const clamped = clampUnit(progress);
  const eased = clampUnit(easing(clamped));
  return startY + (targetY - startY) * eased;
}

/**
 * Computes a bounded staggered reveal delay in ms for sequential items/cards.
 */
export function computeRevealStaggerDelayMs(
  index: number,
  stepMs = 65,
  maxDelayMs = 360
): number {
  if (!Number.isFinite(index) || index <= 0) return 0;
  return Math.min(maxDelayMs, Math.round(index * stepMs));
}

/**
 * Exponentially damped interpolation step for silky horizontal carousel wheel glides.
 */
export function computeDampedScrollStep(
  current: number,
  target: number,
  damping = 0.18
): { next: number; done: boolean } {
  const diff = target - current;
  if (Math.abs(diff) <= 0.6) {
    return { next: target, done: true };
  }
  const factor = Math.max(0.05, Math.min(0.6, damping));
  return { next: current + diff * factor, done: false };
}

let activeScrollCancel: (() => void) | null = null;

/**
 * Cancels any currently running smooth vertical scroll animation.
 */
export function cancelActiveSmoothScroll(): void {
  if (activeScrollCancel) {
    activeScrollCancel();
    activeScrollCancel = null;
  }
}

/**
 * Smoothly scrolls window to a target Y coordinate using rAF and optimized easing curves.
 * Automatically cancels if the user interrupts via wheel, touch, or keyboard navigation.
 */
export function smoothScrollToY(
  rawTargetY: number,
  options: SmoothScrollOptions = {}
): void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  cancelActiveSmoothScroll();

  const maxScrollY = Math.max(
    0,
    Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight
    ) - (window.innerHeight || document.documentElement.clientHeight || 0)
  );
  const targetY = Math.max(0, Math.min(rawTargetY, maxScrollY));
  const startY =
    window.scrollY ||
    document.documentElement.scrollTop ||
    document.body.scrollTop ||
    0;

  const prefersReducedMotion =
    options.respectReducedMotion !== false &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const distance = targetY - startY;
  const duration =
    prefersReducedMotion || Math.abs(distance) < 2
      ? 0
      : options.durationMs ?? computeSmoothScrollDuration(distance);

  if (duration === 0) {
    window.scrollTo(0, targetY);
    options.onComplete?.();
    return;
  }

  const easing = options.easing ?? easeInOutQuart;
  const startTime = performance.now();
  let rafId = 0;
  let cancelled = false;

  const cleanupListeners = () => {
    window.removeEventListener("wheel", cancelOnInput);
    window.removeEventListener("touchstart", cancelOnInput);
    window.removeEventListener("keydown", cancelOnKey);
  };

  const cancelOnInput = () => {
    cancelled = true;
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    cleanupListeners();
    if (activeScrollCancel === cancel) {
      activeScrollCancel = null;
    }
  };

  const cancelOnKey = (e: KeyboardEvent) => {
    if (
      e.key === "ArrowUp" ||
      e.key === "ArrowDown" ||
      e.key === "PageUp" ||
      e.key === "PageDown" ||
      e.key === "Home" ||
      e.key === "End" ||
      e.key === " "
    ) {
      cancelOnInput();
    }
  };

  const cancel = () => {
    cancelOnInput();
  };

  activeScrollCancel = cancel;
  window.addEventListener("wheel", cancelOnInput, { passive: true });
  window.addEventListener("touchstart", cancelOnInput, { passive: true });
  window.addEventListener("keydown", cancelOnKey, { passive: true });

  const step = (now: number) => {
    if (cancelled) return;
    const elapsed = now - startTime;
    const progress = clampUnit(elapsed / duration);
    const nextY = computeSmoothScrollPosition(startY, targetY, progress, easing);
    window.scrollTo(0, nextY);

    if (progress < 1) {
      rafId = window.requestAnimationFrame(step);
    } else {
      cleanupListeners();
      if (activeScrollCancel === cancel) {
        activeScrollCancel = null;
      }
      options.onComplete?.();
    }
  };

  rafId = window.requestAnimationFrame(step);
}

/**
 * Smoothly scrolls to a DOM selector (e.g. "#work", "#about", "#contact"),
 * compensating for the floating fixed navbar height.
 */
export function smoothScrollToSelector(
  selector: string,
  options: SmoothScrollOptions = {}
): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }
  if (!selector) return false;

  if (selector === "#landingDiv" || selector === "#top") {
    smoothScrollToY(0, options);
    return true;
  }

  const el = document.querySelector<HTMLElement>(selector);
  if (!el) return false;

  const offsetPx = options.offsetPx ?? 78;
  const currentScrollY =
    window.scrollY ||
    document.documentElement.scrollTop ||
    document.body.scrollTop ||
    0;
  const targetY = Math.max(0, el.getBoundingClientRect().top + currentScrollY - offsetPx);

  smoothScrollToY(targetY, options);
  return true;
}
