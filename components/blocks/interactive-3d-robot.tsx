'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { InteractiveRobotSpline } from '@/components/ui/interactive-3d-robot';

const ROBOT_SCENE_URL =
  'https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode';

type HeroRobotSceneProps = {
  ready?: boolean;
};

function HeroRobotSceneInner({ ready = true }: HeroRobotSceneProps) {
  return (
    <motion.div
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      initial={{ opacity: 0 }}
      animate={ready ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 1.2, delay: ready ? 0.4 : 0, ease: [0.16, 1, 0.3, 1] }}
      aria-hidden="true"
    >
      <div
        className="
          pointer-events-auto absolute
          -right-[8%] top-[8%] h-[72%] w-[min(620px,58vw)]
          md:-right-[4%] md:top-[6%] md:h-[78%] md:w-[min(680px,52vw)]
          lg:right-0 lg:top-[4%] lg:h-[82%] lg:w-[min(720px,48vw)]
        "
      >
        <InteractiveRobotSpline scene={ROBOT_SCENE_URL} className="h-full w-full" />
      </div>

      <div
        className="absolute inset-0 bg-gradient-to-r from-[var(--bg-base)] via-[var(--bg-base)]/80 to-transparent"
        style={{ pointerEvents: 'none' }}
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)] via-transparent to-[var(--bg-base)]/40"
        style={{ pointerEvents: 'none' }}
      />
    </motion.div>
  );
}

export const HeroRobotScene = dynamic(() => Promise.resolve(HeroRobotSceneInner), {
  ssr: false,
  loading: () => null,
});

export function InteractiveRobotSection() {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      <InteractiveRobotSpline scene={ROBOT_SCENE_URL} className="absolute inset-0 z-0" />

      <div className="pointer-events-none absolute inset-0 z-10 px-4 pt-20 md:px-8 md:pt-32 lg:pt-40">
        <div className="mx-auto w-full max-w-2xl text-center text-[var(--text-primary)] drop-shadow-lg">
          <h1 className="text-2xl font-bold md:text-3xl lg:text-4xl xl:text-5xl">
            Interactive 3D companion
          </h1>
        </div>
      </div>
    </div>
  );
}
