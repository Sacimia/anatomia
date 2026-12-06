/** Botões segmentados (escolha única). opcoes = [[valor, rótulo], ...] */
export default function Segmented({ opcoes, valor, onChange }) {
  return (
    <div className="seg">
      {opcoes.map(([v, rotulo]) => (
        <button
          key={String(v)}
          className={valor === v ? "on" : ""}
          onClick={() => onChange(v)}
        >
          {rotulo}
        </button>
      ))}
    </div>
  );
}
