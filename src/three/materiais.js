// Materiais "realistas" por tipo de tecido.
//
// As malhas do BodyParts3D não têm coordenadas de textura (UV), então o
// detalhe de superfície é procedural: um ruído 3D calculado no shader a partir
// da posição no mundo perturba a normal (relevo fino: porosidade do osso,
// textura da fáscia, mucosa) e varia levemente a cor (manchas naturais).
// Na qualidade "leve" usamos um material simples, sem esse custo.

import * as THREE from "three";

/** Tecidos especiais, por id da estrutura. */
const TENDOES = new Set([
  "tendao-do-calcaneo",
  "linha-alba",
  "trato-iliotibial",
  "retinaculo-dos-flexores",
  "ligamento-inguinal",
  "arco-tendineo-do-levantador-do-anus",
  "ligamento-plantar-longo",
  "membranas-interosseas",
]);
const CARTILAGENS = new Set([
  "cartilagens-costais",
  "discos-intervertebrais",
  "laringe",
  "traqueia",
  "cartilagens-nasais",
  "valvas-cardiacas",
]);
const DENTES = new Set(["dentes"]);

/** Parâmetros de cada tecido. rel = relevo [frequência, força]; man = manchas. */
const TECIDOS = {
  osso: {
    roughness: 0.66,
    clearcoat: 0.06,
    rel: [
      [480, 0.22],
      [120, 0.12],
    ],
    man: [30, 0.16],
  },
  cartilagem: {
    roughness: 0.32,
    clearcoat: 0.55,
    clearcoatRoughness: 0.3,
    rel: [[300, 0.04]],
    man: [40, 0.06],
  },
  dente: {
    roughness: 0.22,
    clearcoat: 0.8,
    clearcoatRoughness: 0.15,
    rel: [[500, 0.02]],
    man: [60, 0.04],
  },
  musculo: {
    roughness: 0.46,
    sheen: 0.3,
    sheenRoughness: 0.45,
    sheenColor: "#ff8f7e",
    clearcoat: 0.35,
    clearcoatRoughness: 0.38,
    // fibras: ruído esticado ao longo do eixo vertical (a maioria dos músculos
    // do tronco e dos membros corre nessa direção)
    fibras: [190, 0.42],
    rel: [[110, 0.06]],
    man: [20, 0.22],
  },
  tendao: {
    roughness: 0.3,
    clearcoat: 0.65,
    clearcoatRoughness: 0.25,
    sheen: 0.3,
    sheenColor: "#ffffff",
    rel: [[900, 0.05]],
    man: [50, 0.05],
  },
  orgao: {
    roughness: 0.38,
    clearcoat: 0.55,
    clearcoatRoughness: 0.28,
    rel: [
      [180, 0.1],
      [50, 0.06],
    ],
    man: [18, 0.24],
  },
  nervo: {
    roughness: 0.42,
    sheen: 0.4,
    sheenColor: "#fff1b8",
    clearcoat: 0.3,
    rel: [[500, 0.06]],
    man: [30, 0.1],
  },
  vaso: {
    roughness: 0.34,
    clearcoat: 0.6,
    clearcoatRoughness: 0.25,
    rel: [[400, 0.04]],
    man: [25, 0.1],
  },
  // pulmão: esponjoso, com lóbulos e manchas (o "marmorizado" do pulmão de adulto)
  pulmao: {
    roughness: 0.62,
    clearcoat: 0.25,
    clearcoatRoughness: 0.5,
    sheen: 0.5,
    sheenColor: "#ffd2cc",
    rel: [
      [650, 0.05],
      [150, 0.04],
    ],
    man: [26, 0.34],
  },
  // fígado e baço: liso, úmido e brilhante sob a cápsula
  parenquima: {
    roughness: 0.26,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
    rel: [
      [90, 0.018],
      [420, 0.014],
    ],
    man: [14, 0.16],
  },
  // tubo digestivo: serosa úmida, com ondulações suaves
  visceral: {
    roughness: 0.38,
    clearcoat: 0.7,
    clearcoatRoughness: 0.2,
    sheen: 0.25,
    sheenColor: "#ffc4b4",
    rel: [
      [160, 0.05],
      [40, 0.04],
    ],
    man: [22, 0.18],
  },
  // glândulas: superfície lobulada
  glandula: {
    roughness: 0.48,
    clearcoat: 0.4,
    clearcoatRoughness: 0.35,
    sheen: 0.2,
    sheenColor: "#fff0d8",
    rel: [
      [260, 0.09],
      [70, 0.05],
    ],
    man: [55, 0.22],
  },
  // mucosa da língua e das pregas vocais: molhada, com papilas
  mucosa: {
    roughness: 0.34,
    clearcoat: 0.8,
    clearcoatRoughness: 0.18,
    rel: [
      [700, 0.09],
      [180, 0.04],
    ],
    man: [40, 0.15],
  },
  // serosas e espaços (pleura, omento, seios): finas e brilhantes
  membrana: {
    roughness: 0.3,
    clearcoat: 0.6,
    clearcoatRoughness: 0.25,
    rel: [[300, 0.02]],
    man: [20, 0.1],
  },
  pele: {
    roughness: 0.55,
    sheen: 0.35,
    sheenColor: "#ffd9c4",
    rel: [
      [1400, 0.06],
      [200, 0.03],
    ],
    man: [12, 0.08],
  },
};

const TECIDO_DO_SISTEMA = {
  esqueletico: "osso",
  articular: "tendao",
  muscular: "musculo",
  nervoso: "nervo",
  cardiovascular: "vaso",
  respiratorio: "orgao",
  digestorio: "orgao",
  urinario: "orgao",
  genital: "orgao",
  "genital-feminino": "orgao",
  endocrino: "orgao",
  tegumentar: "pele",
};

const VISCERAL = new Set([
  "esofago",
  "estomago",
  "duodeno",
  "jejuno-e-ileo",
  "ceco",
  "apendice-vermiforme",
  "reto",
  "vesicula-biliar",
  "vias-biliares",
  "faringe",
  "ducto-toracico",
  "tenias-do-colo",
]);
const PARENQUIMA = new Set(["figado", "baco", "rim"]);
const MUCOSA = new Set(["lingua", "pregas-vocais"]);
const MEMBRANA = new Set(["pleura", "omento-maior", "seios-paranasais"]);

function tecidoDoOrgao(id) {
  if (id.startsWith("lobo-") && id.includes("direito")) return "pulmao";
  if (id.startsWith("lobo-") && id.includes("esquerdo")) return "pulmao";
  if (id === "bronquiolos") return "mucosa";
  if (/^ramos-das-(arterias|veias)-pulmonares$|^arterias-bronquicas$/.test(id))
    return "vaso";
  if (id.startsWith("dentes")) return "dente";
  if (/^(cartilagem|cartilagens)-|^epiglote$|^traqueia$|^bronquios$/.test(id))
    return "cartilagem";
  if (PARENQUIMA.has(id)) return "parenquima";
  if (VISCERAL.has(id) || id.startsWith("colo-")) return "visceral";
  if (MUCOSA.has(id)) return "mucosa";
  if (MEMBRANA.has(id)) return "membrana";
  if (/^(glandula|glandulas|linfonodos)-|^(pancreas|timo|hipofise|tonsilas)$/.test(id))
    return "glandula";
  return null;
}

export function tecidoDe(sistema, id) {
  if (sistema === "genital-feminino") {
    if (id === "glandula-mamaria" || id === "glandulas-vestibulares-maiores")
      return "glandula";
    if (/^ligamento-largo|^vestibulo|^himen|^labios-menores/.test(id)) return "membrana";
    if (/^ligamento|^ligamentos-/.test(id)) return "tendao";
    if (id === "vagina" || id === "papila-mamaria" || id === "areola-mamaria")
      return "mucosa";
  }
  if (sistema === "tegumentar" && id === "pele-feminina") return "pele";
  if (sistema === "digestorio" && id.startsWith("mucosa-")) return "mucosa";
  if (["respiratorio", "digestorio", "endocrino"].includes(sistema)) {
    const t = tecidoDoOrgao(id);
    if (t) return t;
  }
  if (sistema === "articular" && /^(disco|discos|menisco|labio)-/.test(id))
    return "cartilagem";
  if (TENDOES.has(id)) return "tendao";
  if (CARTILAGENS.has(id)) return "cartilagem";
  if (DENTES.has(id)) return "dente";
  if (id === "coracao") return "musculo";
  return TECIDO_DO_SISTEMA[sistema] || "orgao";
}

/** Cor padrão dos tendões e cartilagens (quando não há cor especial). */
export const COR_DO_TECIDO = {
  tendao: "#ece4d2",
  cartilagem: "#c9d6d8",
  dente: "#f3eee2",
};

/* ---------------- ruído no shader ---------------- */

const RUIDO_GLSL = /* glsl */ `
varying vec3 vPosMundo;
float hash3(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float ruido3(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x),
        mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x),
        mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z);
}
// gradiente do ruído por diferenças finitas
vec3 gradRuido(vec3 p) {
  float e = 0.35;
  float c = ruido3(p);
  return vec3(ruido3(p + vec3(e,0,0)) - c, ruido3(p + vec3(0,e,0)) - c, ruido3(p + vec3(0,0,e)) - c) / e;
}
`;

function glslFloat(n) {
  return Number(n).toFixed(4);
}

/** Acrescenta relevo e manchas procedurais ao material. */
function aplicarDetalhe(material, tecido, leve) {
  const t = TECIDOS[tecido];
  let relevo = t.rel
    .map(([f, s]) => `g += gradRuido(vPosMundo * ${glslFloat(f)}) * ${glslFloat(s)};`)
    .join("\n");
  if (t.fibras) {
    const [f, s] = t.fibras;
    // escala menor em Y: estrias longas e finas
    relevo += `\n{ vec3 q = vPosMundo * vec3(${glslFloat(f)}, ${glslFloat(f * 0.08)}, ${glslFloat(f)});
      vec3 gf = gradRuido(q) * vec3(1.0, 0.08, 1.0); g += gf * ${glslFloat(s)}; }`;
  }
  const [fm, sm] = t.man;
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vPosMundo;")
      .replace(
        "#include <worldpos_vertex>",
        "#include <worldpos_vertex>\nvPosMundo = (modelMatrix * vec4(transformed, 1.0)).xyz;",
      );
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\n" + RUIDO_GLSL)
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        {
          float m = ruido3(vPosMundo * ${glslFloat(fm)}) * 0.65 + ruido3(vPosMundo * ${glslFloat(fm * 3.1)}) * 0.35;
          diffuseColor.rgb *= 1.0 - ${glslFloat(sm)} * 0.5 + ${glslFloat(sm)} * m;
        }`,
      )
      .replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>
        {
          vec3 g = vec3(0.0);
          ${relevo}
          vec3 gv = (viewMatrix * vec4(g, 0.0)).xyz;
          normal = normalize(normal - (gv - dot(gv, normal) * normal));
        }`,
      );
  };
  // todas as malhas do mesmo tecido compartilham o programa compilado
  material.customProgramCacheKey = () => "tecido-" + tecido + (leve ? "-leve" : "");
}

/**
 * Material de uma estrutura.
 * realista: material físico com detalhe procedural; senão, padrão simples.
 */
export function criarMaterial({ cor, sistema, id, realista, leve = false }) {
  const tecido = tecidoDe(sistema, id);
  if (!realista) {
    return new THREE.MeshStandardMaterial({
      color: cor,
      roughness: sistema === "esqueletico" ? 0.75 : 0.55,
      metalness: 0,
    });
  }
  const t = TECIDOS[tecido];
  // em aparelhos modestos: material padrão (mais barato) com o mesmo relevo
  const material = leve
    ? new THREE.MeshStandardMaterial({ color: cor, metalness: 0, roughness: t.roughness })
    : new THREE.MeshPhysicalMaterial({
        color: cor,
        metalness: 0,
        roughness: t.roughness,
        clearcoat: t.clearcoat || 0,
        clearcoatRoughness: t.clearcoatRoughness ?? 0.4,
        sheen: t.sheen || 0,
        sheenRoughness: t.sheenRoughness ?? 0.5,
        sheenColor: new THREE.Color(t.sheenColor || "#ffffff"),
      });
  aplicarDetalhe(material, tecido, leve);
  return material;
}
