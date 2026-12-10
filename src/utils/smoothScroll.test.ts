import test from "node:test";
import assert from "node:assert/strict";
import {
  SCROLL_EASING_CURVES,
  clampUnit,
  easeOutExpo,
  easeInOutQuart,
  easeOutGlide,
  computeSmoothScrollDuration,
  computeSmoothScrollPosition,
  computeRevealStaggerDelayMs,
  computeDampedScrollStep,
} from "./smoothScroll";

test("clampUnit bounds values cleanly to [0, 1]", () => {
  assert.equal(clampUnit(-0.5), 0);
  assert.equal(clampUnit(0), 0);
  assert.equal(clampUnit(0.42), 0.42);
  assert.equal(clampUnit(1), 1);
  assert.equal(clampUnit(2.7), 1);
  assert.equal(clampUnit(Number.NaN), 0);
});

test("easing curves satisfy exact boundary conditions and monotonic progression", () => {
  const curves = [easeOutExpo, easeInOutQuart, easeOutGlide];
  for (const curve of curves) {
    assert.equal(curve(0), 0);
    assert.equal(curve(1), 1);
    let prev = 0;
    for (let i = 1; i <= 20; i++) {
      const t = i / 20;
      const val = curve(t);
      assert.ok(val >= prev, `curve must be monotonically increasing at t=${t}`);
      assert.ok(val <= 1, `curve must stay <= 1 at t=${t}`);
      prev = val;
    }
  }

  // easeOutExpo should cover more than 75% of the distance by t=0.25 for silky deceleration
  assert.ok(easeOutExpo(0.25) > 0.75);
  // easeInOutQuart is symmetric at midpoint 0.5
  assert.equal(easeInOutQuart(0.5), 0.5);
});

test("computeSmoothScrollDuration scales ergonomically with distance and clamps bounds", () => {
  assert.equal(computeSmoothScrollDuration(0), 0);
  assert.equal(computeSmoothScrollDuration(1), 0);

  const shortJump = computeSmoothScrollDuration(300);
  const mediumJump = computeSmoothScrollDuration(1200);
  const longJump = computeSmoothScrollDuration(8000);

  assert.ok(shortJump >= 420 && shortJump < mediumJump);
  assert.ok(mediumJump < longJump);
  assert.equal(longJump, 960);
  assert.equal(computeSmoothScrollDuration(-1200), mediumJump);
});

test("computeSmoothScrollPosition interpolates accurately downward and upward", () => {
  assert.equal(computeSmoothScrollPosition(100, 1100, 0), 100);
  assert.equal(computeSmoothScrollPosition(100, 1100, 0.5), 600);
  assert.equal(computeSmoothScrollPosition(100, 1100, 1), 1100);

  // Scrolling upward (back to top)
  assert.equal(computeSmoothScrollPosition(2000, 0, 0), 2000);
  assert.equal(computeSmoothScrollPosition(2000, 0, 0.5), 1000);
  assert.equal(computeSmoothScrollPosition(2000, 0, 1), 0);
});

test("computeRevealStaggerDelayMs produces capped incremental delays", () => {
  assert.equal(computeRevealStaggerDelayMs(0), 0);
  assert.equal(computeRevealStaggerDelayMs(-2), 0);
  assert.equal(computeRevealStaggerDelayMs(1), 65);
  assert.equal(computeRevealStaggerDelayMs(3), 195);
  assert.equal(computeRevealStaggerDelayMs(20), 360);
});

test("computeDampedScrollStep converges smoothly toward target scroll offset", () => {
  let pos = 0;
  const target = 500;
  let steps = 0;
  let done = false;

  while (!done && steps < 100) {
    const res = computeDampedScrollStep(pos, target, 0.22);
    assert.ok(res.next >= pos && res.next <= target);
    pos = res.next;
    done = res.done;
    steps += 1;
  }

  assert.equal(done, true);
  assert.equal(pos, target);
  assert.ok(steps > 5 && steps < 60);
});

test("SCROLL_EASING_CURVES defines valid cubic-bezier tokens", () => {
  for (const curve of Object.values(SCROLL_EASING_CURVES)) {
    assert.match(curve, /^cubic-bezier\(.+\)$/);
  }
});
