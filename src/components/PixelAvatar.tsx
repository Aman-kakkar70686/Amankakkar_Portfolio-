import { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export type PixelAvatarVariant = 'head' | 'bust';

interface PixelAvatarProps {
  variant?: PixelAvatarVariant;
  className?: string;
  alt?: string;
  animateIdle?: boolean;
  fallbackClassName?: string;
}

interface CachedProcessedAvatar {
  canvas: HTMLCanvasElement;
  dataUrl: string;
}

let cachedAvatarPromise: Promise<CachedProcessedAvatar> | null = null;

function isCheckerboardPixel(r: number, g: number, b: number, a: number): boolean {
  if (a < 16) return true;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const saturation = max - min;
  const avg = (r + g + b) / 3;
  // Tight tolerance for neutral light-gray and white checkerboard tones; preserves dark outlines & skin
  return saturation <= 24 && avg >= 134;
}

function getProcessedAvatar(): Promise<CachedProcessedAvatar> {
  if (cachedAvatarPromise) return cachedAvatarPromise;

  cachedAvatarPromise = new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const w = img.naturalWidth || img.width;
      const h = img.naturalHeight || img.height;
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;

      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) {
        reject(new Error('Could not initialize 2D canvas context'));
        return;
      }

      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, 0, 0, w, h);

      const imageData = ctx.getImageData(0, 0, w, h);
      const data = imageData.data;

      // If the PNG already has a transparent background (alpha === 0 at corners), skip flood-fill
      const cornerAlpha =
        data[3] +
        data[((w - 1) * 4) + 3] +
        data[((h - 1) * w * 4) + 3] +
        data[((h * w - 1) * 4) + 3];

      if (cornerAlpha > 64) {
        const visited = new Uint8Array(w * h);
        const queue = new Int32Array(w * h);
        let head = 0;
        let tail = 0;

        const enqueueIfBg = (x: number, y: number) => {
          if (x < 0 || x >= w || y < 0 || y >= h) return;
          const idx = y * w + x;
          if (visited[idx]) return;
          const p = idx * 4;
          if (isCheckerboardPixel(data[p], data[p + 1], data[p + 2], data[p + 3])) {
            visited[idx] = 1;
            queue[tail++] = idx;
          }
        };

        for (let x = 0; x < w; x++) {
          enqueueIfBg(x, 0);
          enqueueIfBg(x, h - 1);
        }
        for (let y = 1; y < h - 1; y++) {
          enqueueIfBg(0, y);
          enqueueIfBg(w - 1, y);
        }

        while (head < tail) {
          const idx = queue[head++];
          const p = idx * 4;
          data[p + 3] = 0;

          const x = idx % w;
          const y = (idx - x) / w;

          if (x > 0) enqueueIfBg(x - 1, y);
          if (x < w - 1) enqueueIfBg(x + 1, y);
          if (y > 0) enqueueIfBg(x, y - 1);
          if (y < h - 1) enqueueIfBg(x, y + 1);
        }

        ctx.putImageData(imageData, 0, 0);
      }
      const dataUrl = canvas.toDataURL('image/png');
      resolve({ canvas, dataUrl });
    };

    img.onerror = () => {
      cachedAvatarPromise = null;
      reject(new Error('Failed to load /aman_logo.png'));
    };

    img.src = '/aman_logo.png';
  });

  return cachedAvatarPromise;
}

export function PixelAvatar({
  variant = 'head',
  className = 'h-8 w-8',
  alt = 'Aman Kakkar pixel avatar',
  animateIdle = false,
  fallbackClassName = 'bg-[#0D4A3E] text-white',
}: PixelAvatarProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let active = true;

    getProcessedAvatar()
      .then(({ canvas: sourceCanvas }) => {
        if (!active) return;
        const target = canvasRef.current;
        if (!target) return;

        const sw = sourceCanvas.width;
        const sh = sourceCanvas.height;

        const crop =
          variant === 'head'
            ? {
                sx: Math.round(sw * 0.34),
                sy: Math.round(sh * 0.11),
                cw: Math.round(sw * 0.32),
                ch: Math.round(sh * 0.34),
              }
            : {
                sx: Math.round(sw * 0.24),
                sy: Math.round(sh * 0.11),
                cw: Math.round(sw * 0.52),
                ch: Math.round(sh * 0.78),
              };

        target.width = crop.cw;
        target.height = crop.ch;

        const ctx = target.getContext('2d');
        if (!ctx) {
          setStatus('error');
          return;
        }

        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, crop.cw, crop.ch);
        ctx.drawImage(
          sourceCanvas,
          crop.sx,
          crop.sy,
          crop.cw,
          crop.ch,
          0,
          0,
          crop.cw,
          crop.ch
        );
        setStatus('ready');
      })
      .catch(() => {
        if (active) setStatus('error');
      });

    return () => {
      active = false;
    };
  }, [variant]);

  if (status === 'error') {
    return (
      <span
        aria-label={alt}
        className={`inline-flex shrink-0 items-center justify-center rounded-md text-xs font-bold tracking-wider ${fallbackClassName} ${className}`}
      >
        {PORTFOLIO_DATA.initials}
      </span>
    );
  }

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
    >
      {status === 'loading' && (
        <span
          className={`absolute inset-0 flex items-center justify-center rounded-md text-[10px] font-bold tracking-wider ${fallbackClassName}`}
        >
          {PORTFOLIO_DATA.initials}
        </span>
      )}
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={alt}
        className={`pixelated h-full w-full object-contain transition-opacity duration-150 ${
          status === 'ready' ? 'opacity-100' : 'opacity-0'
        } ${animateIdle ? 'animate-pixel-idle' : ''}`}
      />
    </span>
  );
}
