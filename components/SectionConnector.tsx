"use client";

import { motion } from "framer-motion";
import { ArrowRight, Bot, Boxes, Cable, Database, Layers3, MessageCircleMore, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type ConnectorProps = {
  from: string;
  to: string;
  note: string;
  icon?: "workflow" | "data" | "cases" | "message" | "stack";
};

const iconMap: Record<NonNullable<ConnectorProps["icon"]>, LucideIcon> = {
  workflow: Workflow,
  data: Database,
  cases: Boxes,
  message: MessageCircleMore,
  stack: Cable,
};

export function SectionConnector({ from, to, note, icon = "workflow" }: ConnectorProps) {
  const Icon = iconMap[icon] ?? Bot;

  return (
    <div className="relative overflow-hidden py-6 lg:py-8">
      <div className="container-page relative">
        <div className="absolute inset-x-0 top-1/2 -z-10 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mx-auto flex max-w-4xl items-center gap-3 rounded-full border border-white/[0.08] bg-[linear-gradient(145deg,rgba(7,13,24,.9),rgba(4,8,16,.96))] px-4 py-3 shadow-[0_20px_60px_rgba(0,0,0,.25)] backdrop-blur-xl sm:px-5"
        >
          <div className="flex items-center gap-2 rounded-full border border-cyan-300/16 bg-cyan-300/[0.08] px-3 py-2 font-mono text-[10px] uppercase tracking-[.16em] text-cyan-200">
            <Icon size={12} className="text-cyan-300" /> {from}
          </div>

          <div className="relative hidden h-px flex-1 overflow-hidden rounded-full bg-white/[0.08] sm:block">
            <motion.div
              className="absolute inset-y-0 left-0 w-24 rounded-full bg-gradient-to-r from-transparent via-cyan-300 to-transparent opacity-90"
              animate={{ x: ["-20%", "260%"] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
            />
          </div>

          <div className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[.16em] text-white/28 sm:flex">
            executando <ArrowRight size={12} className="text-white/24" />
          </div>

          <div className="relative hidden h-px flex-1 overflow-hidden rounded-full bg-white/[0.08] sm:block">
            <motion.div
              className="absolute inset-y-0 left-0 w-24 rounded-full bg-gradient-to-r from-transparent via-blue-300 to-transparent opacity-90"
              animate={{ x: ["-20%", "260%"] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "linear", delay: 0.35 }}
            />
          </div>

          <div className="flex items-center gap-2 rounded-full border border-blue-300/16 bg-blue-300/[0.08] px-3 py-2 font-mono text-[10px] uppercase tracking-[.16em] text-blue-100/90">
            <Layers3 size={12} className="text-blue-300" /> {to}
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ delay: 0.1, duration: 0.35 }}
          className="mt-3 text-center font-mono text-[10px] uppercase tracking-[.16em] text-white/28"
        >
          {note}
        </motion.p>
      </div>
    </div>
  );
}
