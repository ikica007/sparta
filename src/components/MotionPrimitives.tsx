import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import type { OrgInfo } from '../data/spartaData';
import { SpartaImage } from './SpartaImage';

const EASE_CLEAN = [0.22, 1, 0.36, 1] as const;

interface LoadingScreenProps {
  orgInfo: OrgInfo;
  onComplete: () => void;
}

export function LoadingScreen({ orgInfo, onComplete }: LoadingScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const holdMs = prefersReducedMotion ? 200 : 1450;
    const t1 = window.setTimeout(() => {
      setExiting(true);
    }, holdMs);
    const t2 = window.setTimeout(() => {
      onComplete();
    }, holdMs + (prefersReducedMotion ? 100 : 550));

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onComplete, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="sparta-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.5, ease: EASE_CLEAN },
          }}
          className="fixed inset-0 z-50 bg-white text-[#0B0B0C] flex flex-col items-center justify-center px-6"
          role="status"
          aria-label="Učitavanje sajta SPARTA Crna Gora"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: EASE_CLEAN }}
            className="flex flex-col items-center text-center"
          >
            {/* Untouched Official SPARTA Helmet Emblem seamlessly on white */}
            <div className="w-40 h-40 sm:w-52 sm:h-52">
              <SpartaImage
                src={orgInfo.logoUrl}
                alt="SPARTA Crna Gora — grb i kaciga"
                className="w-full h-full object-contain"
              />
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: EASE_CLEAN }}
              className="font-display text-2xl sm:text-4xl uppercase tracking-tight text-[#0B0B0C] mt-6"
            >
              Humanitarna organizacija
              <span className="block mt-1">SPARTA Crna Gora</span>
            </motion.h1>

            {/* Minimalist hairline loader */}
            <div className="w-44 h-[2px] bg-zinc-200 mt-8 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.3, ease: EASE_CLEAN }}
                className="h-full w-full bg-[#0B0B0C] origin-left"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#0B0B0C] origin-left z-50 pointer-events-none"
      style={{ scaleX }}
    />
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay, ease: EASE_CLEAN }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}

export function ParallaxFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <div ref={ref} className={`overflow-hidden relative ${className}`}>
      <motion.div style={{ y }} className="w-full h-[112%] -mt-[6%]">
        <SpartaImage
          src={src}
          alt={alt}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      </motion.div>
    </div>
  );
}
