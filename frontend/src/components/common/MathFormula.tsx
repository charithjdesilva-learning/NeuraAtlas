import React, { useMemo } from 'react';
import katex from 'katex';

interface Props {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

/**
 * Renders crisp publication-grade mathematical typography via KaTeX
 * (real fractions, summations, square roots, superscripts, and subscripts).
 */
export const MathFormula: React.FC<Props> = ({ latex, displayMode = true, className = '' }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode,
        throwOnError: false,
        strict: 'ignore',
        trust: false,
      });
    } catch {
      return null;
    }
  }, [latex, displayMode]);

  if (!html) {
    return (
      <div className={`font-serif text-sm text-[#F3EFE8] ${className}`}>
        {latex}
      </div>
    );
  }

  return (
    <div
      className={`atlas-katex overflow-x-auto py-1 text-[#F4EFE6] ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
