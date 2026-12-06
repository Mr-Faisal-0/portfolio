export interface SpringState {
  value: number;
  velocity: number;
  target: number;
}

export interface TiltBody {
  rx: SpringState;
  ry: SpringState;
  tz: SpringState;
  scale: SpringState;
  gx: number;
  gy: number;
  active: boolean;
}

export interface SpringConfig {
  stiffness: number;
  damping: number;
}

export const TILT_SPRING: SpringConfig = {
  stiffness: 240,
  damping: 22,
};

export const DEPTH_SPRING: SpringConfig = {
  stiffness: 280,
  damping: 24,
};

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

/**
 * Semi-implicit Euler integration of a damped harmonic oscillator:
 *   F = k * (target - x) - c * v
 */
export function stepSpring(
  spring: SpringState,
  dt: number,
  config: SpringConfig,
): boolean {
  const safeDt = clamp(dt, 0.001, 0.032);
  const force = config.stiffness * (spring.target - spring.value) - config.damping * spring.velocity;
  spring.velocity += force * safeDt;
  spring.value += spring.velocity * safeDt;

  const settled =
    Math.abs(spring.target - spring.value) < 0.015 &&
    Math.abs(spring.velocity) < 0.05;

  if (settled) {
    spring.value = spring.target;
    spring.velocity = 0;
  }
  return !settled;
}

export function createTiltBody(): TiltBody {
  return {
    rx: { value: 0, velocity: 0, target: 0 },
    ry: { value: 0, velocity: 0, target: 0 },
    tz: { value: 0, velocity: 0, target: 0 },
    scale: { value: 1, velocity: 0, target: 1 },
    gx: 50,
    gy: 50,
    active: false,
  };
}

/**
 * Computes physical target angles and immediate tactile touch press impulse
 * from normalized coordinates px, py in [0, 1].
 */
export function applyPointerTarget(
  body: TiltBody,
  px: number,
  py: number,
  maxDeg: number,
  isTouch: boolean,
  isPress: boolean,
): void {
  const nx = clamp(px, 0, 1) * 2 - 1; // [-1, 1]
  const ny = clamp(py, 0, 1) * 2 - 1; // [-1, 1]

  body.rx.target = -ny * maxDeg;
  body.ry.target = nx * maxDeg;
  body.gx = clamp(px, 0, 1) * 100;
  body.gy = clamp(py, 0, 1) * 100;
  body.active = true;

  if (isPress) {
    // Tactile press depresses the card inward along Z and injects corner torque
    body.tz.target = isTouch ? -10 : -4;
    body.tz.velocity += isTouch ? -130 : -65;
    body.scale.target = isTouch ? 0.986 : 0.994;
    body.rx.velocity += -ny * maxDeg * (isTouch ? 7.5 : 4.5);
    body.ry.velocity += nx * maxDeg * (isTouch ? 7.5 : 4.5);
  } else {
    // Hover / sustained drag floats card forward toward the user
    body.tz.target = isTouch ? 6 : 12;
    body.scale.target = isTouch ? 1.008 : 1.012;
  }
}

/**
 * Releases a tilted surface back to equilibrium while transferring pointer/swipe
 * velocity into damped rotational momentum and upward Z-spring rebound.
 */
export function releaseTiltBody(
  body: TiltBody,
  vxPxPerSec: number,
  vyPxPerSec: number,
  wasTouch: boolean,
): void {
  body.active = false;
  body.rx.target = 0;
  body.ry.target = 0;
  body.tz.target = 0;
  body.scale.target = 1;

  const momentumFactor = wasTouch ? 0.042 : 0.022;
  body.rx.velocity += clamp(-vyPxPerSec * momentumFactor, -110, 110);
  body.ry.velocity += clamp(vxPxPerSec * momentumFactor, -110, 110);
  if (wasTouch) {
    body.tz.velocity += 95;
  }
}

/**
 * Steps all four physical axes (rx, ry, tz, scale) by dt seconds.
 * Returns true if the body is still moving and needs another animation frame.
 */
export function stepTiltBody(body: TiltBody, dt: number): boolean {
  const movingRx = stepSpring(body.rx, dt, TILT_SPRING);
  const movingRy = stepSpring(body.ry, dt, TILT_SPRING);
  const movingTz = stepSpring(body.tz, dt, DEPTH_SPRING);
  const movingScale = stepSpring(body.scale, dt, DEPTH_SPRING);
  return body.active || movingRx || movingRy || movingTz || movingScale;
}

/**
 * Projects an overhead 3D shadow offset and inner layer parallax shift
 * from the physical tilt angles and Z-displacement.
 */
export function computeLightProjection(body: TiltBody): {
  shadowX: number;
  shadowY: number;
  shadowBlur: number;
  parallaxX: number;
  parallaxY: number;
} {
  const shadowX = clamp(-body.ry.value * 2.3, -18, 18);
  const shadowY = clamp(body.rx.value * 2.3 + 15 + body.tz.value * 0.45, 5, 36);
  const shadowBlur = clamp(34 + Math.max(0, body.tz.value) * 1.1, 24, 52);
  const parallaxX = clamp(body.ry.value * 1.45, -10, 10);
  const parallaxY = clamp(-body.rx.value * 1.45, -10, 10);
  return { shadowX, shadowY, shadowBlur, parallaxX, parallaxY };
}
