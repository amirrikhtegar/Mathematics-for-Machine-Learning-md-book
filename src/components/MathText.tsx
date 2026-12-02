import katex from 'katex';
import React from 'react';

interface InlineKatexProps {
  latex: string;
}

export const InlineKatex: React.FC<InlineKatexProps> = ({ latex }) => {
  const html = React.useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: false,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return latex;
    }
  }, [latex]);

  return (
    <span
      dir="ltr"
      className="inline-math bidi-isolate align-baseline"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

interface DisplayMathProps {
  latex: string;
  label?: string;
}

export const DisplayMath: React.FC<DisplayMathProps> = ({ latex, label }) => {
  const html = React.useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: true,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return latex;
    }
  }, [latex]);

  return (
    <div
      dir="ltr"
      className="my-4 flex items-center justify-between gap-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 overflow-x-auto bidi-isolate"
    >
      <div
        className="flex-1 min-w-0 text-center"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {label && (
        <span className="shrink-0 font-mono text-xs tabular-nums text-[var(--ink-muted)]">
          {label}
        </span>
      )}
    </div>
  );
};

interface MathTextProps {
  text: string;
  onNavigateLink?: (chapterId: string, sectionId?: string) => void;
  highlightQuery?: string;
  isRtl?: boolean;
}

function renderPlainWithParentheticalIsolation(
  plain: string,
  keyPrefix: string,
  highlightQuery?: string,
  isRtl?: boolean
): React.ReactNode {
  const applyHighlight = (chunk: string, subKey: string): React.ReactNode => {
    if (highlightQuery && highlightQuery.trim().length > 1) {
      const escaped = highlightQuery
        .trim()
        .split(/\s+/)
        .filter((w) => w.length > 1)
        .map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
      if (escaped.length > 0) {
        const hlRegex = new RegExp(`(${escaped.join('|')})`, 'gi');
        const subParts = chunk.split(hlRegex);
        return (
          <React.Fragment key={subKey}>
            {subParts.map((sp, sIdx) =>
              sIdx % 2 === 1 ? (
                <mark
                  key={`${subKey}-hl-${sIdx}`}
                  className="rounded-sm bg-[var(--highlight-bg)] px-0.5 text-[var(--highlight-ink)]"
                >
                  {sp}
                </mark>
              ) : (
                sp
              )
            )}
          </React.Fragment>
        );
      }
    }
    return chunk;
  };

  if (!isRtl) {
    return applyHighlight(plain, keyPrefix);
  }

  // Isolate parenthetical English terms like (Vector Space) or (SVD) inside Persian RTL prose
  const latinParenRegex = /(\([A-Za-z0-9][^)]*\))/g;
  const parts = plain.split(latinParenRegex);
  return parts.map((p, idx) => {
    if (idx % 2 === 1) {
      return (
        <span
          key={`${keyPrefix}-en-${idx}`}
          dir="ltr"
          className="bidi-isolate inline font-medium text-[var(--ink-primary)]/90"
        >
          {applyHighlight(p, `${keyPrefix}-hl-${idx}`)}
        </span>
      );
    }
    return (
      <React.Fragment key={`${keyPrefix}-fa-${idx}`}>
        {applyHighlight(p, `${keyPrefix}-hl-${idx}`)}
      </React.Fragment>
    );
  });
}

function renderFormattedPlain(
  segment: string,
  keyPrefix: string,
  onNavigateLink?: (chapterId: string, sectionId?: string) => void,
  highlightQuery?: string,
  isRtl?: boolean
): React.ReactNode[] {
  const tokenRegex = /(\[[^\]]+\]\(#[^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  const parts = segment.split(tokenRegex);

  return parts.map((part, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (!part) return null;

    if (part.startsWith('[') && part.includes('](#')) {
      const match = part.match(/^\[([^\]]+)\]\(#([^)]+)\)$/);
      if (match) {
        const [, label, target] = match;
        const [chapterId, sectionId] = target.split('/');
        return (
          <button
            key={key}
            type="button"
            onClick={() => onNavigateLink?.(chapterId, sectionId)}
            className="text-[var(--accent-primary)] underline decoration-[var(--accent-primary)]/40 underline-offset-2 hover:decoration-[var(--accent-primary)] font-medium cursor-pointer"
          >
            {label}
          </button>
        );
      }
    }

    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={key} className="font-semibold text-[var(--ink-primary)]">
          {renderPlainWithParentheticalIsolation(
            part.slice(2, -2),
            `${key}-b`,
            highlightQuery,
            isRtl
          )}
        </strong>
      );
    }

    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={key} className="italic">
          {renderPlainWithParentheticalIsolation(
            part.slice(1, -1),
            `${key}-i`,
            highlightQuery,
            isRtl
          )}
        </em>
      );
    }

    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={key}
          dir="ltr"
          className="bidi-isolate rounded bg-[var(--bg-code)] px-1.5 py-0.5 font-mono text-[0.88em] text-[var(--ink-primary)]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    return (
      <React.Fragment key={key}>
        {renderPlainWithParentheticalIsolation(part, key, highlightQuery, isRtl)}
      </React.Fragment>
    );
  });
}

export const MathText: React.FC<MathTextProps> = ({
  text,
  onNavigateLink,
  highlightQuery,
  isRtl = false,
}) => {
  const segments = text.split(/(\$[^$]+\$)/g);

  return (
    <>
      {segments.map((seg, idx) => {
        if (!seg) return null;
        if (seg.startsWith('$') && seg.endsWith('$') && seg.length > 2) {
          return <InlineKatex key={`k-${idx}`} latex={seg.slice(1, -1)} />;
        }
        return (
          <React.Fragment key={`t-${idx}`}>
            {renderFormattedPlain(
              seg,
              `p-${idx}`,
              onNavigateLink,
              highlightQuery,
              isRtl
            )}
          </React.Fragment>
        );
      })}
    </>
  );
};
