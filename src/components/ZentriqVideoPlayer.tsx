import { useEffect, useRef, useState } from 'react';
import { AlertCircle, VolumeX } from 'lucide-react';

export function ZentriqVideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [videoError, setVideoError] = useState(false);

  // Enforce muted audio on mount
  useEffect(() => {
    const vid = videoRef.current;
    if (vid) {
      vid.muted = true;
      vid.defaultMuted = true;
    }
  }, []);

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
  }, []);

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
          <p className="mt-1 max-w-md text-xs text-white/70">
            Verify that <code className="text-white">zentriq_v.mp4</code> or{' '}
            <code className="text-white">zentriq_v.webm</code> exists inside{' '}
            <code className="text-white">public/video/</code>.
          </p>
        </div>
      ) : (
        <div className="relative">
          <video
            ref={videoRef}
            controls
            muted
            playsInline
            preload="metadata"
            onError={() => setVideoError(true)}
            className="aspect-video w-full bg-black object-contain"
          >
            <source src="/video/zentriq_v.mp4" type="video/mp4" />
            <source src="/video/zentriq_v.webm" type="video/webm" />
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
