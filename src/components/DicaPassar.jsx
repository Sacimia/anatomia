import { ESTRUTURA_POR_ID } from "../data/estruturas";
import { SISTEMA_POR_ID } from "../data/sistemas";
import { nomeDoLado } from "../lib/texto";

/**
 * Nome da estrutura sob o cursor (ou sob o dedo, ao tocar e segurar no celular).
 * Mostra a cor do sistema e não sai da tela perto das bordas.
 */
export default function DicaPassar({ dica }) {
  if (!dica) return null;
  const ficha = ESTRUTURA_POR_ID[dica.dados.id];
  if (!ficha) return null;
  const sis = SISTEMA_POR_ID[ficha.sistema];
  const largura = 260;
  const perto = dica.x > window.innerWidth - largura - 20;
  const estilo = dica.toque
    ? // acima do dedo, para o dedo não cobrir o nome
      { left: Math.min(Math.max(dica.x - largura / 2, 8), window.innerWidth - largura - 8), top: Math.max(dica.y - 78, 8) }
    : perto
      ? { right: window.innerWidth - dica.x + 14, top: dica.y + 14 }
      : { left: dica.x + 16, top: dica.y + 14 };
  return (
    <div className={"dica-passar" + (dica.toque ? " toque" : "")} style={estilo} role="status">
      <span className="dica-cor" style={{ background: sis?.cor }} />
      <span>
        <b>{ficha.nome}</b>
        {dica.dados.lado && <small> · {nomeDoLado(dica.dados.lado)}</small>}
        <small className="dica-sis">{sis?.nome}</small>
      </span>
    </div>
  );
}
