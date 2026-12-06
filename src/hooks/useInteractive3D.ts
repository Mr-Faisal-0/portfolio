import { useEffect } from 'react';
import {
  applyPointerTarget,
  computeLightProjection,
  createTiltBody,
  releaseTiltBody,
  stepTiltBody,
  type TiltBody,
} from '../lib/springPhysics';

function writeBodyStyles(el: HTMLElement, body: TiltBody) {
  const { shadowX, shadowY, shadowBlur, parallaxX, parallaxY } = computeLightProjection(body);
  el.style.setProperty('--tilt-x', `${body.rx.value.toFixed(2)}deg`);
  el.style.setProperty('--tilt-y', `${body.ry.value.toFixed(2)}deg`);
  el.style.setProperty('--tilt-z', `${body.tz.value.toFixed(2)}px`);
  el.style.setProperty('--tilt-scale', body.scale.value.toFixed(4));
  el.style.setProperty('--gx', `${body.gx.toFixed(1)}%`);
  el.style.setProperty('--gy', `${body.gy.toFixed(1)}%`);
  el.style.setProperty('--shadow-x', `${shadowX.toFixed(1)}px`);
  el.style.setProperty('--shadow-y', `${shadowY.toFixed(1)}px`);
  el.style.setProperty('--shadow-blur', `${shadowBlur.toFixed(1)}px`);
  el.style.setProperty('--parallax-x', `${parallaxX.toFixed(2)}px`);
  el.style.setProperty('--parallax-y', `${parallaxY.toFixed(2)}px`);
}

function clearBodyStyles(el: HTMLElement) {
  el.style.setProperty('--tilt-x', '0deg');
  el.style.setProperty('--tilt-y', '0deg');
  el.style.setProperty('--tilt-z', '0px');
  el.style.setProperty('--tilt-scale', '1');
  el.style.setProperty('--gx', '50%');
  el.style.setProperty('--gy', '50%');
  el.style.removeProperty('--shadow-x');
  el.style.removeProperty('--shadow-y');
  el.style.removeProperty('--shadow-blur');
  el.style.setProperty('--parallax-x', '0px');
  el.style.setProperty('--parallax-y', '0px');
  delete el.dataset.tilting;
  delete el.dataset.physics;
}

/**
 * Real-time spring-damper 3D physics controller for desktop cursor movement
 * and smartphone finger touch/swipe interactions.
 * Runs a single rAF loop only while bodies are active or settling to equilibrium.
 */
export function useInteractive3D(enabled: boolean): void {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const bodies = new Map<HTMLElement, TiltBody>();
    let activeEl: HTMLElement | null = null;
    let rafId: number | null = null;
    let lastFrameTime = performance.now();

    let lastPtrX = 0;
    let lastPtrY = 0;
    let lastPtrTime = 0;
    let vx = 0;
    let vy = 0;
    let lastPointerType = 'mouse';

    const getBody = (el: HTMLElement): TiltBody => {
      let body = bodies.get(el);
      if (!body) {
        body = createTiltBody();
        bodies.set(el, body);
      }
      return body;
    };

    const startLoop = () => {
      if (rafId !== null) return;
      lastFrameTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const tick = (now: number) => {
      rafId = null;
      const dt = Math.min(0.032, Math.max(0.001, (now - lastFrameTime) / 1000));
      lastFrameTime = now;

      for (const [el, body] of bodies) {
        if (!el.isConnected) {
          bodies.delete(el);
          continue;
        }
        const stillMoving = stepTiltBody(body, dt);
        writeBodyStyles(el, body);

        if (!stillMoving) {
          clearBodyStyles(el);
          bodies.delete(el);
        }
      }

      if (bodies.size > 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const findTiltTarget = (event: PointerEvent): HTMLElement | null => {
      const hit =
        event.pointerType === 'touch' && typeof document.elementFromPoint === 'function'
          ? document.elementFromPoint(event.clientX, event.clientY)
          : (event.target as Element | null);
      return (hit?.closest?.('[data-tilt]') as HTMLElement | null) ?? null;
    };

    const updateSpotlight = (event: PointerEvent) => {
      const hit = event.target as Element | null;
      const spotTarget = (hit?.closest?.('[data-spotlight]') as HTMLElement | null) ?? null;
      if (!spotTarget) return;
      const rect = spotTarget.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const sx = ((event.clientX - rect.left) / rect.width) * 100;
      const sy = ((event.clientY - rect.top) / rect.height) * 100;
      spotTarget.style.setProperty('--spot-x', `${Math.max(0, Math.min(100, sx)).toFixed(2)}%`);
      spotTarget.style.setProperty('--spot-y', `${Math.max(0, Math.min(100, sy)).toFixed(2)}%`);
    };

    const handlePointerInput = (event: PointerEvent, isPress: boolean) => {
      if (document.querySelector('[aria-modal="true"]')) {
        if (activeEl) {
          const prevBody = bodies.get(activeEl);
          if (prevBody) {
            releaseTiltBody(prevBody, 0, 0, lastPointerType === 'touch');
            delete activeEl.dataset.tilting;
          }
          activeEl = null;
          startLoop();
        }
        return;
      }

      updateSpotlight(event);

      const now = performance.now();
      const isTouch = event.pointerType === 'touch';
      lastPointerType = event.pointerType || 'mouse';

      if (isPress || lastPtrTime === 0) {
        lastPtrX = event.clientX;
        lastPtrY = event.clientY;
        lastPtrTime = now;
        vx = 0;
        vy = 0;
      } else {
        const dtSec = Math.max(0.004, (now - lastPtrTime) / 1000);
        const instVx = (event.clientX - lastPtrX) / dtSec;
        const instVy = (event.clientY - lastPtrY) / dtSec;
        vx = vx * 0.78 + instVx * 0.22;
        vy = vy * 0.78 + instVy * 0.22;
        lastPtrX = event.clientX;
        lastPtrY = event.clientY;
        lastPtrTime = now;
      }

      const target = findTiltTarget(event);
      if (activeEl && activeEl !== target) {
        const prevBody = bodies.get(activeEl);
        if (prevBody) {
          releaseTiltBody(prevBody, vx, vy, isTouch);
          delete activeEl.dataset.tilting;
        }
      }

      activeEl = target;
      if (!target) {
        if (bodies.size > 0) startLoop();
        return;
      }

      const rect = target.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const maxDeg = Number(target.dataset.tiltMax ?? '5');

      const body = getBody(target);
      applyPointerTarget(body, px, py, maxDeg, isTouch, isPress);

      target.dataset.physics = 'active';
      target.dataset.tilting = 'true';
      writeBodyStyles(target, body);
      startLoop();
    };

    const onPointerMove = (e: PointerEvent) => handlePointerInput(e, false);
    const onPointerDown = (e: PointerEvent) => handlePointerInput(e, true);

    const onRelease = () => {
      if (!activeEl) return;
      const body = bodies.get(activeEl);
      if (body) {
        releaseTiltBody(body, vx, vy, lastPointerType === 'touch');
        delete activeEl.dataset.tilting;
        startLoop();
      }
      activeEl = null;
      vx = 0;
      vy = 0;
      lastPtrTime = 0;
    };

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('pointerup', onRelease, { passive: true });
    document.addEventListener('pointercancel', onRelease, { passive: true });
    document.addEventListener('pointerleave', onRelease, { passive: true });
    window.addEventListener('blur', onRelease);

    return () => {
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('pointerup', onRelease);
      document.removeEventListener('pointercancel', onRelease);
      document.removeEventListener('pointerleave', onRelease);
      window.removeEventListener('blur', onRelease);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      for (const el of bodies.keys()) {
        clearBodyStyles(el);
      }
      bodies.clear();
    };
  }, [enabled]);
}
