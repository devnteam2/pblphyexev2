// src/components/derivation/DerivationStepItem.tsx
'use client';

import React, { useState } from 'react';
import { DerivationStep } from '@/types/curriculum';
import { LatexRenderer, FormattedMathText } from '@/components/math/LatexRenderer';
import { TextbookFigureFrame } from '@/components/textbook/TextbookFigureFrame';
import { ChevronDown, ChevronUp, AlertCircle, Info, Calculator } from 'lucide-react';

interface DerivationStepItemProps {
  step: DerivationStep;
  totalSteps: number;
  expandAllNotes?: boolean;
}

export const DerivationStepItem: React.FC<DerivationStepItemProps> = ({
  step,
  totalSteps,
  expandAllNotes = false,
}) => {
  const [intuitionOverride, setIntuitionOverride] = useState<{
    forExpandAll: boolean;
    open: boolean;
  } | null>(null);
  const [mathOpOverride, setMathOpOverride] = useState<{
    forExpandAll: boolean;
    open: boolean;
  } | null>(null);

  const showIntuition =
    intuitionOverride && intuitionOverride.forExpandAll === expandAllNotes
      ? intuitionOverride.open
      : expandAllNotes;
  const showMathOp =
    mathOpOverride && mathOpOverride.forExpandAll === expandAllNotes
      ? mathOpOverride.open
      : expandAllNotes;

  return (
    <div
      className={`relative pl-7 pb-6 border-l transition-all ${
        step.isCrucialLeap
          ? 'border-amber-600/60 dark:border-amber-500/60'
          : 'border-stone-300 dark:border-stone-800'
      } ${step.stepNumber === totalSteps ? 'border-transparent pb-0' : ''}`}
    >
      {/* Formal TeX Step Marker */}
      <div
        className={`absolute -left-[14px] top-0 w-7 h-7 rounded-full flex items-center justify-center font-mono text-xs font-bold border transition-colors ${
          step.isCrucialLeap
            ? 'bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-200 border-amber-600 dark:border-amber-500 shadow-xs'
            : 'bg-stone-100 dark:bg-stone-900 text-stone-700 dark:text-stone-300 border-stone-400 dark:border-stone-700'
        }`}
      >
        {step.stepNumber}
      </div>

      <div className="space-y-2">
        {/* Step Header with Formatted Math Text */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-serif font-bold text-[var(--ink-primary)] flex flex-wrap items-center gap-2">
            <FormattedMathText text={step.titleTh} />
            {step.isCrucialLeap && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700">
                <AlertCircle className="w-3 h-3" />
                จุดสังเกตสำคัญ (Crucial Leap)
              </span>
            )}
          </h4>
        </div>

        {/* Optional Step-Specific Visual Diagram */}
        {step.diagramId && (
          <TextbookFigureFrame
            diagramId={step.diagramId}
            compact={true}
            caption={step.diagramCaptionTh ? <FormattedMathText text={step.diagramCaptionTh} /> : undefined}
          />
        )}

        {/* Latex Display Block with High Contrast Paper Styling */}
        <div className="my-2.5">
          <LatexRenderer math={step.latexMath} displayMode={true} />
        </div>

        {/* Action Toggles */}
        <div className="flex flex-wrap gap-2 pt-1 font-serif text-xs">
          <button
            type="button"
            onClick={() =>
              setIntuitionOverride({ forExpandAll: expandAllNotes, open: !showIntuition })
            }
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border transition-all ${
              showIntuition
                ? 'bg-stone-200 dark:bg-stone-800 text-stone-900 dark:text-stone-100 border-stone-400 dark:border-stone-600 font-medium'
                : 'bg-stone-100/80 hover:bg-stone-200/80 text-stone-700 border-stone-300 dark:bg-stone-900 dark:hover:bg-stone-800 dark:text-stone-300 dark:border-stone-700'
            }`}
          >
            <Info className="w-3.5 h-3.5 text-stone-500" />
            <span>Physical Intuition (ทำไมต้องขั้นตอนนี้?)</span>
            {showIntuition ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>

          {step.mathOperationTh && (
            <button
              type="button"
              onClick={() =>
                setMathOpOverride({ forExpandAll: expandAllNotes, open: !showMathOp })
              }
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border transition-all ${
                showMathOp
                  ? 'bg-stone-200 dark:bg-stone-800 text-stone-900 dark:text-stone-100 border-stone-400 dark:border-stone-600 font-medium'
                  : 'bg-stone-100/80 hover:bg-stone-200/80 text-stone-700 border-stone-300 dark:bg-stone-900 dark:hover:bg-stone-800 dark:text-stone-300 dark:border-stone-700'
              }`}
            >
              <Calculator className="w-3.5 h-3.5 text-stone-500" />
              <span>Math / Geometry Technique (เครื่องมือที่ใช้)</span>
              {showMathOp ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
          )}
        </div>

        {/* Intuition Box */}
        {showIntuition && (
          <div className="p-3.5 rounded border border-stone-300 dark:border-stone-800 bg-[var(--surface-muted)] text-xs md:text-sm text-[var(--ink-primary)] font-serif leading-relaxed animate-in fade-in duration-150">
            <div className="flex items-start gap-2">
              <span className="font-bold text-[var(--ink-primary)] shrink-0 font-mono">↳ Note:</span>
              <div>
                <p className="font-semibold text-[var(--ink-primary)] mb-0.5">เหตุผลทางฟิสิกส์เบื้องหลังคณิตศาสตร์:</p>
                <FormattedMathText text={step.physicalIntuitionTh} />
              </div>
            </div>
          </div>
        )}

        {/* Math Op Box */}
        {showMathOp && step.mathOperationTh && (
          <div className="p-3.5 rounded border border-stone-300 dark:border-stone-800 bg-[var(--surface-muted)] text-xs md:text-sm text-[var(--ink-primary)] font-serif leading-relaxed animate-in fade-in duration-150">
            <div className="flex items-start gap-2">
              <span className="font-bold text-[var(--ink-primary)] shrink-0 font-mono">↳ Tool:</span>
              <div>
                <p className="font-semibold text-[var(--ink-primary)] mb-0.5">เครื่องมือทางคณิตศาสตร์/เรขาคณิตที่ใช้:</p>
                <FormattedMathText text={step.mathOperationTh} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
