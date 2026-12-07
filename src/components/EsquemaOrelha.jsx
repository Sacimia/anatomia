// Esquema da orelha em corte (externa, média e interna). O modelo 3D não tem a
// orelha média nem a interna, então o site usa este desenho: na página Orelha,
// nas fichas das partes e, convertido em imagem, no livrinho em PDF.

export const PARTES_DA_ORELHA = {
  pavilhao: { nome: "Pavilhão auricular", ficha: "orelha-externa", grupo: "externa" },
  meato: { nome: "Meato acústico externo", ficha: "meato-acustico-externo", grupo: "externa" },
  membrana: { nome: "Membrana timpânica", ficha: "membrana-timpanica", grupo: "media" },
  cavidade: { nome: "Cavidade timpânica", ficha: "cavidade-timpanica", grupo: "media" },
  martelo: { nome: "Martelo", ficha: "martelo", grupo: "media" },
  bigorna: { nome: "Bigorna", ficha: "bigorna", grupo: "media" },
  estribo: { nome: "Estribo", ficha: "estribo", grupo: "media" },
  tuba: { nome: "Tuba auditiva", ficha: "tuba-auditiva", grupo: "media" },
  vestibulo: { nome: "Vestíbulo", ficha: "vestibulo-da-orelha", grupo: "interna" },
  canais: { nome: "Canais semicirculares", ficha: "canais-semicirculares", grupo: "interna" },
  coclea: { nome: "Cóclea", ficha: "coclea", grupo: "interna" },
  nervo: { nome: "Nervo vestibulococlear (VIII)", ficha: "nervo-vestibulococlear", grupo: "interna" },
};

const GRUPO = (g) => Object.keys(PARTES_DA_ORELHA).filter((k) => PARTES_DA_ORELHA[k].grupo === g);

/** Partes do esquema destacadas em cada ficha. */
export const ESQUEMA_DA_FICHA = {
  orelha: null, // tudo colorido
  "orelha-externa": GRUPO("externa"),
  "meato-acustico-externo": ["meato"],
  "orelha-media": GRUPO("media"),
  "membrana-timpanica": ["membrana"],
  "cavidade-timpanica": ["cavidade", "martelo", "bigorna", "estribo"],
  "tuba-auditiva": ["tuba"],
  "ossiculos-da-audicao": ["martelo", "bigorna", "estribo"],
  "musculo-estapedio": ["estribo", "cavidade"],
  "musculo-tensor-do-timpano": ["martelo", "tuba"],
  "orelha-interna": GRUPO("interna").filter((k) => k !== "nervo"),
  "labirinto-osseo": ["vestibulo", "canais", "coclea"],
  vestibulo: ["vestibulo"],
  "vestibulo-da-orelha": ["vestibulo"],
  "canais-semicirculares": ["canais"],
  coclea: ["coclea"],
  "nervo-vestibulococlear": ["nervo"],
};
export const temEsquemaDaOrelha = (id) => id in ESQUEMA_DA_FICHA;

const COR = {
  externa: "#d98f6f",
  media: "#c8553d",
  interna: "#5b8fb0",
  nervo: "#d9b23a",
};
const APAGADO = "#e6ddd0";

// espiral da cóclea (2,5 voltas), gerada como caminho
function espiral(cx, cy, r0, voltas) {
  const pts = [];
  const passos = 90;
  for (let i = 0; i <= passos; i++) {
    const t = i / passos;
    const a = t * voltas * Math.PI * 2;
    const r = r0 * (1 - t * 0.78);
    pts.push(`${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`);
  }
  return "M" + pts.join(" L");
}

/**
 * SVG em texto. `destaque`: lista de partes coloridas (null = todas).
 * `ativa`: parte sob o mouse (contorno mais forte). `som`: mostra a onda sonora.
 */
export function svgOrelha(destaque = null, { ativa = null, rotulos = true, som = false } = {}) {
  const on = (k) => !destaque || destaque.includes(k);
  const cor = (k) => {
    if (!on(k)) return APAGADO;
    if (k === "nervo") return COR.nervo;
    return COR[PARTES_DA_ORELHA[k].grupo];
  };
  const tr = (k) => (ativa === k ? ' stroke="#2b1d16" stroke-width="3.5"' : ' stroke="#6b5446" stroke-width="2"');
  const g = (k, conteudo) =>
    `<g data-parte="${k}" style="cursor:pointer"${on(k) ? "" : ' opacity="0.75"'}>${conteudo}</g>`;
  const rot = (k, x, y, ax, ay, ancora = "start") =>
    rotulos
      ? `<g pointer-events="none"><path d="M${ax} ${ay} L${x} ${y + (y > ay ? -12 : 4)}" stroke="#8a7a6c" stroke-width="1"/><text x="${x}" y="${y}" text-anchor="${ancora}" font-family="Arial, sans-serif" font-size="14" font-weight="${on(k) ? 700 : 400}" fill="${on(k) ? "#2b1d16" : "#9a8a7c"}">${PARTES_DA_ORELHA[k].nome}</text></g>`
      : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 520" width="820" height="520" font-family="Arial, sans-serif">
  <rect width="820" height="520" fill="#f7f1e6"/>
  <!-- osso temporal (fundo) -->
  <path d="M250 40 L800 40 L800 500 L250 500 Q300 420 280 300 Q262 200 250 40 Z" fill="#ece3d3" stroke="#d8ccba" stroke-width="2"/>
  <text x="780" y="66" text-anchor="end" font-size="13" fill="#9a8a7c" font-style="italic">osso temporal</text>
  <!-- divisões -->
  <g font-size="13" fill="#9a8a7c" font-weight="bold" letter-spacing="1">
    <text x="150" y="505" text-anchor="middle">ORELHA EXTERNA</text>
    <text x="390" y="505" text-anchor="middle">MÉDIA</text>
    <text x="600" y="505" text-anchor="middle">INTERNA</text>
  </g>
  <path d="M330 470 L330 490 M452 470 L452 490" stroke="#cdbfac" stroke-width="2"/>
  ${g(
    "pavilhao",
    `<path d="M150 70 C70 60 30 150 40 230 C48 300 70 360 110 400 C130 420 150 440 150 470 C150 490 120 500 108 480 C95 455 70 430 60 405 M150 70 C210 80 230 140 215 190 C205 225 180 232 170 250"
      fill="none"${tr("pavilhao")} stroke-linecap="round"/>
     <path d="M150 70 C70 60 30 150 40 230 C48 300 70 360 110 400 C130 420 150 440 150 470 C150 490 120 500 108 480 C95 455 70 430 60 405 L58 380 C80 300 100 260 150 255 L170 250 C180 232 205 225 215 190 C230 140 210 80 150 70 Z"
      fill="${cor("pavilhao")}"${tr("pavilhao")}/>
     <path d="M140 110 C95 115 80 170 88 225 C95 270 110 300 130 320" fill="none" stroke="#a8644a" stroke-width="2.5" stroke-linecap="round"/>`,
  )}
  ${g(
    "meato",
    `<path d="M160 205 C210 200 260 205 330 192 L334 268 C262 258 214 262 160 262 Z" fill="${cor("meato")}"${tr("meato")}/>`,
  )}
  ${g(
    "cavidade",
    `<path d="M338 150 C360 132 432 132 448 152 L452 330 C432 352 362 352 340 330 Z" fill="${on("cavidade") ? "#f3d9cf" : APAGADO}"${tr("cavidade")}/>`,
  )}
  ${g(
    "tuba",
    `<path d="M395 340 C420 380 470 420 540 470 L560 452 C496 404 446 368 425 334 Z" fill="${cor("tuba")}"${tr("tuba")}/>
     <text x="560" y="488" font-size="11" fill="#9a8a7c">→ nasofaringe</text>`,
  )}
  ${g(
    "membrana",
    `<ellipse cx="336" cy="230" rx="7" ry="44" transform="rotate(-12 336 230)" fill="${cor("membrana")}"${tr("membrana")}/>`,
  )}
  ${g(
    "martelo",
    `<circle cx="362" cy="178" r="13" fill="${cor("martelo")}"${tr("martelo")}/>
     <path d="M356 188 L340 242 L348 244 L366 190 Z" fill="${cor("martelo")}"${tr("martelo")}/>`,
  )}
  ${g(
    "bigorna",
    `<path d="M374 170 C392 160 412 168 412 186 C412 198 404 202 398 204 L396 250 L388 250 L384 204 C376 202 370 196 372 184 Z" fill="${cor("bigorna")}"${tr("bigorna")}/>`,
  )}
  ${g(
    "estribo",
    `<path d="M394 252 C410 236 432 232 446 236 L446 276 C432 280 410 276 394 260 Z" fill="${cor("estribo")}"${tr("estribo")}/>
     <path d="M402 254 C414 246 428 246 438 248 L438 266 C428 268 414 268 402 260 Z" fill="#f3d9cf" stroke="none"/>`,
  )}
  ${g(
    "canais",
    `<g fill="none" stroke="${cor("canais")}" stroke-width="11" stroke-linecap="round">
       <path d="M490 220 C470 160 500 110 540 112 C580 114 590 170 560 210"/>
       <path d="M500 232 C520 190 580 180 610 200 C640 222 620 262 580 258"/>
       <path d="M486 236 C450 220 440 180 466 170"/>
     </g>
     <g fill="none" stroke="#6b5446" stroke-width="1.2" opacity="0.6">
       <path d="M490 220 C470 160 500 110 540 112 C580 114 590 170 560 210"/>
       <path d="M500 232 C520 190 580 180 610 200 C640 222 620 262 580 258"/>
     </g>`,
  )}
  ${g(
    "vestibulo",
    `<ellipse cx="500" cy="248" rx="38" ry="26" fill="${cor("vestibulo")}"${tr("vestibulo")}/>`,
  )}
  ${g(
    "coclea",
    `<path d="${espiral(560, 330, 52, 2.5)}" fill="none" stroke="${cor("coclea")}" stroke-width="14" stroke-linecap="round"/>
     <path d="${espiral(560, 330, 52, 2.5)}" fill="none" stroke="#6b5446" stroke-width="1.2" opacity="0.55"/>
     <path d="M500 268 C520 290 520 300 512 320" fill="none" stroke="${cor("coclea")}" stroke-width="14" stroke-linecap="round"/>`,
  )}
  ${g(
    "nervo",
    `<path d="M530 250 C600 250 650 262 790 262 L790 282 C650 282 610 300 590 318 L578 306 C600 284 610 272 530 270 Z" fill="${cor("nervo")}"${tr("nervo")}/>`,
  )}
  ${
    som
      ? `<g fill="none" stroke="#5b8fb0" stroke-width="3" stroke-linecap="round" opacity="0.8">
      <path d="M8 200 Q18 232 8 264"/><path d="M22 190 Q36 232 22 274"/><path d="M38 182 Q54 232 38 282"/></g>`
      : ""
  }
  ${rot("pavilhao", 30, 40, 100, 90)}
  ${rot("meato", 175, 300, 230, 258)}
  ${rot("membrana", 268, 120, 330, 190, "middle")}
  ${rot("martelo", 345, 100, 362, 165)}
  ${rot("bigorna", 420, 112, 398, 165)}
  ${rot("estribo", 436, 322, 430, 270)}
  ${rot("cavidade", 290, 392, 360, 336)}
  ${rot("tuba", 578, 432, 532, 446)}
  ${rot("canais", 610, 112, 575, 125)}
  ${rot("vestibulo", 650, 228, 536, 246)}
  ${rot("coclea", 640, 380, 600, 350)}
  ${rot("nervo", 700, 312, 700, 284, "middle")}
</svg>`;
}

/** Converte o esquema (com as partes da ficha em destaque) em JPEG para o PDF. */
export function imagemDoEsquemaDaOrelha(id, largura = 1100) {
  return new Promise((ok) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = largura;
      c.height = Math.round((largura * 520) / 820);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      ok(c.toDataURL("image/jpeg", 0.9));
    };
    img.onerror = () => ok(null);
    img.src =
      "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgOrelha(ESQUEMA_DA_FICHA[id] ?? null));
  });
}

/** Esquema na ficha: partes da ficha em destaque; clicar numa parte abre a ficha dela. */
export default function EsquemaOrelha({ id, aoEscolher }) {
  return (
    <figure className="esquema-orelha" style={{ margin: "12px 0 0" }}>
      <div
        dangerouslySetInnerHTML={{ __html: svgOrelha(ESQUEMA_DA_FICHA[id] ?? null) }}
        onClick={(e) => {
          const parte = e.target.closest?.("[data-parte]")?.dataset.parte;
          if (parte) aoEscolher?.(PARTES_DA_ORELHA[parte].ficha);
        }}
      />
      <figcaption className="mut peq">
        Esquema da orelha em corte. A orelha média e a interna ficam dentro do osso temporal e
        não existem no modelo 3D. Clique numa parte para abrir a ficha.
      </figcaption>
    </figure>
  );
}
