/** Botões de escolha única. opcoes = [[valor, rótulo], ...] */
export default function Segmented({ opcoes, valor, onChange }) {
  return (
    <div className="chips" role="radiogroup">
      {opcoes.map(([v, rotulo]) => (
        <button
          key={v}
          role="radio"
          aria-checked={valor === v}
          className={"chip" + (valor === v ? " on" : "")}
          onClick={() => onChange(v)}
        >
          {rotulo}
        </button>
      ))}
    </div>
  );
}
