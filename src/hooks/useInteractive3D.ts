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
  const s = el.style;
  s.setProperty('--tilt-x', `${body.rx.value.toFixed(2)}deg`);
  s.setProperty('--tilt-y', `${body.ry.value.toFixed(2)}deg`);
  s.setProperty('--tilt-z', `${body.tz.value.toFixed(2)}px`);
  s.setProperty('--tilt-scale', body.scale.value.toFixed(4));
  s.setProperty('--gx', `${body.gx.toFixed(1)}%`);
  s.setProperty('--gy', `${body.gy.toFixed(1)}%`);
  s.setProperty('--shadow-x', `${shadowX.toFixed(1)}px`);
  s.setProperty('--shadow-y', `${shadowY.toFixed(1)}px`);
  s.setProperty('--shadow-blur', `${shadowBlur.toFixed(1)}px`);
  s.setProperty('--parallax-x', `${parallaxX.toFixed(2)}px`);
  s.setProperty('--parallax-y', `${parallaxY.toFixed(2)}px`);
}

function clearBodyStyles(el: HTMLElement) {
  const s = el.style;
  for (const prop of ['--tilt-x', '--tilt-y', '--tilt-z', '--tilt-scale', '--gx', '--gy', '--shadow-x', '--shadow-y', '--shadow-blur', '--parallax-x', '--parallax-y']) {
    s.removeProperty(prop);
  }
  delete el.dataset.tilting;
  delete el.dataset.physics;
}

/**
 * Spring-damper 3D tilt & spotlight controller with rect caching to avoid layout thrash.
 */
export function useInteractive3D(enabled: boolean): void {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined' || typeof document === 'undefined') return;

    const bodies = new Map<HTMLElement, TiltBody>();
    let rectCache = new WeakMap<HTMLElement, DOMRect>();
    let activeEl: HTMLElement | null = null;
    let rafId: number | null = null;
    let lastFrameTime = performance.now();
    let lastPtrX = 0;
    let lastPtrY = 0;
    let lastPtrTime = 0;
    let vx = 0;
    let vy = 0;
    let lastPointerType = 'mouse';

    const getRect = (el: HTMLElement): DOMRect => {
      let rect = rectCache.get(el);
      if (!rect) {
        rect = el.getBoundingClientRect();
        rectCache.set(el, rect);
      }
      return rect;
    };

    const invalidateRects = () => {
      rectCache = new WeakMap<HTMLElement, DOMRect>();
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
      if (bodies.size > 0) rafId = window.requestAnimationFrame(tick);
    };

    const releaseActive = (velX: number, velY: number, isTouch: boolean) => {
      if (!activeEl) return;
      const prevBody = bodies.get(activeEl);
      if (prevBody) {
        releaseTiltBody(prevBody, velX, velY, isTouch);
        delete activeEl.dataset.tilting;
        startLoop();
      }
      activeEl = null;
    };

    const handlePointerInput = (event: PointerEvent, isPress: boolean) => {
      if (document.querySelector('[aria-modal="true"]')) {
        releaseActive(0, 0, lastPointerType === 'touch');
        return;
      }

      const rawTarget = event.target as Element | null;
      const spotTarget = (rawTarget?.closest?.('[data-spotlight]') as HTMLElement | null) ?? null;
      if (spotTarget) {
        const rect = getRect(spotTarget);
        if (rect.width > 0 && rect.height > 0) {
          const sx = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
          const sy = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
          spotTarget.style.setProperty('--spot-x', `${sx.toFixed(1)}%`);
          spotTarget.style.setProperty('--spot-y', `${sy.toFixed(1)}%`);
        }
      }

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
        vx = vx * 0.78 + ((event.clientX - lastPtrX) / dtSec) * 0.22;
        vy = vy * 0.78 + ((event.clientY - lastPtrY) / dtSec) * 0.22;
        lastPtrX = event.clientX;
        lastPtrY = event.clientY;
        lastPtrTime = now;
      }

      const hit =
        isTouch && typeof document.elementFromPoint === 'function'
          ? document.elementFromPoint(event.clientX, event.clientY)
          : rawTarget;
      const target = (hit?.closest?.('[data-tilt]') as HTMLElement | null) ?? null;

      if (activeEl && activeEl !== target) releaseActive(vx, vy, isTouch);
      activeEl = target;
      if (!target) {
        if (bodies.size > 0) startLoop();
        return;
      }

      const rect = getRect(target);
      if (rect.width <= 0 || rect.height <= 0) return;

      let body = bodies.get(target);
      if (!body) {
        body = createTiltBody();
        bodies.set(target, body);
      }
      applyPointerTarget(
        body,
        (event.clientX - rect.left) / rect.width,
        (event.clientY - rect.top) / rect.height,
        Number(target.dataset.tiltMax ?? '5'),
        isTouch,
        isPress,
      );
      target.dataset.physics = 'active';
      target.dataset.tilting = 'true';
      writeBodyStyles(target, body);
      startLoop();
    };

    const onMove = (e: PointerEvent) => handlePointerInput(e, false);
    const onDown = (e: PointerEvent) => handlePointerInput(e, true);
    const onRelease = () => {
      releaseActive(vx, vy, lastPointerType === 'touch');
      vx = 0;
      vy = 0;
      lastPtrTime = 0;
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('pointerup', onRelease, { passive: true });
    document.addEventListener('pointercancel', onRelease, { passive: true });
    document.addEventListener('pointerleave', onRelease, { passive: true });
    window.addEventListener('scroll', invalidateRects, { passive: true });
    window.addEventListener('resize', invalidateRects, { passive: true });
    window.addEventListener('blur', onRelease);

    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerup', onRelease);
      document.removeEventListener('pointercancel', onRelease);
      document.removeEventListener('pointerleave', onRelease);
      window.removeEventListener('scroll', invalidateRects);
      window.removeEventListener('resize', invalidateRects);
      window.removeEventListener('blur', onRelease);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      for (const el of bodies.keys()) clearBodyStyles(el);
      bodies.clear();
    };
  }, [enabled]);
}
