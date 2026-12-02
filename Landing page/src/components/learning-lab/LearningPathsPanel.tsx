'use client';

import React, { useEffect, useState } from 'react';
import { LAB_CATEGORIES, LEARNING_PATHS } from '@/data/learningLab';
import { BookOpen, CheckCircle2, Award, RotateCcw } from 'lucide-react';

const PROGRESS_KEY = 'anexgate_learning_lab_completed_v1';

export default function LearningPathsPanel() {
  const [selectedPathId, setSelectedPathId] = useState<string>(LEARNING_PATHS[0].id);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(PROGRESS_KEY);
      if (saved) setCompletedIds(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }
  }, []);

  const current = LEARNING_PATHS.find((p) => p.id === selectedPathId) || LEARNING_PATHS[0];

  const handleSelectAnswer = (idx: number) => {
    setSelectedAnswer(idx);
    if (idx === current.correctIndex && !completedIds.includes(current.id)) {
      const next = [...completedIds, current.id];
      setCompletedIds(next);
      try {
        window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
    }
  };

  const resetProgress = () => {
    setCompletedIds([]);
    setSelectedAnswer(null);
    try {
      window.localStorage.removeItem(PROGRESS_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <section id="paths" className="space-y-8 scroll-mt-24">
      {/* 12 Knowledge Categories Overview */}
      <div>
        <div className="mb-4">
          <span className="text-xs font-mono uppercase tracking-[0.15em] text-[#8B5CF6] font-semibold">
            12 Curriculum Categories
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Structured Networking &amp; Cybersecurity Syllabus
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {LAB_CATEGORIES.map((cat) => (
            <div key={cat.id} className="p-4 rounded-xl bg-[#090D16] border border-white/10">
              <span className="text-[10px] font-mono text-[#38BDF8]">
                {String(cat.id).padStart(2, '0')} / CATEGORY
              </span>
              <h3 className="text-sm font-bold text-white mt-1">{cat.title}</h3>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">{cat.focus}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 6 Structured Learning Paths + Interactive Quiz + Progress */}
      <div className="rounded-2xl cyber-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#10B981] font-semibold flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span>6 Guided Learning Paths &amp; Knowledge Checks</span>
            </span>
            <p className="text-xs text-slate-300 mt-1">
              Progress saved automatically in your browser (<code className="text-white">{completedIds.length} / {LEARNING_PATHS.length}</code> completed).
            </p>
          </div>
          {completedIds.length > 0 && (
            <button
              type="button"
              onClick={resetProgress}
              className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-xs text-slate-300 inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Progress</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Path Picker */}
          <div className="lg:col-span-4 space-y-2">
            {LEARNING_PATHS.map((lp) => {
              const active = lp.id === current.id;
              const done = completedIds.includes(lp.id);
              return (
                <button
                  key={lp.id}
                  type="button"
                  onClick={() => {
                    setSelectedPathId(lp.id);
                    setSelectedAnswer(null);
                  }}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between gap-2 ${
                    active
                      ? 'bg-[#0E182D] border-[#0A9CFF] text-white'
                      : 'bg-[#070B14] border-white/10 text-slate-300 hover:text-white'
                  }`}
                >
                  <div>
                    <div className="text-xs font-bold">{lp.pathTitle}</div>
                    <div className="text-[10px] font-mono text-slate-400 mt-0.5">{lp.level}</div>
                  </div>
                  {done && <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Active Module Lesson + Diagram + Quiz */}
          <div className="lg:col-span-8 p-5 sm:p-6 rounded-xl bg-[#070B14] border border-white/10 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase text-[#8B5CF6]">{current.category}</span>
              <span className="text-[11px] font-mono text-slate-300 bg-white/5 px-2.5 py-0.5 rounded">
                {current.level}
              </span>
            </div>

            <h3 className="text-xl font-bold text-white">{current.pathTitle}</h3>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{current.explanation}</p>

            <div className="p-4 rounded-xl bg-[#0B1324] border border-white/10 font-mono text-xs text-[#38BDF8] whitespace-pre-wrap">
              {current.diagramFlow}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                <strong className="text-white block mb-1">Practical Example</strong>
                <p className="text-slate-300 leading-relaxed">{current.practicalExample}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                <strong className="text-[#10B981] block mb-1">Recommended Exercise</strong>
                <p className="text-slate-300 leading-relaxed">{current.exerciseHint}</p>
              </div>
            </div>

            {/* Knowledge-Check Quiz */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#38BDF8] font-bold">
                <Award className="w-4 h-4" />
                <span>Knowledge Check Quiz</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-white">{current.quizQuestion}</p>

              <div className="space-y-2">
                {current.quizOptions.map((opt, idx) => {
                  const chosen = selectedAnswer === idx;
                  const isCorrect = idx === current.correctIndex;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelectAnswer(idx)}
                      className={`w-full text-left px-4 py-2.5 rounded-lg border text-xs transition-all ${
                        selectedAnswer !== null
                          ? isCorrect
                            ? 'bg-[#10B981]/20 border-[#10B981] text-white font-semibold'
                            : chosen
                            ? 'bg-[#E11D48]/20 border-[#E11D48] text-white'
                            : 'bg-white/[0.02] border-white/10 text-slate-400'
                          : 'bg-white/[0.04] hover:bg-white/[0.08] border-white/10 text-slate-200'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {selectedAnswer !== null && (
                <p className="text-xs text-[#10B981] leading-relaxed">{current.quizExplanation}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
