export interface SpringState { value: number; velocity: number; target: number }
export interface SpringConfig { stiffness: number; damping: number }
export interface TiltBody {
  rx: SpringState; ry: SpringState; tz: SpringState; scale: SpringState;
  gx: number; gy: number; targetGx: number; targetGy: number; active: boolean;
}

export const TILT_SPRING: SpringConfig = { stiffness: 145, damping: 21 };
export const DEPTH_SPRING: SpringConfig = { stiffness: 170, damping: 23 };
export const clamp = (val: number, min: number, max: number): number => Math.max(min, Math.min(max, val));
const axis = (value = 0): SpringState => ({ value, velocity: 0, target: value });

/** Semi-implicit Euler integration of a damped harmonic oscillator. */
export function stepSpring(spring: SpringState, dt: number, config: SpringConfig): boolean {
  const safeDt = clamp(dt, 0.001, 0.032);
  spring.velocity += (config.stiffness * (spring.target - spring.value) - config.damping * spring.velocity) * safeDt;
  spring.value += spring.velocity * safeDt;
  const settled = Math.abs(spring.target - spring.value) < 0.015 && Math.abs(spring.velocity) < 0.05;
  if (settled) { spring.value = spring.target; spring.velocity = 0; }
  return !settled;
}

export function createTiltBody(): TiltBody {
  return { rx: axis(), ry: axis(), tz: axis(), scale: axis(1), gx: 50, gy: 50, targetGx: 50, targetGy: 50, active: false };
}

/** Computes physical target angles and gentle touch press impulse from normalized coordinates. */
export function applyPointerTarget(body: TiltBody, px: number, py: number, maxDeg: number, isTouch: boolean, isPress: boolean): void {
  const cx = clamp(px, 0, 1);
  const cy = clamp(py, 0, 1);
  const nx = cx * 2 - 1;
  const ny = cy * 2 - 1;
  body.rx.target = -ny * maxDeg;
  body.ry.target = nx * maxDeg;
  body.targetGx = cx * 100;
  body.targetGy = cy * 100;
  body.active = true;

  if (isPress) {
    body.tz.target = isTouch ? -7 : -3;
    body.tz.velocity += isTouch ? -75 : -40;
    body.scale.target = isTouch ? 0.99 : 0.996;
    const torque = isTouch ? 5.2 : 3.2;
    body.rx.velocity += -ny * maxDeg * torque;
    body.ry.velocity += nx * maxDeg * torque;
  } else {
    body.tz.target = isTouch ? 5 : 10;
    body.scale.target = isTouch ? 1.006 : 1.01;
  }
}

/** Releases a tilted surface back to equilibrium with pointer/swipe velocity momentum. */
export function releaseTiltBody(body: TiltBody, vxPxPerSec: number, vyPxPerSec: number, wasTouch: boolean): void {
  body.active = false;
  body.rx.target = body.ry.target = body.tz.target = 0;
  body.scale.target = 1;
  body.targetGx = body.targetGy = 50;
  const factor = wasTouch ? 0.032 : 0.018;
  body.rx.velocity += clamp(-vyPxPerSec * factor, -85, 85);
  body.ry.velocity += clamp(vxPxPerSec * factor, -85, 85);
  if (wasTouch) body.tz.velocity += 65;
}

/** Steps all physical axes and specular sheen; returns true while still in motion. */
export function stepTiltBody(body: TiltBody, dt: number): boolean {
  const safeDt = clamp(dt, 0.001, 0.032);
  const moving = [
    stepSpring(body.rx, safeDt, TILT_SPRING),
    stepSpring(body.ry, safeDt, TILT_SPRING),
    stepSpring(body.tz, safeDt, DEPTH_SPRING),
    stepSpring(body.scale, safeDt, DEPTH_SPRING),
  ].some(Boolean);

  const alpha = 1 - Math.exp(-14 * safeDt);
  body.gx += (body.targetGx - body.gx) * alpha;
  body.gy += (body.targetGy - body.gy) * alpha;
  const glareMoving = Math.abs(body.targetGx - body.gx) >= 0.05 || Math.abs(body.targetGy - body.gy) >= 0.05;
  if (!glareMoving) { body.gx = body.targetGx; body.gy = body.targetGy; }
  return body.active || moving || glareMoving;
}

/** Projects shadow offset and inner parallax shift from tilt angles and Z-displacement. */
export function computeLightProjection(body: TiltBody) {
  return {
    shadowX: clamp(-body.ry.value * 2.3, -18, 18),
    shadowY: clamp(body.rx.value * 2.3 + 15 + body.tz.value * 0.45, 5, 36),
    shadowBlur: clamp(34 + Math.max(0, body.tz.value) * 1.1, 24, 52),
    parallaxX: clamp(body.ry.value * 1.45, -10, 10),
    parallaxY: clamp(-body.rx.value * 1.45, -10, 10),
  };
}
