import { useCallback, useEffect, useRef, useState, type FocusEvent, type MouseEvent, type PointerEvent } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { resolvePublicAssetUrl } from '../lib/content';
import { VolumeMutedIcon, VolumeOnIcon } from './Icons';

const LONG_PRESS_DELAY_MS = 380;
const TOUCH_MOVE_CANCEL_PX = 12;
const SYNTHETIC_MOUSE_GUARD_MS = 700;

/**
 * Looping 10-second Hero pipeline video.
 * Plays visually muted by default; plays audio ONLY while the desktop cursor
 * hovers over the video window or while a mobile user long-presses on it.
 */
export function PipelineVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const reducedMotion = useReducedMotion();

  const [isHovering, setIsHovering] = useState(false);
  const [hoverManualMute, setHoverManualMute] = useState(false);
  const [isLongPressing, setIsLongPressing] = useState(false);
  const [isKeyboardActive, setIsKeyboardActive] = useState(false);
  const [needsGestureUnlock, setNeedsGestureUnlock] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [isCoarseDevice, setIsCoarseDevice] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
    return window.matchMedia('(hover: none), (pointer: coarse)').matches;
  });

  const isHoveringRef = useRef(false);
  const hoverManualMuteRef = useRef(false);
  const isLongPressingRef = useRef(false);
  const isKeyboardActiveRef = useRef(false);
  const lastTouchTimeRef = useRef(0);
  const lastPointerTypeRef = useRef<string>('mouse');

  const longPressTimerRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number; pointerId: number } | null>(null);
  const bufferTimerRef = useRef<number | null>(null);
  const unlockCleanupRef = useRef<(() => void) | null>(null);

  const videoSrc = resolvePublicAssetUrl('media/hero-pipeline.mp4') ?? './media/hero-pipeline.mp4';
  const captionsSrc =
    resolvePublicAssetUrl('media/hero-pipeline.vtt') ?? './media/hero-pipeline.vtt';

  const audioRequested = (isHovering && !hoverManualMute) || isLongPressing || isKeyboardActive;
  const effectiveMuted = !audioRequested || needsGestureUnlock;

  const bufferPreview =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('bufferPreview') === '1';
  const showBufferOverlay = bufferPreview || isBuffering;

  const clearLongPressTimer = useCallback(() => {
    if (longPressTimerRef.current !== null) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  }, []);

  const clearUnlockListeners = useCallback(() => {
    unlockCleanupRef.current?.();
    unlockCleanupRef.current = null;
  }, []);

  const clearBufferTimer = useCallback(() => {
    if (bufferTimerRef.current !== null) {
      window.clearTimeout(bufferTimerRef.current);
      bufferTimerRef.current = null;
    }
  }, []);

  const isAudioStillWanted = useCallback(() => {
    return (
      (isHoveringRef.current && !hoverManualMuteRef.current) ||
      isLongPressingRef.current ||
      isKeyboardActiveRef.current
    );
  }, []);

  const muteVideo = useCallback(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
    }
  }, []);

  const attemptUnmuteRef = useRef<() => Promise<void>>(async () => {});

  const attemptUnmute = useCallback(async () => {
    const video = videoRef.current;
    if (!video || !isAudioStillWanted()) return;

    video.muted = false;
    try {
      const result = video.play();
      if (result && typeof result.then === 'function') {
        await result;
      }
      if (!isAudioStillWanted()) {
        video.muted = true;
        return;
      }
      setNeedsGestureUnlock(false);
      clearUnlockListeners();
    } catch {
      // Browser blocked unmuted playback before a direct user gesture; keep video playing muted.
      video.muted = true;
      if (!reducedMotion) {
        const mutedPlay = video.play();
        if (mutedPlay && typeof mutedPlay.catch === 'function') {
          mutedPlay.catch(() => undefined);
        }
      }
      if (!isAudioStillWanted()) return;
      setNeedsGestureUnlock(true);

      if (!unlockCleanupRef.current) {
        const onUnlockGesture = () => {
          clearUnlockListeners();
          setNeedsGestureUnlock(false);
          if (isAudioStillWanted()) {
            void attemptUnmuteRef.current();
          }
        };
        window.addEventListener('pointerdown', onUnlockGesture, { passive: true });
        window.addEventListener('keydown', onUnlockGesture);
        unlockCleanupRef.current = () => {
          window.removeEventListener('pointerdown', onUnlockGesture);
          window.removeEventListener('keydown', onUnlockGesture);
        };
      }
    }
  }, [clearUnlockListeners, isAudioStillWanted, reducedMotion]);

  useEffect(() => {
    attemptUnmuteRef.current = attemptUnmute;
  }, [attemptUnmute]);

  // Keep DOM video.muted synced with effectiveMuted
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = effectiveMuted;
  }, [effectiveMuted]);

  // Start muted looping visual playback on mount when reduced motion is off
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;

    if (!reducedMotion) {
      const playAttempt = video.play();
      if (playAttempt && typeof playAttempt.catch === 'function') {
        playAttempt.catch(() => undefined);
      }
    }

    return () => {
      clearLongPressTimer();
      clearBufferTimer();
      clearUnlockListeners();
    };
  }, [clearBufferTimer, clearLongPressTimer, clearUnlockListeners, reducedMotion]);

  // Safety release if pointerup/pointercancel/blur happens outside the video bounds during touch hold
  useEffect(() => {
    if (!isLongPressing) return;

    const endTouchHold = () => {
      clearLongPressTimer();
      touchStartRef.current = null;
      lastTouchTimeRef.current = Date.now();
      setNeedsGestureUnlock(false);
      clearUnlockListeners();
      if (isLongPressingRef.current) {
        isLongPressingRef.current = false;
        setIsLongPressing(false);
      }
      if (!isAudioStillWanted()) {
        muteVideo();
      }
    };

    window.addEventListener('pointerup', endTouchHold, { passive: true });
    window.addEventListener('pointercancel', endTouchHold, { passive: true });
    window.addEventListener('blur', endTouchHold);

    return () => {
      window.removeEventListener('pointerup', endTouchHold);
      window.removeEventListener('pointercancel', endTouchHold);
      window.removeEventListener('blur', endTouchHold);
    };
  }, [clearLongPressTimer, clearUnlockListeners, isAudioStillWanted, isLongPressing, muteVideo]);

  // Desktop cursor enters video window -> play audio
  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    lastPointerTypeRef.current = event.pointerType || 'mouse';
    if (event.pointerType === 'touch') return;
    if (Date.now() - lastTouchTimeRef.current < SYNTHETIC_MOUSE_GUARD_MS) return;

    setIsCoarseDevice(false);
    isHoveringRef.current = true;
    hoverManualMuteRef.current = false;
    setIsHovering(true);
    setHoverManualMute(false);
    void attemptUnmute();
  };

  // Desktop cursor leaves video window -> mute immediately
  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return;

    isHoveringRef.current = false;
    hoverManualMuteRef.current = false;
    setIsHovering(false);
    setHoverManualMute(false);
    setNeedsGestureUnlock(false);
    clearUnlockListeners();

    if (!isAudioStillWanted()) {
      muteVideo();
    }
  };

  // Touch press start (mobile long press) OR mouse click while hovering to unlock blocked autoplay
  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    lastPointerTypeRef.current = event.pointerType || 'mouse';

    if (event.pointerType === 'touch') {
      setIsCoarseDevice(true);
      lastTouchTimeRef.current = Date.now();
      clearLongPressTimer();
      touchStartRef.current = {
        x: event.clientX,
        y: event.clientY,
        pointerId: event.pointerId,
      };

      longPressTimerRef.current = window.setTimeout(() => {
        longPressTimerRef.current = null;
        if (!touchStartRef.current) return;
        isLongPressingRef.current = true;
        setIsLongPressing(true);
        void attemptUnmute();
      }, LONG_PRESS_DELAY_MS);
      return;
    }

    // Desktop mouse click inside video window unlocks autoplay if browser blocked initial hover sound
    if (isHoveringRef.current && !hoverManualMuteRef.current) {
      setNeedsGestureUnlock(false);
      clearUnlockListeners();
      void attemptUnmute();
    }
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'touch') {
      if (
        !isHoveringRef.current &&
        Date.now() - lastTouchTimeRef.current >= SYNTHETIC_MOUSE_GUARD_MS
      ) {
        handlePointerEnter(event);
      }
      return;
    }
    if (!touchStartRef.current || isLongPressingRef.current) {
      return;
    }
    const dx = event.clientX - touchStartRef.current.x;
    const dy = event.clientY - touchStartRef.current.y;
    if (Math.hypot(dx, dy) > TOUCH_MOVE_CANCEL_PX) {
      clearLongPressTimer();
      touchStartRef.current = null;
    }
  };

  const handleTouchRelease = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'touch') return;
    lastTouchTimeRef.current = Date.now();
    clearLongPressTimer();
    touchStartRef.current = null;
    setNeedsGestureUnlock(false);
    clearUnlockListeners();

    if (isLongPressingRef.current) {
      isLongPressingRef.current = false;
      setIsLongPressing(false);
      if (!isAudioStillWanted()) {
        muteVideo();
      }
    }
  };

  const handleAudioButtonClick = (event: MouseEvent<HTMLButtonElement>) => {
    // Keyboard activation (Enter / Space)
    if (event.detail === 0) {
      const next = !isKeyboardActiveRef.current;
      isKeyboardActiveRef.current = next;
      setIsKeyboardActive(next);
      setNeedsGestureUnlock(false);
      if (next) {
        void attemptUnmute();
      } else if (!isAudioStillWanted()) {
        muteVideo();
      }
      return;
    }

    // Ignore short touch taps so mobile audio stays strictly long-press only
    if (lastPointerTypeRef.current === 'touch') {
      return;
    }

    // Desktop click while hovering
    if (needsGestureUnlock && isHoveringRef.current) {
      setNeedsGestureUnlock(false);
      hoverManualMuteRef.current = false;
      setHoverManualMute(false);
      void attemptUnmute();
      return;
    }

    if (isHoveringRef.current) {
      const nextManualMute = !hoverManualMuteRef.current;
      hoverManualMuteRef.current = nextManualMute;
      setHoverManualMute(nextManualMute);
      if (nextManualMute) {
        if (!isAudioStillWanted()) muteVideo();
      } else {
        void attemptUnmute();
      }
    }
  };

  const handleShellBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget)) {
      return;
    }
    if (isKeyboardActiveRef.current) {
      isKeyboardActiveRef.current = false;
      setIsKeyboardActive(false);
      if (!isAudioStillWanted()) {
        muteVideo();
      }
    }
  };

  const handleLoadStart = () => {
    clearBufferTimer();
    const video = videoRef.current;
    if (video && video.readyState >= 3) {
      setIsBuffering(false);
      return;
    }
    bufferTimerRef.current = window.setTimeout(() => {
      if (videoRef.current && videoRef.current.readyState < 3) {
        setIsBuffering(true);
      }
    }, 180);
  };

  const handleWaiting = () => {
    clearBufferTimer();
    setIsBuffering(true);
  };

  const handleReady = () => {
    clearBufferTimer();
    setIsBuffering(false);
  };

  const statusText = !effectiveMuted
    ? 'Sound'
    : needsGestureUnlock && isHovering
      ? 'Click for audio'
      : isCoarseDevice
        ? 'Hold for audio'
        : 'Hover for audio';

  const statusAriaLabel = !effectiveMuted
    ? 'Mute video audio'
    : isCoarseDevice
      ? 'Press and hold video to play audio'
      : needsGestureUnlock && isHovering
        ? 'Click to enable hover video audio'
        : 'Hover over video to play audio';

  return (
    <div
      className={`hero-video-shell${!effectiveMuted ? ' is-audio-active' : ''}`}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handleTouchRelease}
      onPointerCancel={handleTouchRelease}
      onBlur={handleShellBlur}
      onContextMenu={(event) => event.preventDefault()}
    >
      <video
        ref={videoRef}
        className="hero-video"
        src={videoSrc}
        autoPlay={!reducedMotion}
        muted
        loop
        playsInline
        preload="auto"
        aria-label="Animated pipeline demonstration: raw data signals transforming through intelligence thresholds into reliable software outcomes"
        onLoadStart={handleLoadStart}
        onWaiting={handleWaiting}
        onStalled={handleWaiting}
        onLoadedData={handleReady}
        onCanPlay={handleReady}
        onPlaying={handleReady}
      >
        <track kind="captions" src={captionsSrc} srcLang="en" label="English descriptions" />
      </video>

      {showBufferOverlay ? (
        <div className="hero-video__buffer" role="status" aria-live="polite">
          <div className="packet-loader" aria-hidden="true">
            <svg className="packet-loader__svg" viewBox="0 0 112 58" fill="none">
              {/* Incoming small data packets flowing directly into page lines */}
              <rect x="6" y="21" width="8" height="6" rx="1.2" className="packet-dot packet-dot--1" />
              <rect x="6" y="29" width="8" height="6" rx="1.2" className="packet-dot packet-dot--2" />
              <rect x="6" y="37" width="8" height="6" rx="1.2" className="packet-dot packet-dot--3" />

              {/* Target document page being filled by incoming packets */}
              <path
                d="M62 8H88L98 18V50H62V8Z"
                className="packet-page__frame"
              />
              <path d="M88 8V18H98" className="packet-page__fold" />

              {/* Page lines filling progressively as packets arrive */}
              <rect x="68" y="22" width="22" height="4" rx="1" className="packet-page__track" />
              <rect x="68" y="22" width="22" height="4" rx="1" className="packet-page__fill packet-page__fill--1" />

              <rect x="68" y="30" width="24" height="4" rx="1" className="packet-page__track" />
              <rect x="68" y="30" width="24" height="4" rx="1" className="packet-page__fill packet-page__fill--2" />

              <rect x="68" y="38" width="18" height="4" rx="1" className="packet-page__track" />
              <rect x="68" y="38" width="18" height="4" rx="1" className="packet-page__fill packet-page__fill--3" />
            </svg>
            <span className="packet-loader__label">Buffering stream</span>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        className={`hero-video__audio-btn${!effectiveMuted ? ' is-active' : ''}`}
        aria-pressed={!effectiveMuted}
        aria-label={statusAriaLabel}
        onClick={handleAudioButtonClick}
      >
        {effectiveMuted ? <VolumeMutedIcon /> : <VolumeOnIcon />}
        <span>{statusText}</span>
      </button>
    </div>
  );
}
