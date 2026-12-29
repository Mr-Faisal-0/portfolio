import { useCallback, useEffect, useRef, useState, type FocusEvent, type MouseEvent, type PointerEvent } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { resolvePublicAssetUrl } from '../lib/content';
import { VolumeMutedIcon, VolumeOnIcon } from './Icons';

const LONG_PRESS_MS = 380;
const MOVE_CANCEL_PX = 12;
const SYNTHETIC_GUARD_MS = 700;

type AudioState = { hover: boolean; manualMute: boolean; longPress: boolean; keyboard: boolean; blocked: boolean };
const INIT_AUDIO: AudioState = { hover: false, manualMute: false, longPress: false, keyboard: false, blocked: false };
const wantsSound = (s: AudioState) => (s.hover && !s.manualMute) || s.longPress || s.keyboard;
const PACKET_DOTS = [21, 29, 37] as const;
const PACKET_BARS: ReadonlyArray<readonly [number, number]> = [[22, 22], [30, 24], [38, 18]];

/** Looping hero demo video with cursor-only hover audio and mobile long-press audio. */
export function PipelineVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const reducedMotion = useReducedMotion();

  const [audio, setAudio] = useState<AudioState>(INIT_AUDIO);
  const [isBuffering, setIsBuffering] = useState(false);
  const [isCoarse, setIsCoarse] = useState(
    () => typeof window !== 'undefined' && Boolean(window.matchMedia?.('(hover: none), (pointer: coarse)').matches),
  );

  const audioRef = useRef(INIT_AUDIO);
  const lastTouchRef = useRef(0);
  const lastPtrTypeRef = useRef('mouse');
  const timersRef = useRef<{ press: number | null; buf: number | null }>({ press: null, buf: null });
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const unlockCleanupRef = useRef<(() => void) | null>(null);

  const syncAudio = useCallback((patch: Partial<AudioState>) => {
    const next = { ...audioRef.current, ...patch };
    audioRef.current = next;
    setAudio(next);
  }, []);

  const clearTimer = useCallback((key: 'press' | 'buf') => {
    const id = timersRef.current[key];
    if (id !== null) {
      window.clearTimeout(id);
      timersRef.current[key] = null;
    }
  }, []);

  const clearUnlock = useCallback(() => {
    unlockCleanupRef.current?.();
    unlockCleanupRef.current = null;
  }, []);

  const effectiveMuted = !wantsSound(audio) || audio.blocked;
  const muteNow = useCallback(() => {
    if (videoRef.current) videoRef.current.muted = true;
  }, []);

  const attemptUnmuteRef = useRef<() => Promise<void>>(async () => {});
  const attemptUnmute = useCallback(async () => {
    const video = videoRef.current;
    if (!video || !wantsSound(audioRef.current)) return;

    video.muted = false;
    try {
      const p = video.play();
      if (p && typeof p.then === 'function') await p;
      if (!wantsSound(audioRef.current)) {
        video.muted = true;
        return;
      }
      syncAudio({ blocked: false });
      clearUnlock();
    } catch {
      video.muted = true;
      if (!reducedMotion) video.play()?.catch?.(() => undefined);
      if (!wantsSound(audioRef.current)) return;
      syncAudio({ blocked: true });
      if (!unlockCleanupRef.current) {
        const unlock = () => {
          clearUnlock();
          syncAudio({ blocked: false });
          if (wantsSound(audioRef.current)) void attemptUnmuteRef.current();
        };
        window.addEventListener('pointerdown', unlock, { passive: true });
        window.addEventListener('keydown', unlock);
        unlockCleanupRef.current = () => {
          window.removeEventListener('pointerdown', unlock);
          window.removeEventListener('keydown', unlock);
        };
      }
    }
  }, [clearUnlock, reducedMotion, syncAudio]);

  useEffect(() => { attemptUnmuteRef.current = attemptUnmute; }, [attemptUnmute]);
  useEffect(() => { if (videoRef.current) videoRef.current.muted = effectiveMuted; }, [effectiveMuted]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    if (!reducedMotion) video.play()?.catch?.(() => undefined);
    return () => {
      clearTimer('press');
      clearTimer('buf');
      clearUnlock();
    };
  }, [clearTimer, clearUnlock, reducedMotion]);

  useEffect(() => {
    if (!audio.longPress) return;
    const endHold = () => {
      clearTimer('press');
      touchStartRef.current = null;
      lastTouchRef.current = Date.now();
      clearUnlock();
      syncAudio({ longPress: false, blocked: false });
      if (!wantsSound(audioRef.current)) muteNow();
    };
    window.addEventListener('pointerup', endHold, { passive: true });
    window.addEventListener('pointercancel', endHold, { passive: true });
    window.addEventListener('blur', endHold);
    return () => {
      window.removeEventListener('pointerup', endHold);
      window.removeEventListener('pointercancel', endHold);
      window.removeEventListener('blur', endHold);
    };
  }, [audio.longPress, clearTimer, clearUnlock, muteNow, syncAudio]);

  const enterDesktop = (type: string) => {
    if (type === 'touch' || Date.now() - lastTouchRef.current < SYNTHETIC_GUARD_MS) return;
    setIsCoarse(false);
    syncAudio({ hover: true, manualMute: false });
    void attemptUnmute();
  };

  const handlePointerEnter = (e: PointerEvent<HTMLDivElement>) => {
    lastPtrTypeRef.current = e.pointerType || 'mouse';
    enterDesktop(lastPtrTypeRef.current);
  };

  const handlePointerLeave = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    clearUnlock();
    syncAudio({ hover: false, manualMute: false, blocked: false });
    if (!wantsSound(audioRef.current)) muteNow();
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    lastPtrTypeRef.current = e.pointerType || 'mouse';
    if (e.pointerType === 'touch') {
      setIsCoarse(true);
      lastTouchRef.current = Date.now();
      clearTimer('press');
      touchStartRef.current = { x: e.clientX, y: e.clientY };
      timersRef.current.press = window.setTimeout(() => {
        timersRef.current.press = null;
        if (!touchStartRef.current) return;
        syncAudio({ longPress: true });
        void attemptUnmute();
      }, LONG_PRESS_MS);
      return;
    }
    if (audioRef.current.hover && !audioRef.current.manualMute) {
      clearUnlock();
      syncAudio({ blocked: false });
      void attemptUnmute();
    }
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'touch') {
      if (!audioRef.current.hover) enterDesktop(e.pointerType || 'mouse');
      return;
    }
    if (!touchStartRef.current || audioRef.current.longPress) return;
    if (Math.hypot(e.clientX - touchStartRef.current.x, e.clientY - touchStartRef.current.y) > MOVE_CANCEL_PX) {
      clearTimer('press');
      touchStartRef.current = null;
    }
  };

  const handleTouchRelease = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'touch') return;
    lastTouchRef.current = Date.now();
    clearTimer('press');
    touchStartRef.current = null;
    clearUnlock();
    if (audioRef.current.longPress) {
      syncAudio({ longPress: false, blocked: false });
      if (!wantsSound(audioRef.current)) muteNow();
    } else {
      syncAudio({ blocked: false });
    }
  };

  const handleButtonClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (e.detail === 0) {
      const next = !audioRef.current.keyboard;
      syncAudio({ keyboard: next, blocked: false });
      if (next) void attemptUnmute();
      else if (!wantsSound(audioRef.current)) muteNow();
      return;
    }
    if (lastPtrTypeRef.current === 'touch' || !audioRef.current.hover) return;
    if (audioRef.current.blocked) {
      syncAudio({ blocked: false, manualMute: false });
      void attemptUnmute();
      return;
    }
    const nextMute = !audioRef.current.manualMute;
    syncAudio({ manualMute: nextMute });
    if (nextMute) {
      if (!wantsSound(audioRef.current)) muteNow();
    } else {
      void attemptUnmute();
    }
  };

  const handleBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget)) return;
    if (audioRef.current.keyboard) {
      syncAudio({ keyboard: false });
      if (!wantsSound(audioRef.current)) muteNow();
    }
  };

  const handleLoadStart = () => {
    clearTimer('buf');
    if (videoRef.current && videoRef.current.readyState >= 3) return setIsBuffering(false);
    timersRef.current.buf = window.setTimeout(() => {
      if (videoRef.current && videoRef.current.readyState < 3) setIsBuffering(true);
    }, 180);
  };
  const handleWaiting = () => { clearTimer('buf'); setIsBuffering(true); };
  const handleReady = () => { clearTimer('buf'); setIsBuffering(false); };

  const videoSrc = resolvePublicAssetUrl('media/hero-pipeline.mp4') ?? './media/hero-pipeline.mp4';
  const captionsSrc = resolvePublicAssetUrl('media/hero-pipeline.vtt') ?? './media/hero-pipeline.vtt';
  const bufferPreview = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('bufferPreview') === '1';

  const label = !effectiveMuted ? 'Sound' : audio.blocked && audio.hover ? 'Click for audio' : isCoarse ? 'Hold for audio' : 'Hover for audio';
  const ariaLabel = !effectiveMuted
    ? 'Mute video audio'
    : isCoarse
      ? 'Press and hold video to play audio'
      : audio.blocked && audio.hover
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
      onBlur={handleBlur}
      onContextMenu={(e) => e.preventDefault()}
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

      {bufferPreview || isBuffering ? (
        <div className="hero-video__buffer" role="status" aria-live="polite">
          <div className="packet-loader" aria-hidden="true">
            <svg className="packet-loader__svg" viewBox="0 0 112 58" fill="none">
              {PACKET_DOTS.map((y, i) => <rect key={y} x="6" y={y} width="8" height="6" rx="1.2" className={`packet-dot packet-dot--${i + 1}`} />)}
              <path d="M62 8H88L98 18V50H62V8Z" className="packet-page__frame" />
              <path d="M88 8V18H98" className="packet-page__fold" />
              {PACKET_BARS.map(([y, width], i) => (
                <g key={y}>
                  <rect x="68" y={y} width={width} height="4" rx="1" className="packet-page__track" />
                  <rect x="68" y={y} width={width} height="4" rx="1" className={`packet-page__fill packet-page__fill--${i + 1}`} />
                </g>
              ))}
            </svg>
            <span className="packet-loader__label">Buffering stream</span>
          </div>
        </div>
      ) : null}

      <button type="button" className={`hero-video__audio-btn${!effectiveMuted ? ' is-active' : ''}`} aria-pressed={!effectiveMuted} aria-label={ariaLabel} onClick={handleButtonClick}>
        {effectiveMuted ? <VolumeMutedIcon /> : <VolumeOnIcon />}
        <span>{label}</span>
      </button>
    </div>
  );
}
