"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, FolderGit2 } from "lucide-react";
import { useRef } from "react";

import { Button } from "@/components/ui/Button";
import { SkillBadge } from "@/components/ui/SkillBadge";
import { PROFILE } from "@/data/profile";

export function HeroSection() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const blob1Y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const blob2Y = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.4]);

  const blobMotion = reduce
    ? {}
    : {
        animate: {
          x: [0, 30, -20, 0],
          y: [0, -25, 15, 0],
          scale: [1, 1.05, 0.97, 1],
        },
        transition: {
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut" as const,
        },
      };

  const blobMotion2 = reduce
    ? {}
    : {
        animate: {
          x: [0, -25, 15, 0],
          y: [0, 20, -10, 0],
          scale: [1, 0.95, 1.05, 1],
        },
        transition: {
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut" as const,
        },
      };

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
  };
  const itemVariants = reduce
    ? {
        hidden: { opacity: 1, y: 0 },
        visible: { opacity: 1, y: 0 },
      }
    : {
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] as const },
        },
      };

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative isolate overflow-hidden bg-gradient-to-br from-violet-50 via-white to-sky-50"
    >
      <motion.div
        aria-hidden
        style={reduce ? undefined : { y: blob1Y }}
        className="pointer-events-none absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-violet-300/40 blur-3xl"
        {...blobMotion}
      />
      <motion.div
        aria-hidden
        style={reduce ? undefined : { y: blob2Y }}
        className="pointer-events-none absolute -right-24 top-20 -z-10 h-[28rem] w-[28rem] rounded-full bg-sky-300/40 blur-3xl"
        {...blobMotion2}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_120%,rgba(124,58,237,0.08),transparent_60%)]"
      />

      <motion.div
        className="mx-auto max-w-6xl xl:max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.p
          variants={itemVariants}
          className="mb-3 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-violet-600"
        >
          <span className="relative inline-flex h-2 w-2 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-600" />
          </span>
          Карьерный хаб разработчика
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
        >
          {PROFILE.name}
          <span className="block text-2xl font-normal text-slate-600 sm:text-3xl">
            {PROFILE.role}
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mt-6 max-w-2xl text-lg text-slate-600 sm:text-xl"
        >
          {PROFILE.positioning}
        </motion.p>

        <motion.div variants={itemVariants} className="mt-6 flex flex-wrap gap-2">
          {PROFILE.primaryStack.map((tech) => (
            <SkillBadge key={tech} highlighted>
              {tech}
            </SkillBadge>
          ))}
        </motion.div>

        <motion.div variants={itemVariants} className="mt-8 flex flex-wrap gap-3">
          <Button href="#projects">
            <FolderGit2 size={16} aria-hidden /> Перейти к проектам
          </Button>
          <Button href="#contact" variant="secondary">
            Связаться <ArrowDown size={16} aria-hidden />
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
