import { useId } from "react";
import { tshirtSizes } from "@/lib/size-chart";

const lastChip = { background: "#3c3c3c", color: "#fdf9f0" };
const sizeChips = [
  { background: "#dcc184", color: "#33302a" },
  { background: "#cca547", color: "#2a2620" },
  { background: "#a48444", color: "#fdf9f0" },
  { background: "#6f6242", color: "#fdf9f0" },
  { background: "#4c4a44", color: "#fdf9f0" },
  lastChip,
];

export function SizeChart({ className = "" }: { className?: string }) {
  const titleId = useId();
  return (
    <section className={`size-chart${className ? ` ${className}` : ""}`} aria-labelledby={titleId}>
      <div className="size-chart-intro">
        <div className="eyebrow"><span className="eyebrow-line" />Guia de medidas</div>
        <h3 id={titleId}>Camiseta unissex · manga curta</h3>
        <p>Medidas da peça pronta, em centímetros. Confira altura, largura e manga do seu tamanho antes de fechar o pedido.</p>
      </div>
      <div className="size-chart-body">
        <svg className="size-chart-diagram" viewBox="0 0 280 240" role="img" aria-label="Esquema de uma camiseta com as linhas de medida: altura, largura e manga">
          <path className="size-chart-shirt" d="M92 28 C96 42 144 42 148 28 L170 36 L202 70 L180 92 L164 74 L164 196 L76 196 L76 74 L60 92 L38 70 L70 36 Z" />
          <g className="size-chart-line">
            <line x1="24" y1="28" x2="24" y2="196" />
            <line x1="18" y1="28" x2="30" y2="28" />
            <line x1="18" y1="196" x2="30" y2="196" />
            <line x1="76" y1="212" x2="164" y2="212" />
            <line x1="76" y1="206" x2="76" y2="218" />
            <line x1="164" y1="206" x2="164" y2="218" />
            <line x1="183" y1="30" x2="204" y2="75" />
            <line x1="177" y1="33" x2="189" y2="27" />
            <line x1="198" y1="78" x2="210" y2="72" />
          </g>
          <g className="size-chart-label">
            <text transform="rotate(-90 15 112)" x="15" y="112" textAnchor="middle">Altura</text>
            <text x="120" y="232" textAnchor="middle">Largura</text>
            <text x="212" y="30">Manga</text>
          </g>
        </svg>
        <table className="size-chart-table">
          <caption className="sr-only">Tabela de medidas da camiseta unissex manga curta, em centímetros</caption>
          <thead>
            <tr>
              <th scope="col">Tamanho</th>
              <th scope="col">Altura</th>
              <th scope="col">Largura</th>
              <th scope="col">Manga</th>
            </tr>
          </thead>
          <tbody>
            {tshirtSizes.map((row, index) => {
              const chip = sizeChips[index] ?? lastChip;
              return (
                <tr key={row.size}>
                  <th scope="row">
                    <span className="size-chip" style={{ background: chip.background, color: chip.color }}>{row.size}</span>
                  </th>
                  <td>{row.height} cm</td>
                  <td>{row.width} cm</td>
                  <td>{row.sleeve} cm</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="size-chart-note">As medidas da peça pronta podem variar em até 5%.</p>
    </section>
  );
}
