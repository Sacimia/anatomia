// Carrega o modelo 3D de um sistema e aplica o estado visual a cada estrutura.
//
// Usado pelo visualizador principal, pela ficha e pelo quiz. Tudo vem por props,
// então o mesmo componente serve para qualquer tela.

import { useContext, useEffect, useLayoutEffect, useMemo } from "react";
import * as THREE from "three";
import { useGLTF } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { urlDoModelo, lerNomeDoNo, nomeDoNo, CENTRO_DO_CORPO } from "../lib/modelos";
import { SISTEMA_POR_ID, CORES_ESPECIAIS, corArticular } from "../data/sistemas";
import { ESTRUTURA_POR_ID, nosDaFicha } from "../data/estruturas";
import MARCADORES_OSSOS from "../data/marcadores.json";
import MARCADORES_NERVOS from "../data/marcadores-nervos.json";
import MARCADORES_ARTICULARES from "../data/marcadores-articulares.json";
import MARCADORES_ORGAOS from "../data/marcadores-orgaos.json";
import MARCADORES_FEMININO from "../data/marcadores-feminino.json";
import M_INTERIOR from "../data/marcadores-interior.json";
import M_ROTEIRO from "../data/marcadores-roteiro.json";
import FIXACOES_3D from "../data/fixacoes3d.json";
import { nomeDoLado } from "../lib/texto";
import { RotulosContext } from "./rotulos";
import { useAtlas } from "../store/useAtlas";
import { qualidadeEfetiva } from "../lib/desempenho";
import { criarMaterial, tecidoDe, COR_DO_TECIDO } from "./materiais";
import { atualizarTampas, descartarTampas } from "./tampas";
import { deslocamentoPelvico, pontoPelvico, CAIXA_PELVE } from "./pelveFeminina";

const MARCADORES = {
  ...MARCADORES_OSSOS,
  ...MARCADORES_NERVOS,
  ...MARCADORES_ARTICULARES,
  ...MARCADORES_ORGAOS,
  ...MARCADORES_FEMININO,
};
// o interior dos órgãos acrescenta acidentes a fichas que já têm marcadores
for (const [ficha, novos] of Object.entries(M_INTERIOR)) {
  MARCADORES[ficha] = { ...MARCADORES[ficha], ...novos };
}
// acidentes do roteiro prático (scripts/marcadores_roteiro.py)
for (const [ficha, novos] of Object.entries(M_ROTEIRO)) {
  MARCADORES[ficha] = { ...MARCADORES[ficha], ...novos };
}

const CAIXA_P = new THREE.Box3(
  new THREE.Vector3(...CAIXA_PELVE.min),
  new THREE.Vector3(...CAIXA_PELVE.max),
);
const VP = new THREE.Vector3();
const CX = new THREE.Box3();

/**
 * Corpo feminino: aplica à peça a deformação da pelve (coordenadas do modelo).
 * Devolve uma geometria nova (posições em float) ou null se a peça não muda.
 */
function geometriaPelvica(obj) {
  const geo = obj.geometry;
  CX.copy(geo.boundingBox).applyMatrix4(obj.matrixWorld);
  if (!CX.intersectsBox(CAIXA_P)) return null;
  const pos = geo.attributes.position;
  const inv = obj.matrixWorld.clone().invert();
  const saida = new Float32Array(pos.count * 3);
  let mudou = false;
  for (let i = 0; i < pos.count; i++) {
    VP.fromBufferAttribute(pos, i).applyMatrix4(obj.matrixWorld);
    const d = deslocamentoPelvico(VP.x, VP.y, VP.z);
    if (d) {
      VP.x += d[0];
      VP.y += d[1];
      VP.z += d[2];
      mudou = true;
    }
    VP.applyMatrix4(inv);
    saida[i * 3] = VP.x;
    saida[i * 3 + 1] = VP.y;
    saida[i * 3 + 2] = VP.z;
  }
  if (!mudou) return null;
  const nova = geo.clone();
  nova.setAttribute("position", new THREE.BufferAttribute(saida, 3));
  nova.deleteAttribute("normal");
  nova.computeVertexNormals();
  nova.computeBoundingBox();
  return nova;
}

/** Peças que ficam dentro de outra e são cortadas junto com ela. */
const INTERIOR_DE = {
  figado: ["ramos-da-veia-porta", "veias-hepaticas", "ductos-biliares-intra-hepaticos"],
  rim: ["piramides-renais", "pelve-renal", "arterias-intrarrenais"],
  pancreas: ["ducto-pancreatico"],
  "bexiga-urinaria": ["trigono-da-bexiga"],
  coracao: ["valvas-cardiacas"],
};
// pulmões: árvore brônquica e vasos ficam dentro de cada lobo e segmento
const DENTRO_DO_PULMAO = [
  "bronquios",
  "bronquiolos",
  "ramos-das-arterias-pulmonares",
  "ramos-das-veias-pulmonares",
  "arterias-bronquicas",
];
for (const lobo of [
  "lobo-superior-direito",
  "lobo-medio-direito",
  "lobo-inferior-direito",
  "lobo-superior-esquerdo",
  "lobo-inferior-esquerdo",
])
  INTERIOR_DE[lobo] = DENTRO_DO_PULMAO;

function idsCortadosJunto(id) {
  const base = id.startsWith("mucosa-") ? id.slice(7) : id;
  const ids = new Set([
    id,
    base,
    "mucosa-" + base,
    ...nosDaFicha(id),
    ...(INTERIOR_DE[base] || []),
  ]);
  for (const [orgao, dentro] of Object.entries(INTERIOR_DE))
    if (dentro.includes(id)) ids.add(orgao);
  return ids;
}

/** Envoltórios mostrados translúcidos, sem bloquear o clique no que envolvem. */
const VEUS = new Set([
  "ligamento-largo-do-utero",
  "corpo-adiposo-da-mama",
  "monte-do-pubis",
  "labios-maiores",
  "meninges-espinais",
  "dura-mater-craniana",
  "seios-paranasais",
  "pleura",
  "omento-maior",
  "foice-do-cerebro",
  "tenda-do-cerebelo",
  "capsula-da-atm",
  "capsula-do-ombro",
  "capsula-do-cotovelo",
  "capsula-do-quadril",
  "capsula-do-joelho",
]);

/** Peças do arquivo do esqueleto que agora são mostradas pelo sistema articular. */
const MOSTRADAS_NO_ARTICULAR = new Set([
  "discos-intervertebrais",
  "membranas-interosseas",
  "ligamento-plantar-longo",
]);

const COR_SELECAO = new THREE.Color("#ff7a45");
const COR_DESTAQUE = new THREE.Color("#3f8fd2");
const COR_PASSANDO = new THREE.Color("#ffb38a");
const PRETO = new THREE.Color("#000000");
const SEM_RAIO = () => {};
const centroCorpo = new THREE.Vector3(...CENTRO_DO_CORPO);

/** Peças que só existem num dos sexos do modelo. */
const OCULTAS_POR_SEXO = {
  masculino: new Set(["uretra-feminina", "pele-feminina"]),
  feminino: new Set(["uretra", "pele"]),
};

/** "Osso temporal" -> "temporal"; grupos e outros nomes ficam como estão. */
function nomeCurtoDoOsso(osso) {
  if (!osso) return "osso";
  return osso.nome.replace(/^Osso (do |da )?/, "").replace(/^Os(so)? /, "");
}

/**
 * O nó faz parte da seleção? Grupos e articulações acendem todos os seus ossos;
 * seleção sem lado vale para os dois lados.
 */
function estaSelecionada(dados, selecionada) {
  if (!selecionada) return false;
  if (selecionada.id !== dados.id && !nosDaFicha(selecionada.id).includes(dados.id))
    return false;
  return !selecionada.lado || selecionada.lado === dados.lado;
}

/** Acima disto, não põe um rótulo em cada peça (evita poluir a tela). */
const MAX_ROTULOS = 16;

export default function SistemaModelo({
  sistema,
  opacidade = 1,
  selecionada = null, // { id, lado }
  destaques = [], // nomes de nós em azul (quiz)
  escondidas = {},
  isolar = false,
  raioX = false,
  explodir = 0,
  planoDeCorte = null, // THREE.Plane, lista de planos ou null
  tampas = false, // preenche a face cortada (tampas de corte)
  realceForte = false, // seleção bem visível mesmo no modo realista (quiz)
  vizinhanca = null, // { id, lado, raio }: mostra só as peças perto desta (mais leve)
  corteSo = null, // id de ficha: o corte vale só para esta peça (o resto fica inteiro)
  segmentos = false, // pulmões: mostra os segmentos broncopulmonares no lugar dos lobos
  pulmaoPorDentro = false, // pulmões translúcidos, mostrando brônquios e vasos
  rotulos = false,
  somente = null, // lista de ids: mostra apenas estas estruturas
  passando = null, // nome do nó sob o mouse (realce suave)
  acidentes = false, // mostra os acidentes ósseos da estrutura selecionada
  marcadorAtivo = null, // chave do acidente em destaque
  pontosQuiz = null, // [{ p: [x,y,z], texto }]: só estes pontos aparecem (quiz 3D)
  sexo: sexoDaProp = null, // "masculino" | "feminino"; padrão: o do atlas
  comArticular = false, // o sistema articular está na cena: o esqueleto não repete discos e membranas
}) {
  const sexoDoAtlas = useAtlas((s) => s.sexo);
  const sexo = sexoDaProp || sexoDoAtlas;
  const ocultasPorSexo = useMemo(() => {
    const base = OCULTAS_POR_SEXO[sexo] || OCULTAS_POR_SEXO.masculino;
    return sistema === "esqueletico" && comArticular
      ? new Set([...base, ...MOSTRADAS_NO_ARTICULAR])
      : base;
  }, [sexo, sistema, comArticular]);
  const qualidade = qualidadeEfetiva(useAtlas((s) => s.qualidade));
  const realista = useAtlas((s) => s.realismo);
  const { scene } = useGLTF(urlDoModelo(sistema, qualidade));
  const invalidate = useThree((s) => s.invalidate);
  const contextoRotulos = useContext(RotulosContext);

  const pelveFeminina = sexo === "feminino";
  // pontos (acidentes, fixações, quiz) acompanham a pelve feminina
  const ajustarPonto = (p) =>
    pelveFeminina && sistema !== "tegumentar" ? pontoPelvico(p) : p;

  // Cópia própria da cena (vários visualizadores podem usar o mesmo arquivo)
  const { cena, malhas } = useMemo(() => {
    const cena = scene.clone(true);
    cena.updateMatrixWorld(true);
    const malhas = [];
    cena.traverse((obj) => {
      if (!obj.isMesh) return;
      const { id, lado } = lerNomeDoNo(obj.name);
      if (!obj.geometry.attributes.normal) obj.geometry.computeVertexNormals();
      obj.geometry.computeBoundingBox();
      // corpo feminino: pelve feminina (a pele já tem o contorno próprio; o
      // fêmur fica rígido, encaixado no acetábulo que não se move)
      if (pelveFeminina && sistema !== "tegumentar" && id !== "femur") {
        const nova = geometriaPelvica(obj);
        if (nova) obj.geometry = nova;
      }
      // Os arquivos comprimidos (meshopt) guardam as malhas quantizadas, com
      // translação e escala no próprio nó. Por isso o centro é calculado já
      // transformado, e a posição original do nó é preservada em "base".
      const centro = obj.geometry.boundingBox
        .getCenter(new THREE.Vector3())
        .applyMatrix4(obj.matrixWorld);
      const base = obj.position.clone();

      const cor =
        (sistema === "articular" && corArticular(id)) ||
        CORES_ESPECIAIS[id] ||
        COR_DO_TECIDO[tecidoDe(sistema, id)] ||
        SISTEMA_POR_ID[sistema].cor;
      obj.material = criarMaterial({
        cor,
        sistema,
        id,
        realista,
        leve: qualidade === "leve",
      });
      // superfícies internas (mucosa, cavidades) trazem cor por vértice
      if (obj.geometry.attributes.color) obj.material.vertexColors = true;
      obj.userData = {
        id,
        lado,
        no: nomeDoNo(id, lado),
        centro,
        base,
        sistema,
        cor,
        tecido: tecidoDe(sistema, id),
      };
      malhas.push(obj);
    });
    return { cena, malhas };
  }, [scene, sistema, realista, qualidade, pelveFeminina]);

  // lista de planos (aceita um plano só, por compatibilidade)
  const planos = useMemo(
    () =>
      !planoDeCorte ? [] : Array.isArray(planoDeCorte) ? planoDeCorte : [planoDeCorte],
    [planoDeCorte],
  );

  // as tampas pertencem à cópia da cena: saem junto com ela
  useEffect(() => () => malhas.forEach(descartarTampas), [malhas]);

  // Aplica o estado visual sempre que algo muda.
  // Objetos do three.js são mutáveis por natureza: alterá-los aqui é o esperado.
  /* eslint-disable react-hooks/immutability */
  useLayoutEffect(() => {
    const destaqueSet = new Set(destaques);
    const idsDoCorte = corteSo ? idsCortadosJunto(corteSo) : null;
    // segmentos broncopulmonares no lugar dos lobos (ou quando um segmento é o alvo)
    const idSel = selecionada?.id || "";
    const verSegmentos =
      idSel.startsWith("segmento-") || (segmentos && !idSel.startsWith("lobo-"));
    const verDentro = pulmaoPorDentro || DENTRO_DO_PULMAO.includes(idSel);
    // a peça interna selecionada deixa o órgão que a envolve translúcido
    const envolve = new Set(
      Object.entries(INTERIOR_DE)
        .filter(([, dentro]) => dentro.includes(idSel))
        .map(([org]) => org),
    );
    // centro da peça de referência da vizinhança (quiz: só o entorno é desenhado)
    let centroViz = null;
    if (vizinhanca) {
      const c = new THREE.Vector3();
      let n = 0;
      for (const m of malhas)
        if (estaSelecionada(m.userData, vizinhanca)) {
          c.add(m.userData.centro);
          n++;
        }
      if (n) centroViz = c.divideScalar(n);
    }
    for (const m of malhas) {
      const d = m.userData;
      const sel = estaSelecionada(d, selecionada);
      const dest = destaqueSet.has(d.no);

      let visivel = opacidade > 0 && !escondidas[d.no] && !ocultasPorSexo.has(d.id);
      if (isolar && selecionada) visivel = visivel && sel;
      if (somente) visivel = visivel && somente.includes(d.id);
      if (d.id.startsWith("segmento-")) visivel = visivel && verSegmentos;
      else if (d.id.startsWith("lobo-") && sistema === "respiratorio")
        visivel = visivel && !verSegmentos;
      if (centroViz && !estaSelecionada(d, vizinhanca))
        visivel = visivel && d.centro.distanceTo(centroViz) < vizinhanca.raio;

      let alfa = opacidade;
      if (raioX && !sel && !dest) alfa = Math.min(alfa, 0.12);
      // "cortar só esta peça": o resto fica translúcido para a peça aparecer
      if (idsDoCorte && !idsDoCorte.has(d.id)) alfa = Math.min(alfa, 0.16);
      // envoltórios (meninges) ficam translúcidos para mostrar o que guardam
      // selecionado, o véu fica um pouco mais visível, mas continua mostrando o que guarda
      const veu = VEUS.has(d.id);
      if (veu) alfa = Math.min(alfa, sel ? 0.42 : 0.22);
      if (!sel && envolve.has(d.id)) alfa = Math.min(alfa, 0.2);
      if (
        verDentro &&
        !sel &&
        sistema === "respiratorio" &&
        (d.id.startsWith("lobo-") || d.id.startsWith("segmento-") || d.id === "pleura")
      )
        alfa = Math.min(alfa, d.id === "pleura" ? 0.06 : 0.14);

      const mat = m.material;
      m.visible = visivel;
      mat.opacity = alfa;
      mat.transparent = alfa < 1;
      mat.depthWrite = alfa >= 1;
      const sobMouse = !sel && !dest && passando === d.no;
      mat.emissive.copy(
        sel ? COR_SELECAO : dest ? COR_DESTAQUE : sobMouse ? COR_PASSANDO : PRETO,
      );
      // no modo realista a seleção só "aquece" a peça, mantendo a cor do tecido
      mat.emissiveIntensity = sel
        ? realista && !realceForte
          ? 0.2
          : 0.6
        : dest
          ? 0.55
          : sobMouse
            ? realista
              ? 0.14
              : 0.28
            : 0;
      const planosDaPeca = !idsDoCorte || idsDoCorte.has(d.id) ? planos : [];
      m.userData.planos = planosDaPeca;
      mat.clippingPlanes = planosDaPeca;
      mat.side = planosDaPeca.length ? THREE.DoubleSide : THREE.FrontSide;
      mat.needsUpdate = true;

      // estruturas quase transparentes não "roubam" o clique
      m.raycast =
        visivel && alfa >= 0.2 && !veu ? THREE.Mesh.prototype.raycast : SEM_RAIO;

      // vista explodida: afasta cada peça a partir do centro do corpo
      m.position
        .copy(d.centro)
        .sub(centroCorpo)
        .multiplyScalar(explodir * 1.1)
        .add(d.base);
    }
    // tampas depois das posições (a vista explodida muda a caixa da peça)
    for (const m of malhas) {
      m.updateMatrixWorld(true);
      const alfa = m.material.opacity;
      atualizarTampas(
        m,
        m.userData.planos || planos,
        tampas && m.visible && alfa >= 0.9 && !VEUS.has(m.userData.id),
      );
    }
    invalidate();
    /* eslint-enable react-hooks/immutability */
  }, [
    malhas,
    sistema,
    opacidade,
    selecionada,
    destaques,
    escondidas,
    isolar,
    raioX,
    explodir,
    planos,
    tampas,
    realceForte,
    vizinhanca,
    corteSo,
    segmentos,
    pulmaoPorDentro,
    somente,
    passando,
    invalidate,
    ocultasPorSexo,
    realista,
  ]);

  // Rótulos estilo atlas para a estrutura selecionada
  const mostrarRotulos = rotulos && selecionada && opacidade > 0;
  const chaveSelecao = selecionada ? `${selecionada.id}|${selecionada.lado}` : "";
  const chaveVisiveis =
    Object.keys(escondidas).join(",") + (isolar ? "|i" : "") + (somente || []).join(",");

  useEffect(() => {
    if (!contextoRotulos) return;
    let lista = [];
    if (mostrarRotulos) {
      const selecionadas = malhas.filter(
        (m) =>
          estaSelecionada(m.userData, selecionada) &&
          !escondidas[m.userData.no] &&
          !ocultasPorSexo.has(m.userData.id),
      );
      const ficha = ESTRUTURA_POR_ID[selecionada.id];
      const ehPecaUnica = ficha?.temModelo;

      // nomes das peças (no grupo, cada peça com seu nome)
      if (selecionadas.length <= MAX_ROTULOS) {
        lista = selecionadas.map((m) => ({
          chave: m.uuid,
          malha: m,
          texto: ESTRUTURA_POR_ID[m.userData.id]?.nome,
          sub: nomeDoLado(m.userData.lado),
        }));
      }

      // acidentes ósseos sobre a peça selecionada
      if (acidentes && ehPecaUnica && MARCADORES[ficha.id]) {
        const nomes = Object.fromEntries(
          (ficha.acidentes || [])
            .filter((a) => a.marcador)
            .map((a) => [a.marcador, a.nome]),
        );
        for (const m of selecionadas) {
          for (const [chave, porLado] of Object.entries(MARCADORES[ficha.id])) {
            if (!nomes[chave]) continue;
            // ossos pares: o ponto do próprio lado; ímpares: um ou dois pontos
            const lados = m.userData.lado ? [m.userData.lado] : Object.keys(porLado);
            for (const l of lados) {
              const xyz = porLado[l];
              if (!xyz) continue;
              lista.push({
                chave: `${m.uuid}:${chave}:${l}`,
                malha: m,
                ponto: new THREE.Vector3(...ajustarPonto(xyz)),
                texto: nomes[chave],
                classe: "marcador" + (marcadorAtivo === chave ? " ativo" : ""),
              });
            }
          }
        }
        // com acidentes visíveis, os marcadores substituem o nome da peça
        if (lista.some((r) => r.classe)) lista = lista.filter((r) => r.classe);
      }

      // músculo: onde ele se prende nos ossos (origem e inserção)
      if (acidentes && ehPecaUnica && FIXACOES_3D[ficha.id]) {
        for (const f of FIXACOES_3D[ficha.id]) {
          const m = selecionadas.find(
            (mm) => !f.lado || !mm.userData.lado || mm.userData.lado === f.lado,
          );
          if (!m) continue;
          const osso = ESTRUTURA_POR_ID[f.osso];
          const origem = f.t === "o";
          lista.push({
            chave: `${m.uuid}:fix:${f.t}:${f.osso}:${f.lado}`,
            malha: m,
            ponto: new THREE.Vector3(...ajustarPonto(f.p)),
            texto: `${origem ? "Origem" : "Inserção"}: ${nomeCurtoDoOsso(osso)}`,
            classe: "marcador fixacao " + (origem ? "origem" : "insercao"),
          });
        }
        if (lista.some((r) => r.classe)) lista = lista.filter((r) => r.classe);
      }
    }
    // quiz: só os pontos perguntados, sem nomes que entreguem a resposta
    if (pontosQuiz && selecionada) {
      const ancora =
        malhas.find((m) => estaSelecionada(m.userData, selecionada)) || malhas[0];
      lista = ancora
        ? pontosQuiz.map((q, i) => ({
            chave: `quiz:${i}:${q.p.join(",")}`,
            malha: ancora,
            ponto: new THREE.Vector3(...ajustarPonto(q.p)),
            texto: q.texto,
            classe: "marcador ativo quiz-ponto",
          }))
        : [];
    }
    contextoRotulos.registrar(sistema, lista);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    mostrarRotulos,
    chaveSelecao,
    chaveVisiveis,
    malhas,
    sistema,
    contextoRotulos,
    acidentes,
    marcadorAtivo,
    pontosQuiz,
    ocultasPorSexo,
  ]);

  // limpa os rótulos deste sistema ao sair da cena
  useEffect(
    () => () => contextoRotulos?.registrar(sistema, []),
    [contextoRotulos, sistema],
  );

  return <primitive object={cena} />;
}

/** Começa a baixar o modelo antes de ele aparecer na tela. */
SistemaModelo.precarregar = (sistema, qualidade) =>
  useGLTF.preload(urlDoModelo(sistema, qualidadeEfetiva(qualidade)));
