import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { resolvePublicAssetUrl } from '../lib/content';
import { VolumeMutedIcon, VolumeOnIcon } from './Icons';

/**
 * Looping 10-second Hero pipeline video with default-unmuted audio (handling browser
 * autoplay restrictions gracefully), a translucent corner mute toggle, and a custom
 * page-and-packets buffering overlay when network loading stalls.
 */
export function PipelineVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [userMuted, setUserMuted] = useState(false);
  const [autoplayFallbackMuted, setAutoplayFallbackMuted] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);

  const userMutedRef = useRef(userMuted);
  useEffect(() => {
    userMutedRef.current = userMuted;
  }, [userMuted]);

  const bufferTimerRef = useRef<number | null>(null);
  const videoSrc = resolvePublicAssetUrl('media/hero-pipeline.mp4') ?? './media/hero-pipeline.mp4';
  const captionsSrc =
    resolvePublicAssetUrl('media/hero-pipeline.vtt') ?? './media/hero-pipeline.vtt';
  const effectiveMuted = userMuted || autoplayFallbackMuted;
  const bufferPreview =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('bufferPreview') === '1';
  const showBufferOverlay = bufferPreview || isBuffering;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = effectiveMuted;
  }, [effectiveMuted]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;

    let cancelled = false;
    let unlockCleanup: (() => void) | null = null;

    const attachFirstGestureUnlock = () => {
      const unlock = (event: Event) => {
        if (event.target instanceof Element && event.target.closest('.hero-video__audio-btn')) {
          cleanupListeners();
          return;
        }
        if (cancelled || userMutedRef.current || !videoRef.current) return;
        videoRef.current.muted = false;
        setAutoplayFallbackMuted(false);
        const playAttempt = videoRef.current.play();
        if (playAttempt && typeof playAttempt.catch === 'function') {
          playAttempt.catch(() => undefined);
        }
        cleanupListeners();
      };

      const cleanupListeners = () => {
        window.removeEventListener('pointerdown', unlock);
        window.removeEventListener('keydown', unlock);
        unlockCleanup = null;
      };

      window.addEventListener('pointerdown', unlock, { passive: true });
      window.addEventListener('keydown', unlock);
      unlockCleanup = cleanupListeners;
    };

    const startPlayback = async () => {
      video.muted = userMutedRef.current;
      try {
        const result = video.play();
        if (result && typeof result.then === 'function') {
          await result;
        }
      } catch {
        if (cancelled) return;
        // Browser blocked unmuted autoplay before first interaction: loop muted and unlock on gesture.
        if (!userMutedRef.current) {
          video.muted = true;
          setAutoplayFallbackMuted(true);
          try {
            const mutedPlay = video.play();
            if (mutedPlay && typeof mutedPlay.then === 'function') {
              await mutedPlay;
            }
          } catch {
            // Playback remains paused until user interaction.
          }
          attachFirstGestureUnlock();
        }
      }
    };

    void startPlayback();

    return () => {
      cancelled = true;
      unlockCleanup?.();
      if (bufferTimerRef.current !== null) {
        window.clearTimeout(bufferTimerRef.current);
      }
    };
  }, [reducedMotion]);

  const clearBufferTimer = () => {
    if (bufferTimerRef.current !== null) {
      window.clearTimeout(bufferTimerRef.current);
      bufferTimerRef.current = null;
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

  const handleToggleMute = () => {
    const video = videoRef.current;
    if (effectiveMuted) {
      setUserMuted(false);
      setAutoplayFallbackMuted(false);
      if (video) {
        video.muted = false;
        const p = video.play();
        if (p && typeof p.catch === 'function') p.catch(() => undefined);
      }
    } else {
      setUserMuted(true);
      setAutoplayFallbackMuted(false);
      if (video) {
        video.muted = true;
      }
    }
  };

  return (
    <div className="hero-video-shell">
      <video
        ref={videoRef}
        className="hero-video"
        src={videoSrc}
        autoPlay={!reducedMotion}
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
        className="hero-video__audio-btn"
        aria-pressed={effectiveMuted}
        aria-label={effectiveMuted ? 'Unmute video audio' : 'Mute video audio'}
        onPointerDown={(e) => e.stopPropagation()}
        onClick={handleToggleMute}
      >
        {effectiveMuted ? <VolumeMutedIcon /> : <VolumeOnIcon />}
        <span>{effectiveMuted ? 'Muted' : 'Sound'}</span>
      </button>
    </div>
  );
}
