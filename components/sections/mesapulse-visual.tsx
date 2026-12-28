import type * as React from "react";

/*
 * MesaPulse, na mesma linguagem das outras cenas: o QR da mesa aparece, a linha leva às estrelas,
 * o comentário se escreve e outra linha leva o caso ao painel. Dados fictícios; o desenho não é um QR real.
 */
const STAR = "M0 -12L3.5 -4L12 -3.3L5.5 2.4L7.5 11L0 6.4L-7.5 11L-5.5 2.4L-12 -3.3L-3.5 -4Z";
const CELLS = 15;
const corner = (x: number, y: number) => (x < 6 && y < 6) || (x > 8 && y < 6) || (x < 6 && y > 8);
const MODULES = Array.from({ length: CELLS * CELLS }, (_, i) => [i % CELLS, Math.floor(i / CELLS)]).filter(
  ([x, y]) => !corner(x, y) && (x * 7 + y * 13 + x * y * 3) % 5 < 2,
);
/* O código se monta em quatro levas, de cima para baixo. */
const WAVES = [0, 1, 2, 3].map((wave) =>
  MODULES.filter((_, i) => Math.floor((i * 4) / MODULES.length) === wave)
    .map(([x, y]) => `M${x} ${y}h1v1h-1z`)
    .join(""),
);

const at = (s: number) => ({ "--s": s }) as React.CSSProperties;

export function MesaPulseVisual({ labels }: { labels: string[] }) {
  const [table, comment, status, sample] = labels;

  return (
    <svg viewBox="0 0 400 300" className="viz viz-mesa" role="presentation">
      <rect className="viz-mesa__panel" x="0.5" y="0.5" width="399" height="299" />

      {/* Plaquinha: o código da mesa. */}
      <g transform="translate(32 36) scale(6.4)">
        {[
          [0, 0],
          [10, 0],
          [0, 10],
        ].map(([x, y]) => (
          <path key={`${x}-${y}`} className="viz-mesa__ink" fillRule="evenodd" d={`M${x} ${y}h5v5h-5zM${x + 1} ${y + 1}v3h3v-3zM${x + 1.7} ${y + 1.7}h1.6v1.6h-1.6z`} />
        ))}
        {WAVES.map((d, i) => (
          <path key={i} className="viz-mesa__ink viz-mesa__fade" style={at(-0.06 + i * 0.07)} d={d} />
        ))}
      </g>
      <text className="viz-mesa__label" x="80" y="156" textAnchor="middle">{table}</text>

      {/* Da mesa para a avaliação. */}
      <path className="viz-mesa__route" style={at(0.2)} pathLength={1} d="M138 62 C 172 34, 200 40, 220 60" />
      <circle className="viz-mesa__end viz-mesa__fade" style={at(0.32)} cx="220" cy="60" r="4" />

      {/* Duas estrelas de cinco. */}
      {Array.from({ length: 5 }, (_, i) => (
        <g key={i} transform={`translate(${232 + i * 32} 88)`}>
          <path className="viz-mesa__star" d={STAR} />
          {i < 2 && <path className="viz-mesa__gem viz-mesa__fade" style={at(0.32 + i * 0.09)} d={STAR} />}
        </g>
      ))}
      <text className="viz-mesa__label viz-mesa__type" style={at(0.48)} x="220" y="126">{comment}</text>

      {/* Da avaliação para o painel. */}
      <path className="viz-mesa__route" style={at(0.6)} pathLength={1} d="M360 134 C 372 168, 330 178, 294 190" />

      {/* Painel: as linhas de sempre e a que acabou de chegar. */}
      <g className="viz-mesa__new" style={at(0.72)}>
        <rect className="viz-mesa__flag" x="24" y="192" width="352" height="44" />
        <path className="viz-mesa__gem" d="M62 200V228H34A28 28 0 0 1 62 200Z" />
        <text className="viz-mesa__label" x="76" y="219">{status}</text>
      </g>
      {[250, 268].map((y, i) => (
        <g key={y} className="viz-mesa__rows">
          <rect x="34" y={y} width="8" height="8" />
          <rect x="76" y={y} width={i ? 150 : 210} height="8" rx="4" />
        </g>
      ))}
      <text className="viz-mesa__sample" x="376" y="290" textAnchor="end">{sample}</text>
    </svg>
  );
}
