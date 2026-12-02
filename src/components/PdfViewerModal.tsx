import { Download, ExternalLink, FileText, X } from 'lucide-react';
import React from 'react';
import { getUIStrings } from '../data/i18n';
import { LanguageMode } from '../types/book';

interface PdfViewerModalProps {
  isOpen: boolean;
  page: number;
  onClose: () => void;
  languageMode: LanguageMode;
}

const PDF_PATH = `${import.meta.env.BASE_URL}assets/aistudio/mmlbook_3f87b70c.pdf`;

export const PdfViewerModal: React.FC<PdfViewerModalProps> = ({
  isOpen,
  page,
  onClose,
  languageMode,
}) => {
  if (!isOpen) return null;

  const t = getUIStrings(languageMode);
  const isFa = languageMode === 'fa';
  const pdfSrc = `${PDF_PATH}#page=${page}`;

  return (
    <div
      dir={isFa ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t.openPdf}
    >
      <div
        className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3">
          <div className="flex items-center gap-2 min-w-0">
            <FileText className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
            <span className="font-display text-sm font-semibold text-[var(--ink-primary)] truncate">
              {t.pdfModalTitle} {page})
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={pdfSrc}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors whitespace-nowrap"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>{t.openTab}</span>
            </a>
            <a
              href={PDF_PATH}
              download="mathematics-for-machine-learning.pdf"
              className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-2.5 py-1.5 text-xs font-medium text-[var(--accent-contrast)] hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t.download}</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.closeHint}
              className="rounded p-1.5 text-[var(--ink-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-[var(--bg-surface)]">
          <iframe
            key={pdfSrc}
            src={pdfSrc}
            title={`Mathematics for Machine Learning PDF page ${page}`}
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
};
