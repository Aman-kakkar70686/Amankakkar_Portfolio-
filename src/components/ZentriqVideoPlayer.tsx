import { useEffect, useRef, useState } from 'react';
import { AlertCircle, RotateCcw, VolumeX } from 'lucide-react';

const MEDIA_ERROR_LABELS: Record<number, string> = {
  1: 'Playback aborted before loading completed.',
  2: 'Network error interrupted the video stream.',
  3: 'Browser could not decode the video frames.',
  4: 'Video file missing, unreachable, or unsupported format.',
};

export function ZentriqVideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [videoError, setVideoError] = useState<string | null>(null);
  const [retryToken, setRetryToken] = useState(0);

  const videoSrc = `${import.meta.env.BASE_URL}video/zentriq_v.mp4`;

  // Enforce muted audio on mount and retry
  useEffect(() => {
    const vid = videoRef.current;
    if (vid) {
      vid.muted = true;
      vid.defaultMuted = true;
    }
  }, [retryToken]);

  // Automatically pause when scrolled out of view to prevent background decoding lag
  useEffect(() => {
    const container = containerRef.current;
    const vid = videoRef.current;
    if (!container || !vid || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting && !vid.paused) {
            vid.pause();
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(container);
    return () => {
      observer.disconnect();
      if (!vid.paused) {
        vid.pause();
      }
    };
  }, [retryToken]);

  const handleVideoError = () => {
    const code = videoRef.current?.error?.code ?? 4;
    setVideoError(
      MEDIA_ERROR_LABELS[code] ?? 'Unable to load /video/zentriq_v.mp4.'
    );
  };

  const handleRetry = () => {
    setVideoError(null);
    setRetryToken((prev) => prev + 1);
  };

  return (
    <div
      ref={containerRef}
      style={{ contain: 'layout paint', transform: 'translateZ(0)' }}
      className="mt-5 overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#0F172A]"
    >
      {videoError ? (
        <div className="flex aspect-video flex-col items-center justify-center bg-[#141922] p-6 text-center text-white">
          <AlertCircle className="h-7 w-7 text-[#EA580C]" />
          <p className="mt-2 font-mono text-xs font-semibold text-[#F97316]">
            Video unavailable: /video/zentriq_v.mp4
          </p>
          <p className="mt-1 max-w-md text-xs text-white/70">{videoError}</p>
          <button
            type="button"
            onClick={handleRetry}
            className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/20 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Retry video</span>
          </button>
        </div>
      ) : (
        <div className="relative">
          <video
            key={retryToken}
            ref={videoRef}
            src={videoSrc}
            controls
            muted
            playsInline
            preload="metadata"
            onError={handleVideoError}
            className="aspect-video w-full bg-black object-contain"
          >
            Your browser does not support HTML5 video playback.
          </video>

          <div className="flex items-center justify-between border-t border-white/10 bg-[#111827] px-3.5 py-2 text-[11px] text-white/75">
            <span className="font-medium">
              Zentriq Walkthrough · FastAPI, PostgreSQL &amp; Gemini 2.5 Flash
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-white/65">
              <VolumeX className="h-3 w-3 text-[#EA580C]" />
              <span>Muted by default</span>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
