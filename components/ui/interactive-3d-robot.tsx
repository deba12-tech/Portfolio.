'use client';

import { Suspense, lazy, useCallback, useEffect, useRef } from 'react';
import type { Application } from '@splinetool/runtime';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const Spline = lazy(() => import('@splinetool/react-spline'));

interface InteractiveRobotSplineProps {
  scene: string;
  className?: string;
}

type SplinePipeline = {
  setWatermark: (texture: unknown) => void;
  logoOverlayPass?: { enabled: boolean };
  disableUIOverlay?: () => void;
};

type SplineAppInternals = Application & {
  _renderer?: { pipeline?: SplinePipeline };
};

function disableSplineWatermark(app: Application) {
  const pipeline = (app as SplineAppInternals)._renderer?.pipeline;
  if (!pipeline) return false;

  pipeline.setWatermark(null);
  if (pipeline.logoOverlayPass) {
    pipeline.logoOverlayPass.enabled = false;
  }
  pipeline.disableUIOverlay?.();
  return true;
}

function removeDomWatermark(root: ParentNode) {
  root.querySelectorAll('#logo, a[href*="spline"]').forEach((el) => el.remove());
  root.querySelectorAll('[class*="watermark"], [id*="watermark"]').forEach((el) => el.remove());
}

export function InteractiveRobotSpline({ scene, className }: InteractiveRobotSplineProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const onLoad = useCallback((app: Application) => {
    const run = () => {
      disableSplineWatermark(app);
      removeDomWatermark(containerRef.current ?? document);
    };

    run();
    requestAnimationFrame(run);
    window.setTimeout(run, 100);
    window.setTimeout(run, 500);
  }, []);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    removeDomWatermark(root);

    const observer = new MutationObserver(() => {
      removeDomWatermark(root);
    });

    observer.observe(root, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={cn('spline-scene relative h-full w-full overflow-hidden', className)}>
      <Suspense
        fallback={
          <div className="flex h-full w-full items-center justify-center bg-[var(--bg-base)] text-[var(--text-muted)]">
            <Loader2 className="mr-2 h-5 w-5 animate-spin text-[var(--lavender)]" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-widest">Loading 3D scene</span>
          </div>
        }
      >
        <Spline scene={scene} className="h-full w-full" onLoad={onLoad} />
      </Suspense>

      {/* Covers WebGL-rendered badge if runtime API cannot disable it */}
      <div
        className="pointer-events-none absolute bottom-0 right-0 z-[5] h-16 w-48"
        style={{
          background:
            'linear-gradient(135deg, transparent 0%, var(--bg-base) 55%, var(--bg-base) 100%)',
        }}
        aria-hidden="true"
      />
    </div>
  );
}
