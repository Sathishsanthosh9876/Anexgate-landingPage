import React from 'react';
import Link from 'next/link';
import { GraduationCap, Cpu, Network, BookOpen, ArrowRight } from 'lucide-react';

export default function LearningLabIntroSection() {
  return (
    <section id="learning-lab-intro" className="reveal-section py-16 md:py-24 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="rounded-3xl cyber-card cmd-animated-border p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.15em] text-[#8B5CF6] font-semibold bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 px-3 py-1 rounded-full">
              <GraduationCap className="w-4 h-4" />
              <span>AnexGATE Learning Lab</span>
            </span>

            <h2 className="text-2xl sm:text-4xl font-bold text-white leading-tight">
              Understand the Network. <span className="text-gradient-tricolor">Master the Technology.</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Designed for engineering students, diploma learners, IT beginners, and working network administrators—our
              browser-based Learning Lab pairs structured networking curriculum with interactive hardware PCB visuals,
              practical labs, and topology simulation.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3.5 rounded-xl bg-[#070B14] border border-white/10">
                <strong className="text-xs font-bold text-white block">15-Device &amp; PCB Explorer</strong>
                <span className="text-[11px] text-slate-300">
                  Inspect CPU, RAM, PHY, SFP, heat sinks &amp; RJ45 subsystems interactively.
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#070B14] border border-white/10">
                <strong className="text-xs font-bold text-white block">Interactive Labs &amp; Simulator</strong>
                <span className="text-[11px] text-slate-300">
                  Build LANs, test subnetting/VLANs/NAT &amp; diagnose packet path failures.
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/learning-lab"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#0A9CFF] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-[#8B5CF6]/20"
              >
                <span>Explore the Learning Lab</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/draw-map"
                className="px-5 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs sm:text-sm font-semibold text-white inline-flex items-center gap-2 transition-colors"
              >
                <span>Open AnexDRAW Studio</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link
              href="/learning-lab#explorer"
              className="p-5 rounded-2xl bg-[#070B14] border border-white/10 hover:border-[#38BDF8] transition-all flex flex-col justify-between group"
            >
              <Cpu className="w-6 h-6 text-[#38BDF8] mb-6" />
              <div>
                <h3 className="text-sm font-bold text-white group-hover:text-[#38BDF8]">Hardware &amp; PCB Lab</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Interactive device teardown &amp; beginner component glossary.
                </p>
              </div>
            </Link>

            <Link
              href="/learning-lab#simulator"
              className="p-5 rounded-2xl bg-[#070B14] border border-white/10 hover:border-[#10B981] transition-all flex flex-col justify-between group"
            >
              <Network className="w-6 h-6 text-[#10B981] mb-6" />
              <div>
                <h3 className="text-sm font-bold text-white group-hover:text-[#10B981]">Topology Simulator</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Drag nodes, link ports, set subnets &amp; trace packets live.
                </p>
              </div>
            </Link>

            <Link
              href="/learning-lab#paths"
              className="p-5 rounded-2xl bg-[#070B14] border border-white/10 hover:border-[#E11D48] transition-all flex flex-col justify-between group"
            >
              <BookOpen className="w-6 h-6 text-[#E11D48] mb-6" />
              <div>
                <h3 className="text-sm font-bold text-white group-hover:text-[#E11D48]">6 Learning Paths</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Guided lessons, diagrams, drills &amp; knowledge quizzes.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
