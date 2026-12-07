// Ilustração esquemática dos ossículos da audição (o modelo 3D não tem essas
// peças). Usada na ficha e, convertida em imagem, no livrinho em PDF.

const COR_DESTAQUE = "#c8553d";
const COR_OSSO = "#e9dcc6";
const TRACO = "#6b5446";

/** SVG em texto: `destaque` = "martelo" | "bigorna" | "estribo" | null (todos). */
export function svgOssiculos(destaque = null) {
  const cor = (id) => (!destaque || destaque === id ? COR_DESTAQUE : COR_OSSO);
  const rotulo = (id) => (!destaque || destaque === id ? "#3a2a22" : "#9a8a7c");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" width="480" height="300">
  <rect width="480" height="300" fill="#f7f1e6"/>
  <text x="240" y="28" text-anchor="middle" font-family="Georgia, serif" font-size="17" fill="#3a2a22">Ossículos da audição (esquema simplificado)</text>
  <!-- membrana timpânica -->
  <path d="M40 70 Q22 160 46 250" fill="none" stroke="#b9a58f" stroke-width="5" stroke-dasharray="2 6" stroke-linecap="round"/>
  <text x="30" y="275" font-family="Arial, sans-serif" font-size="11" fill="#9a8a7c">membrana timpânica</text>
  <!-- martelo: cabeça, colo, cabo preso à membrana -->
  <g stroke="${TRACO}" stroke-width="2.2" fill="${cor("martelo")}" stroke-linejoin="round">
    <ellipse cx="118" cy="92" rx="30" ry="26"/>
    <path d="M100 112 C96 140 80 170 62 218 C58 228 66 234 72 226 C94 186 112 150 122 116 Z"/>
    <path d="M112 128 L84 132 L88 140 L114 136 Z"/>
  </g>
  <!-- bigorna: corpo, ramo curto (para trás), ramo longo (para baixo) e processo lenticular -->
  <g stroke="${TRACO}" stroke-width="2.2" fill="${cor("bigorna")}" stroke-linejoin="round">
    <path d="M146 78 C170 66 202 72 214 92 C222 106 214 120 200 124 C192 150 188 176 190 200 C191 210 182 212 178 204 C172 178 170 150 168 126 C156 122 146 112 144 100 Z"/>
    <path d="M206 92 L252 82 L254 92 L212 108 Z"/>
    <circle cx="187" cy="210" r="7"/>
  </g>
  <!-- estribo: cabeça, ramos anterior e posterior e base na janela do vestíbulo -->
  <g stroke="${TRACO}" stroke-width="2.2" fill="${cor("estribo")}" stroke-linejoin="round">
    <ellipse cx="214" cy="214" rx="12" ry="9"/>
    <path d="M224 206 C262 178 318 182 340 200 L334 210 C314 196 266 194 230 218 Z"/>
    <path d="M226 222 C264 244 318 242 340 226 L334 216 C314 230 268 232 232 214 Z"/>
    <ellipse cx="344" cy="213" rx="9" ry="26"/>
  </g>
  <path d="M356 172 Q378 213 356 254" fill="none" stroke="#b9a58f" stroke-width="4" stroke-dasharray="2 6" stroke-linecap="round"/>
  <text x="362" y="275" font-family="Arial, sans-serif" font-size="11" fill="#9a8a7c">janela do vestíbulo</text>
  <g font-family="Arial, sans-serif" font-size="15" font-weight="bold">
    <text x="118" y="54" text-anchor="middle" fill="${rotulo("martelo")}">Martelo</text>
    <text x="200" y="54" text-anchor="middle" fill="${rotulo("bigorna")}">Bigorna</text>
    <text x="300" y="168" text-anchor="middle" fill="${rotulo("estribo")}">Estribo</text>
  </g>
</svg>`;
}

const IDS = { martelo: "martelo", bigorna: "bigorna", estribo: "estribo", "ossiculos-da-audicao": null };
export const temIlustracaoOssiculo = (id) => id in IDS;

/** Converte o esquema em JPEG (dataURL) para o PDF. */
export function imagemOssiculos(id, largura = 960) {
  return new Promise((ok) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = largura;
      c.height = Math.round((largura * 300) / 480);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      ok(c.toDataURL("image/jpeg", 0.9));
    };
    img.onerror = () => ok(null);
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgOssiculos(IDS[id]));
  });
}

export default function Ossiculos({ id }) {
  return (
    <figure className="ossiculos-figura" style={{ margin: "12px 0 0" }}>
      <div dangerouslySetInnerHTML={{ __html: svgOssiculos(IDS[id]) }} />
      <figcaption className="mut peq">
        Esquema: os ossículos não existem no modelo 3D, que mostra o osso temporal onde eles ficam.
      </figcaption>
    </figure>
  );
}
