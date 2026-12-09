import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  Layers,
  Microscope,
  SlidersHorizontal,
} from 'lucide-react';

interface SplitMetric {
  split: '25%' | '50%' | '75%' | '100%';
  trainImgs: number;
  testAccuracy: string;
  weightedF1: string;
  extraMetrics?: string;
  evalNote: string;
}

const DATA_SPLITS: SplitMetric[] = [
  {
    split: '25%',
    trainImgs: 217,
    testAccuracy: '53.76%',
    weightedF1: '55.02%',
    evalNote:
      'Low-data baseline with frozen backbone; limited sample diversity causes confusion across similar leaf shapes.',
  },
  {
    split: '50%',
    trainImgs: 434,
    testAccuracy: '60.75%',
    weightedF1: '62.01%',
    evalNote:
      'Doubling training samples improves midrib and margin separation across the five Santalum classes.',
  },
  {
    split: '75%',
    trainImgs: 651,
    testAccuracy: '68.28%',
    weightedF1: '68.82%',
    evalNote:
      'Unfrozen upper EfficientNetV2-B2 layers sharpen petiole and venation localization under varied lighting.',
  },
  {
    split: '100%',
    trainImgs: 868,
    testAccuracy: '78.49%',
    weightedF1: '78.53%',
    extraMetrics: '77.36% macro P · 74.91% macro R · 75.45% macro F1',
    evalNote:
      'Final Boosted 300×300 + 6-View TTA model—surpassing the client’s 72% benchmark on fixed 1,240-image dataset.',
  },
];

function FallbackAssetImage({
  candidates,
  alt,
  className,
}: {
  candidates: string[];
  alt: string;
  className?: string;
}) {
  const [idx, setIdx] = useState(0);
  const [failed, setFailed] = useState(false);
  const candidatesKey = candidates.join('|');

  useEffect(() => {
    setIdx(0);
    setFailed(false);
  }, [candidatesKey]);

  if (failed || idx >= candidates.length) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#142621] p-6 text-center text-white/85">
        <p className="font-mono text-xs font-semibold text-[#F97316]">
          Image not found: {candidates[0]}
        </p>
        <p className="mt-1 font-mono text-[11px] text-white/65">
          Checked: {candidates.join(', ')}
        </p>
        <p className="mt-1.5 text-xs text-white/70">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={candidates[idx]}
      alt={alt}
      onError={() => {
        if (idx + 1 < candidates.length) {
          setIdx(idx + 1);
        } else {
          setFailed(true);
        }
      }}
      className={className}
    />
  );
}

export function SantalumInspectorCard() {
  const [viewMode, setViewMode] = useState<
    'raw' | 'compare' | 'gradcam' | 'matrix'
  >('compare');
  const [sliderPct, setSliderPct] = useState<number>(60);
  const [activeSplit, setActiveSplit] = useState<SplitMetric['split']>('100%');

  const splitData =
    DATA_SPLITS.find((d) => d.split === activeSplit) ?? DATA_SPLITS[3];

  const gradOverlayPct =
    viewMode === 'raw' ? 0 : viewMode === 'gradcam' ? 100 : sliderPct;

  return (
    <article className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-xs sm:p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-[#0D4A3E] uppercase">
          <Microscope className="h-3.5 w-3.5 text-[#EA580C]" />
          <span>GRAD-CAM / EXPLAINABILITY INSPECTOR</span>
        </div>
        <span className="rounded-full border border-[#DEDBD2] bg-[#FAF9F6] px-3 py-1 font-mono text-[10.5px] font-semibold tracking-[0.06em] text-[#374151] uppercase">
          EfficientNetV2-B2 · 6-VIEW TTA · 78.49% ACC
        </span>
      </div>

      <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#4B5563]">
        Multi-stage classification across five <em>Santalum</em> species (<em>S. album</em>,{' '}
        <em>S. ellipticum</em>, <em>S. freycinetianum</em>, <em>S. haleakalae</em>, and{' '}
        <em>S. paniculatum</em>) with Grad-CAM visual explainability.
      </p>

      {/* Full-Width Visual Stage Header & Controls */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold tracking-tight text-[#111827]">
            {viewMode === 'matrix'
              ? 'Final Model Confusion Matrix (6-View TTA)'
              : 'Botanical Specimen & Grad-CAM Attention'}
          </h3>
          <p className="text-[12px] text-[#6B7280]">
            {viewMode === 'matrix'
              ? '78.49% Test Accuracy · 78.53% Weighted F1 across all 5 classes'
              : 'Slide or toggle to compare raw specimen input against Grad-CAM focus'}
          </p>
        </div>

        {/* View Switcher */}
        <div className="inline-flex flex-wrap rounded-lg border border-[#E5E7EB] bg-[#FAF9F6] p-0.5 text-[11.5px] font-medium">
          {(
            [
              { id: 'raw', label: 'Raw Input' },
              { id: 'compare', label: 'Compare' },
              { id: 'gradcam', label: 'Grad-CAM' },
              { id: 'matrix', label: 'Confusion Matrix' },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setViewMode(m.id)}
              className={`rounded-md px-2.5 py-1 transition-colors cursor-pointer ${
                viewMode === m.id
                  ? 'bg-[#0D4A3E] text-white'
                  : 'text-[#4B5563] hover:text-[#111827]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Large Full-Width Image Stage */}
      <div className="mt-3">
        {viewMode === 'matrix' ? (
          <div
            key="confusion-matrix-view"
            className="relative aspect-[16/9] min-h-[280px] w-full overflow-hidden rounded-xl border border-[#E5E7EB] bg-white sm:min-h-[360px]"
          >
            <FallbackAssetImage
              key="confusion-matrix-img"
              candidates={[
                '/image/Confusion_Matrix.png',
                '/image/Confusion_Matrix.jpg',
                '/image/Confusion_Matrix.jpeg',
                '/image/Confusion_Matrix.webp',
              ]}
              alt="Final Model Confusion Matrix with 6-View TTA (78.49% Acc)"
              className="h-full w-full bg-white object-contain p-3"
            />
            <div className="absolute top-3 left-3 rounded-md bg-[#0D4A3E]/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-white">
              6-View TTA · 78.49% Acc
            </div>
          </div>
        ) : (
          <div
            key="specimen-gradcam-view"
            className="relative aspect-[16/9] min-h-[280px] w-full overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#0F241F] sm:min-h-[360px]"
          >
            {/* Base Clean Specimen (/image/1.jpeg with fallbacks) */}
            <FallbackAssetImage
              key="raw-specimen-img"
              candidates={[
                '/image/1.jpeg',
                '/image/1.jpg',
                '/image/1.webp',
                '/image/san1.png',
              ]}
              alt="Santalum clean botanical specimen"
              className="h-full w-full object-contain bg-[#0F241F]"
            />

            {/* Grad-CAM Attention Overlay (/image/san3.png with extension fallbacks) */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 overflow-hidden"
              style={{ width: `${gradOverlayPct}%` }}
            >
              <div className="relative h-full w-full">
                <FallbackAssetImage
                  key="gradcam-img"
                  candidates={[
                    '/image/san3.png',
                    '/image/san3.jpg',
                    '/image/san3.jpeg',
                    '/image/san3.webp',
                  ]}
                  alt="Santalum Grad-CAM heatmap"
                  className="h-full w-full max-w-none object-contain bg-[#0F241F]"
                />
              </div>
            </div>

            {viewMode === 'compare' && (
              <div
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.6)]"
                style={{ left: `${gradOverlayPct}%` }}
              >
                <span className="absolute top-1/2 -left-2.5 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full border border-[#0D4A3E] bg-white text-[9px] font-bold text-[#0D4A3E] shadow">
                  ↔
                </span>
              </div>
            )}

            <div className="absolute top-3 left-3 rounded-md bg-black/70 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-white uppercase backdrop-blur-xs">
              {viewMode === 'raw'
                ? 'Raw Input'
                : viewMode === 'gradcam'
                ? 'Grad-CAM Heatmap'
                : `Grad-CAM ${gradOverlayPct}%`}
            </div>
          </div>
        )}

        {viewMode === 'compare' && (
          <div className="mt-2.5 flex items-center gap-3 rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] px-3.5 py-2">
            <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-[#0D4A3E]" />
            <span className="text-[11px] font-medium text-[#4B5563]">Raw</span>
            <input
              type="range"
              min={0}
              max={100}
              value={sliderPct}
              onChange={(e) => setSliderPct(Number(e.target.value))}
              aria-label="Grad-CAM comparison slider"
              className="flex-1 accent-[#0D4A3E] cursor-pointer"
            />
            <span className="text-[11px] font-medium text-[#EA580C]">
              Grad-CAM
            </span>
          </div>
        )}
      </div>

      {/* Balanced 2-Column Benchmark & Interpretability Grid Below Image */}
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Interactive Dataset Split Benchmark Switcher */}
        <div className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] p-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.14em] text-[#0D4A3E] uppercase">
                <Layers className="h-3.5 w-3.5 text-[#EA580C]" />
                <span>Dataset Split Benchmark</span>
              </p>
              <span className="font-mono text-[11px] font-semibold text-[#0D4A3E]">
                {splitData.trainImgs} train imgs
              </span>
            </div>

            <div className="mt-3 grid grid-cols-4 gap-1.5">
              {DATA_SPLITS.map((d) => (
                <button
                  key={d.split}
                  type="button"
                  onClick={() => setActiveSplit(d.split)}
                  className={`rounded-lg border py-1.5 font-mono text-[12px] font-semibold transition-colors cursor-pointer ${
                    activeSplit === d.split
                      ? 'border-[#0D4A3E] bg-[#0D4A3E] text-white'
                      : 'border-[#E5E7EB] bg-white text-[#374151] hover:border-[#0D4A3E]/50'
                  }`}
                >
                  {d.split}
                </button>
              ))}
            </div>

            <div className="mt-3.5 grid grid-cols-2 gap-3 border-t border-[#E5E7EB] pt-3">
              <div>
                <p className="text-[11px] font-medium text-[#6B7280]">
                  Test Accuracy
                </p>
                <p className="font-mono text-2xl font-bold text-[#0D4A3E]">
                  {splitData.testAccuracy}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-[#6B7280]">
                  Weighted F1
                </p>
                <p className="font-mono text-2xl font-bold text-[#111827]">
                  {splitData.weightedF1}
                </p>
              </div>
            </div>

            {splitData.extraMetrics && (
              <p className="mt-2 rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1.5 font-mono text-[10.5px] font-medium text-[#0D4A3E]">
                {splitData.extraMetrics}
              </p>
            )}
          </div>

          <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#4B5563]">
            {splitData.evalNote}
          </p>
        </div>

        {/* Interpretability & Client Context */}
        <div className="flex flex-col justify-between gap-4">
          <div className="rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] p-4">
            <p className="flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.14em] text-[#0D4A3E] uppercase">
              <Eye className="h-3.5 w-3.5" />
              <span>Model Attention &amp; Client Trust</span>
            </p>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#1F2937]">
              <strong>Focused regions:</strong> Leaf venation, margin curvature, petiole junctions, and surface cuticle texture across all five <em>Santalum</em> classes.
            </p>
            <p className="mt-1.5 text-[12px] leading-relaxed text-[#4B5563]">
              Grad-CAM overlays verify predictions rely on true botanical structures rather than background artifacts.
            </p>
          </div>

          <div className="rounded-xl border border-[#DEDBD2] bg-[#FAF9F6] p-4">
            <p className="flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.14em] text-[#EA580C] uppercase">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Client Delivery · ₹2,200 Paid Engagement</span>
            </p>
            <p className="mt-1.5 text-[12px] leading-relaxed text-[#374151]">
              Scoped under strict data-freeze constraints (<span className="font-mono font-semibold">1,240</span> images), beating the client&apos;s{' '}
              <span className="font-mono font-semibold">72%</span> benchmark at{' '}
              <span className="font-mono font-semibold text-[#0D4A3E]">78.49%</span> accuracy. Shipped with Gradio app, technical report &amp; execution guide.
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
