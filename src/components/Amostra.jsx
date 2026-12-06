import { SISTEMA_POR_ID } from "../data/sistemas";

/** Quadradinho com a cor do sistema. */
export default function Amostra({ sistema }) {
  return (
    <span className="amostra" style={{ background: SISTEMA_POR_ID[sistema]?.cor }} />
  );
}
