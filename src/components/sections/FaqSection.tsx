"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { FAQ } from "@/data/faq";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ[0]?.id ?? null);
  const reduce = useReducedMotion();

  return (
    <section id="faq" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionTitle
          eyebrow="Вопросы"
          title="Часто задаваемые вопросы"
          description="Шесть наиболее распространённых вопросов о разработанном приложении: выбор стека, работа интеллектуальных модулей, приватность данных, адаптивность, доступность и инструментальная оценка."
        />

        <ul className="space-y-3">
          {FAQ.map((item, idx) => {
            const open = openId === item.id;
            return (
              <Reveal key={item.id} as="li" delay={idx * 0.04}>
                <div
                  className={cn(
                    "overflow-hidden rounded-2xl border bg-white transition-colors",
                    open ? "border-violet-300 shadow-sm" : "border-slate-200",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(open ? null : item.id)}
                    aria-expanded={open}
                    aria-controls={`faq-${item.id}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-medium text-slate-900 transition-colors hover:bg-violet-50/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/40"
                  >
                    <span className="break-words">{item.question}</span>
                    <motion.span
                      animate={{ rotate: open ? 180 : 0 }}
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { duration: 0.25, ease: "easeOut" }
                      }
                      className="text-violet-600"
                    >
                      <ChevronDown size={20} aria-hidden />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={`faq-${item.id}`}
                        key="content"
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={
                          reduce
                            ? { height: "auto", opacity: 1 }
                            : { height: "auto", opacity: 1 }
                        }
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={
                          reduce
                            ? { duration: 0 }
                            : { duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }
                        }
                        style={{ overflow: "hidden" }}
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed text-slate-700">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
