// src/components/derivation/DerivationAccordionEngine.tsx
'use client';

import React, { useState } from 'react';
import { DerivationBlock, ProofStyle } from '@/types/curriculum';
import { DerivationStepItem } from './DerivationStepItem';
import { LatexRenderer, FormattedMathText } from '@/components/math/LatexRenderer';
import { TextbookFigureFrame } from '@/components/textbook/TextbookFigureFrame';
import { useStudentStore } from '@/store/useStudentStore';
import { Bookmark, Check, Copy, ArrowRight, Eye, BookOpenCheck, Compass } from 'lucide-react';

interface DerivationAccordionEngineProps {
  derivation: DerivationBlock;
}

const PROOF_BADGE: Record<ProofStyle, { label: string; cls: string }> = {
  dual: {
    label: 'Geometric + General Proof (เรขาคณิต + แคลคูลัส)',
    cls: 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-900 dark:text-emerald-200 border-emerald-300 dark:border-emerald-700',
  },
  geometric: {
    label: 'Geometric / Graphical Proof (พิสูจน์เชิงเรขาคณิต)',
    cls: 'bg-sky-100 dark:bg-sky-950/70 text-sky-900 dark:text-sky-200 border-sky-300 dark:border-sky-700',
  },
  calculus: {
    label: 'General / Calculus Proof (พิสูจน์ทั่วไป)',
    cls: 'bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-700',
  },
};

export const DerivationAccordionEngine: React.FC<DerivationAccordionEngineProps> = ({ derivation }) => {
  const { bookmarkedDerivationIds, toggleDerivationBookmark } = useStudentStore();
  const [copied, setCopied] = useState(false);
  const [guidedMode, setGuidedMode] = useState(true);
  const [revealedCount, setRevealedCount] = useState(1);
  const [expandAllNotes, setExpandAllNotes] = useState(false);

  const isBookmarked = bookmarkedDerivationIds.includes(derivation.id);
  const totalSteps = derivation.steps.length;
  const effectiveVisibleCount = guidedMode ? Math.min(revealedCount, totalSteps) : totalSteps;
  const visibleSteps = derivation.steps.slice(0, effectiveVisibleCount);
  const isAllRevealed = effectiveVisibleCount >= totalSteps;
  const badge = derivation.proofStyle ? PROOF_BADGE[derivation.proofStyle] : null;

  const handleCopyLatex = async () => {
    try {
      await navigator.clipboard.writeText(derivation.finalResultLatex);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <div className="rounded-lg border border-[var(--hairline-border)] bg-[var(--surface-card)] p-5 md:p-7 my-6 shadow-xs relative">
      {/* Header Block: Theorem Format */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-5 pb-4 border-b border-[var(--hairline-border)]">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 bg-stone-100 dark:bg-stone-900 px-2 py-0.5 rounded border border-stone-200 dark:border-stone-800">
              Theorem / Derivation
            </span>
            {badge ? (
              <span className={`inline-flex items-center gap-1 font-mono text-[10px] font-bold px-2 py-0.5 rounded border ${badge.cls}`}>
                <Compass className="w-3 h-3" />
                {badge.label}
              </span>
            ) : (
              <span className="text-xs text-[var(--ink-tertiary)] font-serif italic">First-Principles Proof</span>
            )}
          </div>

          <h3 className="text-lg md:text-xl font-bold font-serif text-[var(--ink-primary)] tracking-tight">
            <FormattedMathText text={derivation.titleTh} />
          </h3>
          <p className="text-xs md:text-sm text-[var(--ink-secondary)] font-serif mt-1">
            <FormattedMathText text={derivation.objectiveTh} />
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => toggleDerivationBookmark(derivation.id)}
            className={`p-1.5 sm:px-2.5 sm:py-1 rounded border text-xs font-serif flex items-center gap-1.5 transition-all ${
              isBookmarked
                ? 'bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 border-amber-400 dark:border-amber-600 font-medium'
                : 'bg-stone-50 dark:bg-stone-900 text-stone-700 dark:text-stone-400 border-stone-300 dark:border-stone-800 hover:text-stone-950 dark:hover:text-stone-200'
            }`}
            title="บุ๊กมาร์กการพิสูจน์นี้"
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-600 text-amber-600' : ''}`} />
            <span className="hidden sm:inline">{isBookmarked ? 'บันทึกแล้ว' : 'บันทึกสูตร'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLatex}
            className="p-1.5 sm:px-2.5 sm:py-1 rounded border border-stone-300 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 text-stone-700 dark:text-stone-400 hover:text-stone-950 dark:hover:text-stone-200 transition-all text-xs font-serif flex items-center gap-1.5"
            title="คัดลอกโค้ด LaTeX"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{copied ? 'คัดลอกแล้ว' : 'Copy LaTeX'}</span>
          </button>
        </div>
      </div>

      {/* Starting Physical Assumptions (Academic Prerequisites) */}
      {derivation.startingAssumptions && derivation.startingAssumptions.length > 0 && (
        <div className="mb-5 p-4 rounded border border-[var(--hairline-border)] bg-[var(--surface-muted)]">
          <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-2.5">
            Physical Assumptions (สมมติฐานเริ่มต้นทางกายภาพ)
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs font-serif">
            {derivation.startingAssumptions.map((asm) => (
              <div
                key={asm.id}
                className="p-3 rounded bg-[var(--surface-card)] border border-[var(--hairline-border)] shadow-xs"
              >
                <div className="font-semibold text-[var(--ink-primary)] leading-snug">
                  <FormattedMathText text={asm.descriptionTh} />
                </div>
                <div className="text-[var(--ink-secondary)] text-[11px] mt-1 leading-snug">
                  ↳ <FormattedMathText text={asm.significanceTh} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Optional Main Proof Diagram / Geometric Construction */}
      {derivation.diagramId && (
        <div className="mb-5">
          <TextbookFigureFrame
            diagramId={derivation.diagramId}
            theme={derivation.diagramTheme}
            caption={
              derivation.diagramCaptionTh ? (
                <FormattedMathText text={derivation.diagramCaptionTh} />
              ) : undefined
            }
          />
        </div>
      )}

      {/* Formal Proof Step-by-Step Heading + Guided Mode & Expand Notes Controls */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs font-serif">
        <div className="italic text-stone-600 dark:text-stone-400 flex items-center gap-2">
          <span className="font-bold font-serif not-italic">Proof.</span>
          <span>การพิสูจน์ทีละขั้นตอน ({effectiveVisibleCount}/{totalSteps}):</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setExpandAllNotes((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded border text-[11px] font-serif transition-colors ${
              expandAllNotes
                ? 'bg-sky-100 dark:bg-sky-950/70 text-sky-900 dark:text-sky-200 border-sky-400 dark:border-sky-700 font-semibold'
                : 'bg-[var(--surface-muted)] text-[var(--ink-secondary)] border-[var(--hairline-border)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <BookOpenCheck className="w-3.5 h-3.5" />
            <span>{expandAllNotes ? 'ซ่อนคำอธิบายทั้งหมด' : 'เปิดคำอธิบายทุกขั้น'}</span>
          </button>

          <div className="inline-flex rounded border border-[var(--hairline-border)] overflow-hidden text-[11px] font-mono">
            <button
              type="button"
              onClick={() => {
                setGuidedMode(true);
                setRevealedCount(1);
              }}
              className={`px-2 py-1 transition-colors ${
                guidedMode
                  ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold'
                  : 'bg-[var(--surface-muted)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              ทีละขั้น (Guided)
            </button>
            <button
              type="button"
              onClick={() => {
                setGuidedMode(false);
                setRevealedCount(totalSteps);
              }}
              className={`px-2 py-1 border-l border-[var(--hairline-border)] transition-colors ${
                !guidedMode
                  ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold'
                  : 'bg-[var(--surface-muted)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              ทั้งหมด (All)
            </button>
          </div>
        </div>
      </div>

      {/* Step by Step Progression */}
      <div className="space-y-1 mb-6">
        {visibleSteps.map((step) => (
          <DerivationStepItem
            key={step.stepNumber}
            step={step}
            totalSteps={effectiveVisibleCount}
            expandAllNotes={expandAllNotes}
          />
        ))}
      </div>

      {/* Guided Step Reveal Controls */}
      {guidedMode && !isAllRevealed && (
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setRevealedCount((c) => Math.min(totalSteps, c + 1))}
            className="flex-1 sm:flex-none min-h-[44px] px-4 py-2 rounded border border-stone-800 dark:border-stone-200 bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 text-xs font-serif font-semibold hover:opacity-90 inline-flex items-center justify-center gap-1.5 shadow-2xs transition-all"
          >
            <span>เปิดขั้นตอนถัดไป (ขั้นที่ {effectiveVisibleCount + 1} / {totalSteps})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              setGuidedMode(false);
              setRevealedCount(totalSteps);
            }}
            className="min-h-[44px] px-3 py-2 rounded border border-[var(--hairline-border)] bg-[var(--surface-muted)] text-xs font-serif text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] inline-flex items-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>ดูทั้งหมด</span>
          </button>
        </div>
      )}

      {/* Final Q.E.D. / Result Card — Authentic Yellow Textbook Highlight */}
      {isAllRevealed && (
        <div className="p-4 md:p-5 rounded-md border bg-[var(--tb-formula-bg)] border-[var(--tb-formula-border)] text-center font-serif animate-in fade-in duration-150">
          <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-stone-700 dark:text-amber-200/80 mb-1">
            <span>Terminal Result (ผลลัพธ์สุดท้าย)</span>
            <span className="font-serif italic font-bold">Q.E.D. ■</span>
          </div>
          <div className="py-1">
            <LatexRenderer
              math={derivation.finalResultLatex}
              displayMode={true}
              className="!bg-transparent !border-0 !shadow-none !my-0.5"
            />
          </div>
          <div className="text-xs md:text-sm text-[var(--ink-primary)] mt-2 pt-2 border-t border-amber-700/15 dark:border-amber-200/15 font-serif text-left sm:text-center">
            <strong style={{ color: 'var(--tb-remark-accent)' }}>ข้อสังเกตเชิงลึก:</strong>{' '}
            <FormattedMathText text={derivation.takeawayTh} />
          </div>
        </div>
      )}
    </div>
  );
};
