// Tampas de corte: preenchem a face cortada de cada peça, como numa peça
// anatômica serrada ou numa fatia de tomografia.
//
// Técnica do stencil (como no exemplo webgl_clipping_stencil do three.js): para
// cada peça cortada e cada plano, as faces de trás somam 1 e as da frente
// subtraem 1 no stencil; onde sobra valor diferente de zero o plano está
// "dentro" da peça, e ali se desenha um quadrado no plano com a cor do tecido.
// Cavidades modeladas como superfícies internas (câmaras do coração, luz do
// estômago, canal medular) zeram o contador e ficam vazadas.
//
// A ordem de desenho vai da peça maior para a menor: assim a tampa de uma
// estrutura que está dentro de outra (substância branca dentro do lobo, núcleo
// dentro da substância branca) é desenhada por cima.

import * as THREE from "three";

const GEO_TAMPA = new THREE.PlaneGeometry(1, 1);
const SEM_RAIO = () => {};
const Q = new THREE.Quaternion();
const Z = new THREE.Vector3(0, 0, 1);
const P = new THREE.Vector3();
const S = new THREE.Vector3(4, 4, 1);
const CAIXA = new THREE.Box3();

let contador = 0;

/* ---------------- texturas da face de corte (geradas uma vez) ---------------- */
const texturas = {};

function ruido(ctx, n, alfa, cor) {
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = `rgba(${cor},${Math.random() * alfa})`;
    const r = Math.random() * 2 + 0.5;
    ctx.fillRect(Math.random() * 256, Math.random() * 256, r, r);
  }
}

function textura(tipo) {
  if (texturas[tipo]) return texturas[tipo];
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, 256, 256);
  if (tipo === "osso") {
    // trabéculas do osso esponjoso: malha de buracos irregulares
    ctx.fillStyle = "rgba(150,110,80,0.26)";
    for (let i = 0; i < 260; i++) {
      ctx.beginPath();
      ctx.ellipse(
        Math.random() * 256,
        Math.random() * 256,
        3 + Math.random() * 6,
        2 + Math.random() * 4,
        Math.random() * Math.PI,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
    ruido(ctx, 900, 0.25, "120,80,50");
  } else if (tipo === "musculo") {
    // fascículos: traços finos e paralelos
    for (let i = 0; i < 420; i++) {
      const y = Math.random() * 256;
      ctx.strokeStyle = `rgba(90,10,10,${0.08 + Math.random() * 0.18})`;
      ctx.lineWidth = 0.6 + Math.random() * 1.4;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(85, y + 3, 170, y - 3, 256, y);
      ctx.stroke();
    }
  } else if (tipo === "pulmao") {
    // alvéolos: pequenos círculos claros
    ctx.strokeStyle = "rgba(120,40,50,0.35)";
    for (let i = 0; i < 700; i++) {
      ctx.beginPath();
      ctx.arc(
        Math.random() * 256,
        Math.random() * 256,
        2 + Math.random() * 3,
        0,
        Math.PI * 2,
      );
      ctx.stroke();
    }
  } else if (tipo === "neural") {
    ruido(ctx, 1400, 0.12, "90,80,70");
  } else {
    ruido(ctx, 1800, 0.16, "80,40,30");
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  // ladrilho de ≈ 6,7 cm (osso: 3,6 cm, trabéculas mais finas)
  const rep = tipo === "osso" ? 110 : 60;
  t.repeat.set(rep, rep);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  texturas[tipo] = t;
  return t;
}

function tipoDeTextura(tecido, sistema) {
  if (sistema === "esqueletico" || tecido === "osso") return "osso";
  if (sistema === "muscular" || tecido === "musculo") return "musculo";
  if (tecido === "pulmao") return "pulmao";
  if (sistema === "nervoso") return "neural";
  return "orgao";
}

/** Cor da superfície cortada: o tecido, um pouco mais escuro e saturado. */
function corDoCorte(cor, sistema) {
  const c = new THREE.Color(cor);
  const hsl = {};
  c.getHSL(hsl);
  if (sistema === "esqueletico") return c.offsetHSL(0, 0.04, 0.02);
  return c.setHSL(hsl.h, Math.min(1, hsl.s * 1.12), hsl.l * 0.86);
}

/* ---------------- materiais ---------------- */
function materialEstencil(lado) {
  const m = new THREE.MeshBasicMaterial({
    depthWrite: false,
    depthTest: false,
    colorWrite: false,
    stencilWrite: true,
    stencilFunc: THREE.AlwaysStencilFunc,
    side: lado,
  });
  const op =
    lado === THREE.BackSide ? THREE.IncrementWrapStencilOp : THREE.DecrementWrapStencilOp;
  m.stencilFail = m.stencilZFail = m.stencilZPass = op;
  return m;
}

function materialTampa(cor, sistema, tecido) {
  return new THREE.MeshStandardMaterial({
    color: corDoCorte(cor, sistema),
    map: textura(tipoDeTextura(tecido, sistema)),
    roughness: 0.78,
    metalness: 0,
    side: THREE.DoubleSide,
    stencilWrite: true,
    stencilRef: 0,
    stencilFunc: THREE.NotEqualStencilFunc,
    // zera o stencil onde desenha: a próxima peça começa do zero
    stencilFail: THREE.ReplaceStencilOp,
    stencilZFail: THREE.ReplaceStencilOp,
    stencilZPass: THREE.ReplaceStencilOp,
  });
}

/** Posiciona o quadrado da tampa exatamente sobre o plano, em coordenadas do mundo. */
function colarNoPlano() {
  const plano = this.userData.plano;
  if (!plano) return;
  plano.coplanarPoint(P);
  Q.setFromUnitVectors(Z, plano.normal);
  this.matrixWorld.compose(P, Q, S);
}

function criarTrio(malha, d) {
  const tras = new THREE.Mesh(malha.geometry, materialEstencil(THREE.BackSide));
  const frente = new THREE.Mesh(malha.geometry, materialEstencil(THREE.FrontSide));
  const tampa = new THREE.Mesh(GEO_TAMPA, materialTampa(d.cor, d.sistema, d.tecido));
  for (const o of [tras, frente, tampa]) {
    o.raycast = SEM_RAIO;
    o.frustumCulled = false;
    o.userData.tampa = true;
  }
  tampa.matrixAutoUpdate = false;
  tampa.onBeforeRender = colarNoPlano;
  // as passadas do stencil herdam a posição da peça; a tampa vai direto ao mundo
  malha.add(tras, frente, tampa);
  return { tras, frente, tampa };
}

/** Peça grande primeiro: o número cresce quando o volume diminui. */
function ordemDaPeca(malha) {
  CAIXA.copy(malha.geometry.boundingBox).applyMatrix4(malha.matrixWorld);
  const t = CAIXA.getSize(P);
  const volume = Math.max(t.x * t.y * t.z, 1e-12);
  const faixa = Math.round(Math.min(Math.max(2 - Math.log10(volume), 0), 14) * 60);
  return (faixa * 4096 + (malha.userData.uid % 4096)) * 4;
}

/**
 * Liga, atualiza ou desliga as tampas de uma peça.
 * @param {THREE.Mesh} malha peça do modelo (userData com cor, sistema, tecido)
 * @param {THREE.Plane[]} planos planos de corte em coordenadas do mundo
 * @param {boolean} ligar a peça está visível, opaca e o corte pede tampa
 */
export function atualizarTampas(malha, planos, ligar) {
  const d = malha.userData;
  let t = d.tampas;
  if (ligar && planos?.length) {
    CAIXA.copy(malha.geometry.boundingBox).applyMatrix4(malha.matrixWorld);
    ligar = planos.some((p) => p.intersectsBox(CAIXA));
  }
  if (!ligar || !planos?.length) {
    if (t)
      for (const trio of t)
        trio.tras.visible = trio.frente.visible = trio.tampa.visible = false;
    return;
  }
  if (d.uid === undefined) d.uid = contador++;
  if (!t) t = d.tampas = [];
  while (t.length < planos.length) t.push(criarTrio(malha, d));
  const base = ordemDaPeca(malha);
  t.forEach((trio, i) => {
    const ativo = i < planos.length;
    trio.tras.visible = trio.frente.visible = trio.tampa.visible = ativo;
    if (!ativo) return;
    const p = planos[i];
    trio.tras.material.clippingPlanes = [p];
    trio.frente.material.clippingPlanes = [p];
    trio.tampa.material.clippingPlanes = planos.filter((q) => q !== p);
    trio.tampa.userData.plano = p;
    trio.tras.renderOrder = trio.frente.renderOrder = 1e7 + base + i * 2;
    trio.tampa.renderOrder = 1e7 + base + i * 2 + 1;
  });
}

/** Remove as tampas (ao trocar de modelo). */
export function descartarTampas(malha) {
  for (const trio of malha.userData.tampas || []) {
    malha.remove(trio.tras, trio.frente, trio.tampa);
    trio.tras.material.dispose();
    trio.frente.material.dispose();
    trio.tampa.material.dispose();
  }
  malha.userData.tampas = null;
}

/* ---------------- planos e níveis ---------------- */
const EIXOS = {
  // u: direção; escala: meia extensão do corpo nesse eixo; sinal: como a
  // posição do controle (-1..1) vira coordenada ao longo de u
  sagital: { u: new THREE.Vector3(1, 0, 0), escala: 0.34, sinal: 1 },
  coronal: { u: new THREE.Vector3(0, 0, -1), escala: 0.16, sinal: -1 },
  transversal: { u: new THREE.Vector3(0, -1, 0), escala: 0.84, sinal: -1 },
};

/**
 * Planos de corte (coordenadas do mundo, corpo centrado na origem).
 * corte: { eixo, posicao (-1..1), inverter, fatia, espessura (m) }
 */
export function criarPlanosDeCorte(corte) {
  const e = EIXOS[corte.eixo];
  if (!e) return [];
  const w = e.sinal * corte.posicao * e.escala;
  const u = e.u.clone();
  if (corte.fatia) {
    const meia = (corte.espessura || 0.02) / 2;
    return [
      new THREE.Plane(u.clone(), -(w - meia)),
      new THREE.Plane(u.clone().negate(), w + meia),
    ];
  }
  return corte.inverter ? [new THREE.Plane(u.negate(), w)] : [new THREE.Plane(u, -w)];
}

/** Posição do controle para uma altura do mundo (cortes transversais). */
export function posicaoTransversal(yMundo) {
  return Math.max(-1, Math.min(1, yMundo / EIXOS.transversal.escala));
}

/** Níveis vertebrais clássicos para cortes transversais (y do mundo). */
export const NIVEIS = [
  {
    id: "c3",
    nome: "C3",
    y: 0.629,
    nota: "Osso hioide; bifurcação da carótida comum (C3–C4).",
  },
  {
    id: "c6",
    nome: "C6",
    y: 0.583,
    nota: "Cartilagem cricóidea: início do esôfago e da traqueia.",
  },
  { id: "t2", nome: "T2", y: 0.541, nota: "Incisura jugular do esterno." },
  {
    id: "t4",
    nome: "T4",
    y: 0.5,
    nota: "Ângulo do esterno: bifurcação da traqueia, arco da aorta, 2.ª costela.",
  },
  { id: "t8", nome: "T8", y: 0.392, nota: "Forame da veia cava no diafragma." },
  {
    id: "t10",
    nome: "T10",
    y: 0.337,
    nota: "Hiato esofágico do diafragma; esôfago abdominal; fígado e fundo gástrico.",
  },
  {
    id: "t11",
    nome: "T11",
    y: 0.308,
    nota: "Cárdia do estômago (junção esofagogástrica, à esquerda); cúpula do fígado.",
  },
  {
    id: "t12",
    nome: "T12",
    y: 0.278,
    nota: "Hiato aórtico; tronco celíaco; corpo do estômago, baço e lobo direito do fígado.",
  },
  {
    id: "l1",
    nome: "L1",
    y: 0.245,
    nota: "Plano transpilórico: piloro, colo do pâncreas, hilos renais, fim da medula espinal; saída da artéria mesentérica superior.",
  },
  {
    id: "l2",
    nome: "L2",
    y: 0.213,
    nota: "Flexura duodenojejunal; terceira parte do duodeno cruzada pelos vasos mesentéricos superiores (L2–L3).",
  },
  {
    id: "l3",
    nome: "L3",
    y: 0.181,
    nota: "Plano subcostal; alças do jejuno e do íleo; umbigo entre L3 e L4.",
  },
  {
    id: "l4",
    nome: "L4",
    y: 0.148,
    nota: "Plano supracristal: bifurcação da aorta; punção lombar abaixo.",
  },
  {
    id: "s2",
    nome: "S2",
    y: 0.086,
    nota: "Fim do saco dural; articulações sacroilíacas.",
  },
  {
    id: "s3",
    nome: "S3",
    y: 0.062,
    nota: "Junção retossigmoide: o colo sigmoide continua como reto.",
  },
];
