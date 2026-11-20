import React from 'react';

interface ChemFormulaProps {
  text: string;
  className?: string;
}

/**
 * Renders chemical strings such as "4OH^- -> O2 + 2H2O + 4e^-" or "CuSO4(aq)"
 * with proper subscripts, superscripts, minus signs, and reaction arrows.
 */
export function ChemFormula({ text, className = '' }: ChemFormulaProps) {
  // Split on whitespace so standalone "+" and "->" act as operators without splitting ion charges like Pb^2+ or 2H^+
  const tokens = text.split(/(\s+)/);

  return (
    <span className={`font-mono tracking-tight ${className}`}>
      {tokens.map((token, idx) => {
        if (token === '->') {
          return (
            <span key={idx} className="mx-1 font-sans font-medium text-slate-500">
              →
            </span>
          );
        }
        if (token === '+') {
          return (
            <span key={idx} className="mx-0.5 text-slate-500">
              +
            </span>
          );
        }
        if (/^\s+$/.test(token) || token === '') {
          return <React.Fragment key={idx}>{token}</React.Fragment>;
        }
        return <React.Fragment key={idx}>{renderSingleSpecies(token)}</React.Fragment>;
      })}
    </span>
  );
}

function renderSingleSpecies(species: string): React.ReactNode {
  // Handle leading stoichiometric coefficient like "2" in "2H2O" or "4" in "4OH^-"
  const match = species.match(/^(\d+)?(.*)$/);
  const coeff = match?.[1] ?? '';
  const body = match?.[2] ?? species;

  // Split optional charge suffix marked with ^ (e.g. ^2+, ^-, ^3+, ^2-)
  const [formulaPart, chargePart] = body.split('^');

  // Within formulaPart, digits following letters or ')' are subscripts, EXCEPT inside state symbols like (aq), (l), (s), (g)
  const parts: React.ReactNode[] = [];
  if (coeff) {
    parts.push(<span key="coeff">{coeff}</span>);
  }

  let i = 0;
  let buffer = '';
  const flushBuffer = (key: string) => {
    if (buffer) {
      parts.push(<span key={key}>{buffer}</span>);
      buffer = '';
    }
  };

  while (i < formulaPart.length) {
    const ch = formulaPart[i];
    if (/\d/.test(ch) && i > 0 && /[A-Za-z)]/.test(formulaPart[i - 1])) {
      flushBuffer(`b-${i}`);
      let num = ch;
      while (i + 1 < formulaPart.length && /\d/.test(formulaPart[i + 1])) {
        i++;
        num += formulaPart[i];
      }
      parts.push(
        <sub key={`sub-${i}`} className="text-[0.74em] leading-none">
          {num}
        </sub>
      );
    } else {
      buffer += ch;
    }
    i++;
  }
  flushBuffer('end');

  if (chargePart) {
    const formattedCharge = chargePart.replace(/-/g, '−');
    parts.push(
      <sup key="sup" className="text-[0.72em] leading-none font-semibold">
        {formattedCharge}
      </sup>
    );
  }

  return <span className="inline-flex items-baseline whitespace-nowrap">{parts}</span>;
}
