// src/components/textbook/TextbookFigureFrame.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { TextbookFigureTheme } from '@/types/curriculum';
import { TEXTBOOK_DIAGRAMS } from './TextbookFigureRegistry';
import { Maximize2, X } from 'lucide-react';

interface TextbookFigureFrameProps {
  diagramId: string;
  caption?: React.ReactNode;
  theme?: TextbookFigureTheme;
  compact?: boolean;
}

const THEME_STYLE: Record<TextbookFigureTheme, { bg: string; border: string; badge: string }> = {
  peach: {
    bg: 'bg-[var(--tb-peach-bg)]',
    border: 'border-[var(--tb-peach-border)]',
    badge: 'text-amber-900 dark:text-amber-200',
  },
  sky: {
    bg: 'bg-[var(--tb-sky-bg)]',
    border: 'border-[var(--tb-sky-border)]',
    badge: 'text-sky-900 dark:text-sky-200',
  },
  mint: {
    bg: 'bg-[var(--tb-mint-bg)]',
    border: 'border-[var(--tb-mint-border)]',
    badge: 'text-emerald-900 dark:text-emerald-200',
  },
  lavender: {
    bg: 'bg-[var(--tb-lavender-bg)]',
    border: 'border-[var(--tb-lavender-border)]',
    badge: 'text-purple-900 dark:text-purple-200',
  },
};

export const TextbookFigureFrame: React.FC<TextbookFigureFrameProps> = ({
  diagramId,
  caption,
  theme,
  compact = false,
}) => {
  const [isZoomed, setIsZoomed] = useState(false);
  const entry = TEXTBOOK_DIAGRAMS[diagramId];

  useEffect(() => {
    if (!isZoomed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsZoomed(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isZoomed]);

  if (!entry) {
    return null;
  }

  const DiagramComponent = entry.Component;
  const activeTheme = theme || entry.defaultTheme;
  const palette = THEME_STYLE[activeTheme] || THEME_STYLE.peach;
  // Special dual-colored diagram (Biot-Savart tribute to POSN E&M screenshot) renders its own two tinted frames cleanly
  const isSelfFramed = diagramId === 'em-current-element-biot-savart';

  return (
    <>
      <figure
        className={`my-4 rounded-lg border overflow-hidden shadow-2xs transition-colors ${
          isSelfFramed
            ? 'bg-[var(--surface-muted)] border-[var(--hairline-border)]'
            : `${palette.bg} ${palette.border}`
        } ${compact ? 'p-2.5 sm:p-3' : 'p-3 sm:p-4'}`}
      >
        <div className="relative group">
          <button
            type="button"
            onClick={() => setIsZoomed(true)}
            className="w-full block text-left focus:outline-none cursor-zoom-in"
            title="แตะเพื่อขยายภาพเต็มจอ (Tap to zoom)"
          >
            <DiagramComponent />
          </button>

          <button
            type="button"
            onClick={() => setIsZoomed(true)}
            className="absolute top-1.5 right-1.5 inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-mono font-semibold bg-[var(--surface-card)]/90 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] border border-[var(--hairline-border)] shadow-2xs transition-opacity opacity-85 sm:opacity-75 group-hover:opacity-100"
            aria-label="ขยายภาพประกอบ"
          >
            <Maximize2 className="w-3 h-3" />
            <span>ขยายภาพ</span>
          </button>
        </div>

        <figcaption
          className={`mt-2.5 pt-2 border-t border-black/10 dark:border-white/10 text-center text-xs sm:text-[13px] font-serif leading-relaxed ${
            isSelfFramed ? 'text-[var(--ink-primary)]' : palette.badge
          }`}
        >
          {caption || entry.defaultCaptionTh}
        </figcaption>
      </figure>

      {/* Fullscreen Tap-to-Zoom Lightbox for Mobile & Desktop */}
      {isZoomed && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-150"
          onClick={() => setIsZoomed(false)}
          role="dialog"
          aria-modal="true"
          aria-label="ขยายภาพประกอบตำรา"
        >
          <div
            className={`relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-xl border shadow-2xl p-4 sm:p-6 ${
              isSelfFramed
                ? 'bg-[var(--surface-card)] border-[var(--hairline-border)]'
                : `${palette.bg} ${palette.border}`
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--ink-secondary)]">
                POSN Illustrated Figure • Tap outside or Esc to close
              </span>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg border border-[var(--hairline-border)] bg-[var(--surface-card)] text-[var(--ink-primary)] hover:opacity-80"
                aria-label="ปิดหน้าต่างขยายภาพ"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="w-full overflow-x-auto">
              <div className="min-w-[320px]">
                <DiagramComponent />
              </div>
            </div>

            <div
              className={`mt-3 pt-2.5 border-t border-black/10 dark:border-white/10 text-center text-xs sm:text-sm font-serif font-medium leading-relaxed ${
                isSelfFramed ? 'text-[var(--ink-primary)]' : palette.badge
              }`}
            >
              {caption || entry.defaultCaptionTh}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
