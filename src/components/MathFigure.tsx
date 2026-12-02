import React from 'react';
import { FigureId } from '../types/book';

interface MathFigureProps {
  figureId: FigureId;
  number: string;
  caption: string;
}

export const MathFigure: React.FC<MathFigureProps> = ({
  figureId,
  number,
  caption,
}) => {
  return (
    <figure className="my-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6">
      <div className="flex justify-center overflow-x-auto">
        {figureId === 'vectors-subspace' && (
          <svg
            viewBox="0 0 380 210"
            className="w-full max-w-md h-auto text-[var(--ink-primary)]"
            role="img"
            aria-label="Linearly independent vectors spanning R2"
          >
            <defs>
              <marker id="arr-primary" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="var(--accent-primary)" />
              </marker>
              <marker id="arr-muted" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="var(--ink-secondary)" />
              </marker>
            </defs>
            <line x1="30" y1="175" x2="350" y2="175" stroke="var(--border-strong)" strokeWidth="1" />
            <line x1="65" y1="20" x2="65" y2="195" stroke="var(--border-strong)" strokeWidth="1" />
            <polygon points="65,175 195,140 265,65 135,100" fill="var(--accent-soft)" stroke="var(--accent-primary)" strokeWidth="1" strokeDasharray="4 3" />
            <line x1="65" y1="175" x2="195" y2="140" stroke="var(--accent-primary)" strokeWidth="2.2" markerEnd="url(#arr-primary)" />
            <line x1="65" y1="175" x2="135" y2="100" stroke="var(--ink-secondary)" strokeWidth="2.2" markerEnd="url(#arr-muted)" />
            <line x1="65" y1="175" x2="265" y2="65" stroke="var(--accent-primary)" strokeWidth="1.7" strokeDasharray="5 3" markerEnd="url(#arr-primary)" />
            <text x="198" y="154" fill="var(--accent-primary)" fontSize="13" fontWeight="600">b₁</text>
            <text x="112" y="96" fill="var(--ink-secondary)" fontSize="13" fontWeight="600">b₂</text>
            <text x="272" y="66" fill="var(--accent-primary)" fontSize="13" fontWeight="600">λ₁b₁ + λ₂b₂</text>
            <text x="52" y="190" fill="var(--ink-muted)" fontSize="12">0</text>
          </svg>
        )}

        {figureId === 'orthogonal-projection' && (
          <svg
            viewBox="0 0 380 210"
            className="w-full max-w-md h-auto"
            role="img"
            aria-label="Orthogonal projection onto subspace U"
          >
            <defs>
              <marker id="arr-proj" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="var(--accent-primary)" />
              </marker>
              <marker id="arr-ink" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="var(--ink-primary)" />
              </marker>
            </defs>
            <line x1="40" y1="165" x2="340" y2="135" stroke="var(--border-strong)" strokeWidth="2" />
            <text x="325" y="127" fill="var(--ink-muted)" fontSize="13" fontStyle="italic">U</text>
            <line x1="80" y1="161" x2="225" y2="48" stroke="var(--ink-primary)" strokeWidth="2.2" markerEnd="url(#arr-ink)" />
            <line x1="80" y1="161" x2="235" y2="145.5" stroke="var(--accent-primary)" strokeWidth="2.4" markerEnd="url(#arr-proj)" />
            <line x1="235" y1="145.5" x2="225" y2="48" stroke="var(--ink-muted)" strokeWidth="1.6" strokeDasharray="4 3" />
            <path d="M 223 146.7 L 221.8 134.7 L 233.8 133.5" fill="none" stroke="var(--ink-muted)" strokeWidth="1.3" />
            <text x="140" y="92" fill="var(--ink-primary)" fontSize="13" fontWeight="600">x</text>
            <text x="175" y="171" fill="var(--accent-primary)" fontSize="13" fontWeight="600">πᵤ(x)</text>
            <text x="241" y="98" fill="var(--ink-muted)" fontSize="12">x − πᵤ(x) ⊥ U</text>
            <circle cx="80" cy="161" r="3" fill="var(--ink-primary)" />
          </svg>
        )}

        {figureId === 'svd-geometry' && (
          <svg
            viewBox="0 0 420 180"
            className="w-full max-w-lg h-auto"
            role="img"
            aria-label="SVD rotation and singular value scaling"
          >
            <circle cx="75" cy="95" r="46" fill="var(--accent-soft)" stroke="var(--ink-secondary)" strokeWidth="1.8" />
            <line x1="75" y1="95" x2="112" y2="68" stroke="var(--accent-primary)" strokeWidth="2" />
            <line x1="75" y1="95" x2="48" y2="58" stroke="var(--ink-primary)" strokeWidth="2" />
            <text x="58" y="162" fill="var(--ink-muted)" fontSize="12">Unit Circle (v₁, v₂)</text>
            <path d="M 140 95 L 188 95" stroke="var(--ink-muted)" strokeWidth="1.6" strokeDasharray="3 3" />
            <text x="148" y="84" fill="var(--accent-primary)" fontSize="12" fontWeight="600">UΣVᵀ</text>
            <g transform="translate(300, 95) rotate(-22)">
              <ellipse cx="0" cy="0" rx="74" ry="34" fill="var(--accent-soft)" stroke="var(--accent-primary)" strokeWidth="2" />
              <line x1="0" y1="0" x2="74" y2="0" stroke="var(--accent-primary)" strokeWidth="2" />
              <line x1="0" y1="0" x2="0" y2="-34" stroke="var(--ink-primary)" strokeWidth="2" />
              <text x="24" y="-7" fill="var(--accent-primary)" fontSize="12" fontWeight="600">σ₁u₁</text>
              <text x="6" y="-18" fill="var(--ink-primary)" fontSize="12" fontWeight="600">σ₂u₂</text>
            </g>
            <text x="255" y="162" fill="var(--ink-muted)" fontSize="12">Transformed Ellipse</text>
          </svg>
        )}

        {figureId === 'gradient-contours' && (
          <svg
            viewBox="0 0 380 200"
            className="w-full max-w-md h-auto"
            role="img"
            aria-label="Gradient descent path on contour level sets"
          >
            <g transform="translate(215, 100) rotate(-18)">
              <ellipse cx="0" cy="0" rx="130" ry="68" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
              <ellipse cx="0" cy="0" rx="92" ry="48" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
              <ellipse cx="0" cy="0" rx="56" ry="29" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
              <ellipse cx="0" cy="0" rx="24" ry="13" fill="var(--accent-soft)" stroke="var(--accent-primary)" strokeWidth="1.4" />
            </g>
            <polyline
              points="76,142 122,126 158,118 186,108 205,103 215,100"
              fill="none"
              stroke="var(--accent-primary)"
              strokeWidth="2.2"
            />
            <circle cx="76" cy="142" r="4" fill="var(--ink-primary)" />
            <circle cx="122" cy="126" r="3" fill="var(--accent-primary)" />
            <circle cx="158" cy="118" r="3" fill="var(--accent-primary)" />
            <circle cx="186" cy="108" r="3" fill="var(--accent-primary)" />
            <circle cx="215" cy="100" r="4.5" fill="var(--accent-primary)" />
            <text x="62" y="160" fill="var(--ink-primary)" fontSize="12" fontWeight="600">x₀</text>
            <text x="223" y="96" fill="var(--accent-primary)" fontSize="12" fontWeight="600">x*</text>
          </svg>
        )}

        {figureId === 'gaussian-contours' && (
          <svg
            viewBox="0 0 380 200"
            className="w-full max-w-md h-auto"
            role="img"
            aria-label="2D Multivariate Gaussian density contours"
          >
            <line x1="40" y1="175" x2="345" y2="175" stroke="var(--border-strong)" strokeWidth="1" />
            <line x1="55" y1="20" x2="55" y2="185" stroke="var(--border-strong)" strokeWidth="1" />
            <g transform="translate(200, 98) rotate(-28)">
              <ellipse cx="0" cy="0" rx="115" ry="52" fill="var(--accent-soft)" fillOpacity="0.45" stroke="var(--border-strong)" strokeWidth="1.2" />
              <ellipse cx="0" cy="0" rx="76" ry="34" fill="var(--accent-soft)" fillOpacity="0.6" stroke="var(--accent-primary)" strokeWidth="1.4" />
              <ellipse cx="0" cy="0" rx="38" ry="17" fill="var(--accent-soft)" stroke="var(--accent-primary)" strokeWidth="1.8" />
              <line x1="-115" y1="0" x2="115" y2="0" stroke="var(--ink-muted)" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="0" y1="-52" x2="0" y2="52" stroke="var(--ink-muted)" strokeWidth="1" strokeDasharray="3 3" />
            </g>
            <circle cx="200" cy="98" r="4" fill="var(--accent-primary)" />
            <text x="208" y="92" fill="var(--ink-primary)" fontSize="13" fontWeight="600">μ</text>
            <text x="335" y="168" fill="var(--ink-muted)" fontSize="12">x₁</text>
            <text x="64" y="30" fill="var(--ink-muted)" fontSize="12">x₂</text>
          </svg>
        )}

        {figureId === 'convex-epigraph' && (
          <svg
            viewBox="0 0 380 200"
            className="w-full max-w-md h-auto"
            role="img"
            aria-label="Convex function secant chord and tangent line"
          >
            <line x1="40" y1="170" x2="340" y2="170" stroke="var(--border-strong)" strokeWidth="1" />
            <path d="M 70 42 Q 190 220 315 36" fill="none" stroke="var(--ink-primary)" strokeWidth="2.4" />
            <line x1="95" y1="73" x2="290" y2="62" stroke="var(--accent-primary)" strokeWidth="1.8" strokeDasharray="5 3" />
            <line x1="120" y1="150" x2="265" y2="118" stroke="var(--ink-muted)" strokeWidth="1.4" />
            <circle cx="95" cy="73" r="4" fill="var(--accent-primary)" />
            <circle cx="290" cy="62" r="4" fill="var(--accent-primary)" />
            <circle cx="192" cy="133" r="3.5" fill="var(--ink-primary)" />
            <text x="80" y="65" fill="var(--ink-primary)" fontSize="12">f(x)</text>
            <text x="295" y="57" fill="var(--ink-primary)" fontSize="12">f(y)</text>
            <text x="160" y="56" fill="var(--accent-primary)" fontSize="11" fontWeight="600">Chord ≥ f(θx+(1−θ)y)</text>
            <text x="148" y="159" fill="var(--ink-muted)" fontSize="11">First-order tangent</text>
          </svg>
        )}

        {figureId === 'linear-regression-proj' && (
          <svg
            viewBox="0 0 380 200"
            className="w-full max-w-md h-auto"
            role="img"
            aria-label="Linear regression as orthogonal projection onto span(Phi)"
          >
            <polygon points="45,165 265,165 335,115 115,115" fill="var(--accent-soft)" stroke="var(--border-strong)" strokeWidth="1.4" />
            <line x1="110" y1="150" x2="225" y2="42" stroke="var(--ink-primary)" strokeWidth="2.2" />
            <line x1="110" y1="150" x2="232" y2="138" stroke="var(--accent-primary)" strokeWidth="2.4" />
            <line x1="232" y1="138" x2="225" y2="42" stroke="var(--ink-muted)" strokeWidth="1.6" strokeDasharray="4 3" />
            <text x="155" y="88" fill="var(--ink-primary)" fontSize="13" fontWeight="600">y</text>
            <text x="155" y="159" fill="var(--accent-primary)" fontSize="12" fontWeight="600">Φθ_ML</text>
            <text x="240" y="92" fill="var(--ink-muted)" fontSize="12">e = y − Φθ_ML</text>
            <text x="268" y="128" fill="var(--ink-muted)" fontSize="11">span(Φ)</text>
          </svg>
        )}

        {figureId === 'pca-projection' && (
          <svg
            viewBox="0 0 380 200"
            className="w-full max-w-md h-auto"
            role="img"
            aria-label="Principal Component Analysis 1D subspace projection"
          >
            <line x1="50" y1="155" x2="330" y2="55" stroke="var(--accent-primary)" strokeWidth="2.2" />
            {[
              [95, 118, 102, 136],
              [130, 146, 122, 129],
              [165, 92, 173, 111],
              [210, 124, 200, 101],
              [245, 62, 253, 82],
              [285, 88, 278, 73],
            ].map(([cx, cy, px, py], idx) => (
              <g key={idx}>
                <line x1={cx} y1={cy} x2={px} y2={py} stroke="var(--ink-muted)" strokeWidth="1.2" strokeDasharray="3 2" />
                <circle cx={cx} cy={cy} r="4" fill="var(--ink-primary)" />
                <circle cx={px} cy={py} r="3.2" fill="var(--accent-primary)" />
              </g>
            ))}
            <text x="292" y="48" fill="var(--accent-primary)" fontSize="12" fontWeight="600">Principal axis b₁</text>
          </svg>
        )}

        {figureId === 'svm-margin' && (
          <svg
            viewBox="0 0 380 200"
            className="w-full max-w-md h-auto"
            role="img"
            aria-label="Support Vector Machine maximum margin hyperplane"
          >
            <line x1="115" y1="185" x2="265" y2="15" stroke="var(--accent-primary)" strokeWidth="2.4" />
            <line x1="75" y1="185" x2="225" y2="15" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="5 4" />
            <line x1="155" y1="185" x2="305" y2="15" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="5 4" />
            {/* Negative class */}
            <circle cx="72" cy="70" r="5" fill="var(--ink-secondary)" />
            <circle cx="95" cy="110" r="5" fill="var(--ink-secondary)" />
            <circle cx="141" cy="110" r="5.5" fill="var(--ink-primary)" stroke="var(--accent-primary)" strokeWidth="2" />
            {/* Positive class */}
            <rect x="260" y="95" width="9" height="9" fill="var(--accent-primary)" />
            <rect x="290" y="135" width="9" height="9" fill="var(--accent-primary)" />
            <rect x="220" y="102" width="10" height="10" fill="var(--accent-primary)" stroke="var(--ink-primary)" strokeWidth="2" />
            <text x="255" y="34" fill="var(--accent-primary)" fontSize="12" fontWeight="600">wᵀx + b = 0</text>
            <text x="155" y="176" fill="var(--ink-muted)" fontSize="11">Margin = 2 / ‖w‖</text>
          </svg>
        )}
      </div>
      <figcaption className="mt-3 text-center text-xs text-[var(--ink-muted)]">
        <span className="font-semibold text-[var(--ink-secondary)]">Figure {number}</span>
        <span aria-hidden="true" className="mx-1.5">·</span>
        <span className="italic">{caption}</span>
      </figcaption>
    </figure>
  );
};
