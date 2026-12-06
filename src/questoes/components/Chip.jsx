/** Botão em formato de pílula, ligado/desligado. */
export default function Chip({ on, onClick, title, children }) {
  return (
    <button className={"chip" + (on ? " on" : "")} onClick={onClick} title={title}>
      {children}
    </button>
  );
}
