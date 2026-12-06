/** Cartão com um número em destaque e uma legenda. */
export default function Kpi({ valor, legenda }) {
  return (
    <div className="card kpi">
      <div className="v">{valor}</div>
      <div className="l">{legenda}</div>
    </div>
  );
}
