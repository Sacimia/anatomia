// Visualizador 3D do atlas em three.js puro.
//
// Cada sistema é um arquivo GLB em modelos/. Cada nó do arquivo se chama
// "id" (estrutura ímpar) ou "id__D" / "id__E" (lados direito e esquerdo).
// Coordenadas do modelo em metros, Y para cima, frente em +Z; o lado direito
// do corpo fica em -X (posição anatômica). O corpo é centralizado na origem.
//
// A cena só é redesenhada quando algo muda (bom para computadores modestos).

import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { D, corDaEstrutura, nomeDoLado } from "../dados.js";
import { criarMaterial, tecidoDe } from "./materiais.js";
import { atualizarTampas, descartarTampas, criarPlanosDeCorte } from "./tampas.js";
import { deslocamentoPelvico, pontoPelvico, CAIXA_PELVE } from "./pelveFeminina.js";

const CENTRO_DO_CORPO = new THREE.Vector3(0, 0.82, 0.11);
const COM_VERSAO_LEVE = ["esqueletico", "muscular", "nervoso", "cardiovascular"];

/** Envoltórios: ficam sempre translúcidos para mostrar o que guardam. */
const VEUS = new Set([
  "ligamento-largo-do-utero", "corpo-adiposo-da-mama", "monte-do-pubis", "labios-maiores",
  "meninges-espinais", "dura-mater-craniana", "seios-paranasais", "pleura", "omento-maior",
  "foice-do-cerebro", "tenda-do-cerebelo", "capsula-da-atm", "capsula-do-ombro",
  "capsula-do-cotovelo", "capsula-do-quadril", "capsula-do-joelho",
]);
/** Peças do arquivo do esqueleto mostradas pelo sistema articular. */
const DO_ARTICULAR = new Set(["discos-intervertebrais", "membranas-interosseas", "ligamento-plantar-longo"]);
const OCULTAS_POR_SEXO = {
  masculino: new Set(["uretra-feminina", "pele-feminina"]),
  feminino: new Set(["uretra", "pele"]),
};
/** Peças internas dos pulmões (aparecem com os lobos translúcidos). */
const DENTRO_DO_PULMAO = new Set([
  "bronquios", "bronquiolos", "ramos-das-arterias-pulmonares", "ramos-das-veias-pulmonares",
  "arterias-bronquicas",
]);

const COR_SELECAO = new THREE.Color("#ff7a45");
const COR_PASSANDO = new THREE.Color("#ffb38a");
const PRETO = new THREE.Color("#000000");
const SEM_RAIO = () => {};

const CAIXA_P = new THREE.Box3(new THREE.Vector3(...CAIXA_PELVE.min), new THREE.Vector3(...CAIXA_PELVE.max));

/** Deforma a pelve para o corpo feminino (devolve geometria nova ou null). */
function geometriaPelvica(malha) {
  const geo = malha.geometry;
  geo.computeBoundingBox();
  const caixa = geo.boundingBox.clone().applyMatrix4(malha.matrixWorld);
  if (!caixa.intersectsBox(CAIXA_P)) return null;
  const pos = geo.attributes.position;
  const inv = malha.matrixWorld.clone().invert();
  const v = new THREE.Vector3();
  const saida = new Float32Array(pos.count * 3);
  let mudou = false;
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).applyMatrix4(malha.matrixWorld);
    const d = deslocamentoPelvico(v.x, v.y, v.z);
    if (d) {
      v.x += d[0];
      v.y += d[1];
      v.z += d[2];
      mudou = true;
    }
    v.applyMatrix4(inv);
    saida[i * 3] = v.x;
    saida[i * 3 + 1] = v.y;
    saida[i * 3 + 2] = v.z;
  }
  if (!mudou) return null;
  const nova = geo.clone();
  nova.setAttribute("position", new THREE.BufferAttribute(saida, 3));
  nova.deleteAttribute("normal");
  nova.computeVertexNormals();
  nova.computeBoundingBox();
  nova.computeBoundingSphere();
  return nova;
}

export class Visualizador {
  /**
   * @param {HTMLElement} palco elemento que recebe o canvas
   * @param {object} op { qualidade: "leve"|"normal", aoSelecionar(id, lado), aoCarregar(texto|null) }
   */
  constructor(palco, op = {}) {
    this.palco = palco;
    this.op = op;
    this.qualidade = op.qualidade || "normal";
    this.realista = this.qualidade !== "leve";
    this.sistemas = {}; // id -> { grupo, malhas, opacidade, carregando }
    this.opacidade = {};
    this.sexo = "masculino";
    this.selecao = null; // { id, lado }
    this.escondidas = new Set(); // "id__lado"
    this.isolar = false;
    this.raioX = false;
    this.segmentos = false;
    this.pulmaoPorDentro = false;
    this.somente = null; // Set de ids (quiz)
    this.corte = { ativo: false, eixo: "sagital", posicao: 0, inverter: false, tampas: true };
    this.planos = [];
    this.passando = null;
    this.pedido = false;

    const renderer = new THREE.WebGLRenderer({
      antialias: this.qualidade !== "leve",
      stencil: true,
      preserveDrawingBuffer: false,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, this.qualidade === "leve" ? 1 : 1.75));
    renderer.localClippingEnabled = true;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setClearColor(0x000000, 0);
    palco.prepend(renderer.domElement);
    this.renderer = renderer;

    this.cena = new THREE.Scene();
    this.raiz = new THREE.Group();
    this.raiz.position.copy(CENTRO_DO_CORPO).negate();
    this.cena.add(this.raiz);

    this.camera = new THREE.PerspectiveCamera(32, 1, 0.01, 50);
    this.camera.position.set(0, 0.1, 3.4);

    this.cena.add(new THREE.HemisphereLight(0xfff8ee, 0x8a7a6a, 1.25));
    const luz = new THREE.DirectionalLight(0xffffff, 1.6);
    luz.position.set(1.5, 2.5, 3);
    this.camera.add(luz);
    const contra = new THREE.DirectionalLight(0xffffff, 0.5);
    contra.position.set(-2, 1, -2);
    this.camera.add(contra);
    this.cena.add(this.camera);

    this.controles = new OrbitControls(this.camera, renderer.domElement);
    this.controles.enableDamping = true;
    this.controles.dampingFactor = 0.12;
    this.controles.minDistance = 0.12;
    this.controles.maxDistance = 8;
    this.controles.target.set(0, 0.1, 0);
    this.controles.addEventListener("change", () => this.pedirDesenho());

    this.carregador = new GLTFLoader();
    this.carregador.setMeshoptDecoder(MeshoptDecoder);
    this.raio = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();

    // camada de rótulos (marcadores dos acidentes anatômicos)
    this.rotulos = document.createElement("div");
    this.rotulos.className = "rotulos";
    palco.appendChild(this.rotulos);
    this.marcadores = []; // { el, pos (mundo), chave }
    this.dica = document.createElement("div");
    this.dica.className = "dica-nome";
    this.dica.hidden = true;
    palco.appendChild(this.dica);

    this._eventos();
    this.redimensionar();
    if (location.hostname === "localhost") window.__viz = this; // ajuda a depurar
    this._laco = this._laco.bind(this);
    this.quadro = requestAnimationFrame(this._laco);
  }

  /* ---------------- ciclo de desenho ---------------- */

  pedirDesenho() {
    this.pedido = true;
  }

  _laco() {
    this.quadro = requestAnimationFrame(this._laco);
    const mexeu = this.controles.update();
    if (this.animacao) this.animacao();
    if (!this.pedido && !mexeu && !this.animacao) return;
    this.pedido = false;
    this.renderer.render(this.cena, this.camera);
    this._posicionarRotulos();
  }

  redimensionar() {
    const w = this.palco.clientWidth || 300;
    const h = this.palco.clientHeight || 300;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.pedirDesenho();
  }

  _eventos() {
    const el = this.renderer.domElement;
    this._aoRedimensionar = () => this.redimensionar();
    this._observador = new ResizeObserver(this._aoRedimensionar);
    this._observador.observe(this.palco);

    let inicio = null;
    el.addEventListener("pointerdown", (e) => {
      inicio = [e.clientX, e.clientY];
    });
    el.addEventListener("pointerup", (e) => {
      if (!inicio) return;
      const andou = Math.hypot(e.clientX - inicio[0], e.clientY - inicio[1]);
      inicio = null;
      if (andou > 5) return; // foi um arrasto para girar
      const m = this._pegar(e);
      if (m) this.op.aoSelecionar?.(m.userData.id, m.userData.lado);
      else this.op.aoSelecionar?.(null);
    });
    el.addEventListener("dblclick", (e) => {
      const m = this._pegar(e);
      if (m) this.enquadrar([m]);
    });
    el.addEventListener("pointermove", (e) => {
      if (e.buttons) return;
      const m = this._pegar(e);
      const no = m ? m.userData.no : null;
      if (no !== this.passando) {
        this.passando = no;
        this.aplicarAparencia();
      }
      if (m && !this.op.semNomes) {
        const f = D.porId[m.userData.id];
        const lado = nomeDoLado(m.userData.lado);
        this.dica.textContent = (f?.nome || m.userData.id) + (lado ? ` (${lado})` : "");
        const r = this.palco.getBoundingClientRect();
        this.dica.style.left = e.clientX - r.left + "px";
        this.dica.style.top = e.clientY - r.top + "px";
        this.dica.hidden = false;
      } else this.dica.hidden = true;
    });
    el.addEventListener("pointerleave", () => {
      this.dica.hidden = true;
      if (this.passando) {
        this.passando = null;
        this.aplicarAparencia();
      }
    });
  }

  _pegar(e) {
    const r = this.renderer.domElement.getBoundingClientRect();
    this.mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    this.raio.setFromCamera(this.mouse, this.camera);
    const alvos = [];
    for (const s of Object.values(this.sistemas)) if (s.grupo.visible) alvos.push(...s.malhas);
    const hits = this.raio.intersectObjects(alvos, false);
    for (const h of hits) {
      // com corte, ignora o que está do lado cortado
      if (this.planos.length && this.planos.some((p) => p.distanceToPoint(h.point) < 0)) continue;
      if (h.object.visible) return h.object;
    }
    return null;
  }

  /* ---------------- modelos ---------------- */

  _url(sistema) {
    const leve = this.qualidade === "leve" && COM_VERSAO_LEVE.includes(sistema);
    return `modelos/${sistema}${leve ? "-leve" : ""}.glb`;
  }

  /** Mostra um sistema com a opacidade pedida (0 esconde). Carrega o arquivo na 1.ª vez. */
  async definirOpacidade(sistema, valor) {
    this.opacidade[sistema] = valor;
    if (valor > 0 && !this.sistemas[sistema]) await this._carregar(sistema);
    this.aplicarAparencia();
  }

  async _carregar(sistema) {
    if (this.sistemas[sistema]) return this.sistemas[sistema].pronto;
    const registro = { grupo: new THREE.Group(), malhas: [], pronto: null };
    this.sistemas[sistema] = registro;
    this.raiz.add(registro.grupo);
    this._contarCarga(1, sistema);
    registro.pronto = new Promise((ok) => {
      this.carregador.load(
        this._url(sistema),
        (gltf) => {
          const cena = gltf.scene;
          cena.updateMatrixWorld(true); // matrizes em coordenadas do modelo
          cena.traverse((o) => {
            if (!o.isMesh) return;
            const nome = o.name || o.parent?.name || "";
            const [id, lado = ""] = nome.split("__");
            if (sistema === "esqueletico" && DO_ARTICULAR.has(id)) {
              o.visible = false;
              o.userData.fora = true;
              return;
            }
            const cor = corDaEstrutura(id, sistema);
            const material = criarMaterial({ cor, sistema, id, realista: this.realista, leve: this.qualidade === "leve" });
            if (o.geometry.attributes.color) material.vertexColors = true;
            o.material = material;
            o.geometry.computeBoundingBox();
            const centro = new THREE.Vector3();
            o.geometry.boundingBox.getCenter(centro).applyMatrix4(o.matrixWorld);
            Object.assign(o.userData, {
              id, lado, no: nome, sistema, cor, centro, tecido: tecidoDe(sistema, id),
              posOriginal: o.position.clone(), desloc: new THREE.Vector3(),
              geoOriginal: o.geometry, geoFeminina: undefined,
            });
            registro.malhas.push(o);
          });
          // centro do sistema (referência da vista explodida)
          registro.centro = new THREE.Vector3();
          for (const m of registro.malhas) registro.centro.add(m.userData.centro);
          if (registro.malhas.length) registro.centro.divideScalar(registro.malhas.length);
          registro.grupo.add(cena);
          if (this.explosao) this._explodirSistema(registro);
          this._contarCarga(-1);
          if (this.sexo === "feminino") this._aplicarSexoNoSistema(registro);
          this.aplicarAparencia();
          if (this.op.enquadrarAoCarregar && !this.selecao && this.cargas === 0) this.enquadrar();
          ok(registro);
        },
        undefined,
        (erro) => {
          console.error(erro);
          this._contarCarga(-1);
          this.op.aoCarregar?.(`Não consegui carregar o modelo "${sistema}".`);
          ok(registro);
        },
      );
    });
    return registro.pronto;
  }

  _contarCarga(delta, sistema) {
    this.cargas = (this.cargas || 0) + delta;
    const nome = sistema ? D.sistemaPorId[sistema]?.nome || sistema : "";
    this.op.aoCarregar?.(this.cargas > 0 ? `Carregando ${nome || "modelo"}…` : null);
  }

  /** Espera os sistemas visíveis terminarem de carregar. */
  async esperar() {
    await Promise.all(Object.values(this.sistemas).map((s) => s.pronto));
  }

  /* ---------------- sexo (pelve feminina) ---------------- */

  definirSexo(sexo) {
    if (sexo === this.sexo) return;
    this.sexo = sexo;
    for (const r of Object.values(this.sistemas)) this._aplicarSexoNoSistema(r);
    this.aplicarAparencia();
    this.mostrarRotulos();
  }

  _aplicarSexoNoSistema(registro) {
    for (const m of registro.malhas) {
      const d = m.userData;
      if (this.sexo === "feminino" && d.sistema !== "tegumentar" && d.id !== "femur") {
        if (d.geoFeminina === undefined) d.geoFeminina = geometriaPelvica(m);
        m.geometry = d.geoFeminina || d.geoOriginal;
      } else m.geometry = d.geoOriginal;
      // as tampas usam a geometria antiga: refaz
      descartarTampas(m);
    }
  }

  /* ---------------- seleção e aparência ---------------- */

  /** Nós 3D de uma ficha (uma estrutura, ou as peças de um grupo/articulação). */
  _nosDaFicha(id) {
    const f = D.porId[id];
    return new Set(f?.nos?.length ? f.nos : [id]);
  }

  selecionar(id, lado = "") {
    this.selecao = id ? { id, lado, nos: this._nosDaFicha(id) } : null;
    this.aplicarAparencia();
    this.mostrarRotulos();
  }

  _estaSelecionada(d) {
    const s = this.selecao;
    if (!s || !s.nos.has(d.id)) return false;
    return !s.lado || !d.lado || s.lado === d.lado;
  }

  /** Malhas carregadas da seleção atual (ou de uma ficha). */
  malhasDaFicha(id, lado = "") {
    const nos = this._nosDaFicha(id);
    const lista = [];
    for (const r of Object.values(this.sistemas))
      for (const m of r.malhas)
        if (nos.has(m.userData.id) && (!lado || !m.userData.lado || m.userData.lado === lado)) lista.push(m);
    return lista;
  }

  aplicarAparencia() {
    const ocultas = OCULTAS_POR_SEXO[this.sexo];
    const idSel = this.selecao?.id || "";
    const verSegmentos = idSel.startsWith("segmento-") || (this.segmentos && !idSel.startsWith("lobo-"));
    const verDentro = this.pulmaoPorDentro || DENTRO_DO_PULMAO.has(idSel);
    const planos = this.corte.ativo ? this.planos : [];
    for (const [sistema, r] of Object.entries(this.sistemas)) {
      const opac = this.opacidade[sistema] || 0;
      r.grupo.visible = opac > 0;
      if (!opac) continue;
      for (const m of r.malhas) {
        const d = m.userData;
        const sel = this._estaSelecionada(d);
        let visivel = !this.escondidas.has(d.no) && !ocultas.has(d.id);
        if (this.isolar && this.selecao) visivel = visivel && sel;
        if (this.somente) visivel = visivel && this.somente.has(d.id);
        if (d.id.startsWith("segmento-")) visivel = visivel && verSegmentos;
        else if (d.id.startsWith("lobo-")) visivel = visivel && !verSegmentos;
        let alfa = opac;
        if (this.raioX && this.selecao && !sel) alfa = Math.min(alfa, 0.12);
        const veu = VEUS.has(d.id);
        if (veu) alfa = Math.min(alfa, sel ? 0.42 : 0.22);
        if (verDentro && !sel && (d.id.startsWith("lobo-") || d.id.startsWith("segmento-") || d.id === "pleura"))
          alfa = Math.min(alfa, d.id === "pleura" ? 0.06 : 0.14);
        const mat = m.material;
        m.visible = visivel;
        mat.opacity = alfa;
        // opaco <-> transparente muda o programa do shader: precisa recompilar
        if (mat.transparent !== alfa < 1) mat.needsUpdate = true;
        mat.transparent = alfa < 1;
        mat.depthWrite = alfa >= 1;
        const passando = !sel && this.passando === d.no;
        mat.emissive.copy(sel ? COR_SELECAO : passando ? COR_PASSANDO : PRETO);
        mat.emissiveIntensity = sel ? (this.realista ? 0.35 : 0.6) : passando ? 0.2 : 0;
        const temCorte = planos.length > 0;
        if ((mat.clippingPlanes?.length || 0) !== planos.length) mat.needsUpdate = true;
        mat.clippingPlanes = planos;
        mat.side = temCorte ? THREE.DoubleSide : THREE.FrontSide;
        m.raycast = visivel && alfa >= 0.2 && !veu ? THREE.Mesh.prototype.raycast : SEM_RAIO;
      }
    }
    this._atualizarTampas();
    this.pedirDesenho();
  }

  _atualizarTampas() {
    const planos = this.corte.ativo ? this.planos : [];
    for (const [sistema, r] of Object.entries(this.sistemas)) {
      const opac = this.opacidade[sistema] || 0;
      for (const m of r.malhas) {
        if (!planos.length && !m.userData.tampas) continue;
        m.updateMatrixWorld(true);
        const ligar =
          this.corte.tampas && opac > 0 && m.visible && m.material.opacity >= 0.9 && !VEUS.has(m.userData.id);
        atualizarTampas(m, planos, ligar);
      }
    }
  }

  /* ---------------- vista explodida ---------------- */

  /** Afasta as peças do centro do seu sistema (0 = montado, 1 = bem separado). */
  explodir(fator) {
    this.explosao = fator;
    for (const r of Object.values(this.sistemas)) this._explodirSistema(r);
    this._atualizarTampas();
    this.pedirDesenho();
  }

  _explodirSistema(r) {
    if (!r.centro) return;
    const f = (this.explosao || 0) * 1.2;
    for (const m of r.malhas) {
      const d = m.userData;
      d.desloc.copy(d.centro).sub(r.centro).multiplyScalar(f);
      m.position.copy(d.posOriginal).add(d.desloc);
      m.updateMatrixWorld(true);
    }
  }

  /* ---------------- captura ---------------- */

  /** Desenha e devolve a imagem atual do modelo (PNG em data URL). */
  capturar() {
    this.renderer.render(this.cena, this.camera);
    // copia para um canvas 2D e carimba a autoria no canto
    const fonte = this.renderer.domElement;
    const c = document.createElement("canvas");
    c.width = fonte.width;
    c.height = fonte.height;
    const g = c.getContext("2d");
    g.drawImage(fonte, 0, 0);
    const tam = Math.max(12, Math.round(c.width / 70));
    g.font = `600 ${tam}px system-ui, sans-serif`;
    g.textAlign = "right";
    g.textBaseline = "bottom";
    const texto = "Atlas Anatômico · © Sacimia · modelos BodyParts3D (CC BY-SA)";
    g.lineWidth = Math.max(2, tam / 5);
    g.strokeStyle = "rgba(255,255,255,0.75)";
    g.strokeText(texto, c.width - tam, c.height - tam * 0.8);
    g.fillStyle = "rgba(60,40,30,0.85)";
    g.fillText(texto, c.width - tam, c.height - tam * 0.8);
    return c.toDataURL("image/png");
  }

  /* ---------------- corte ---------------- */

  definirCorte(mudancas) {
    Object.assign(this.corte, mudancas);
    this.planos = this.corte.ativo ? criarPlanosDeCorte(this.corte) : [];
    this.aplicarAparencia();
    this.mostrarRotulos();
  }

  /* ---------------- câmera ---------------- */

  /** Enquadra malhas (ou tudo o que está visível). */
  enquadrar(malhas) {
    const caixa = new THREE.Box3();
    const lista = malhas?.length ? malhas : Object.values(this.sistemas).filter((r) => r.grupo.visible).flatMap((r) => r.malhas.filter((m) => m.visible));
    if (!lista.length) return;
    for (const m of lista) {
      m.updateWorldMatrix(true, false);
      if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
      caixa.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld));
    }
    const centro = caixa.getCenter(new THREE.Vector3());
    const raio = Math.max(caixa.getSize(new THREE.Vector3()).length() / 2, 0.03);
    const dist = raio / Math.sin(THREE.MathUtils.degToRad(this.camera.fov / 2)) * 1.05;
    const dir = this.camera.position.clone().sub(this.controles.target).normalize();
    this._voar(centro, centro.clone().add(dir.multiplyScalar(dist)));
  }

  /** Vistas padrão: anterior, posterior, direita, esquerda, superior. */
  vista(nome) {
    const alvo = this.controles.target.clone();
    const dist = this.camera.position.distanceTo(alvo);
    const dirs = {
      anterior: [0, 0, 1],
      posterior: [0, 0, -1],
      direita: [-1, 0, 0], // lado direito do corpo fica em -X
      esquerda: [1, 0, 0],
      superior: [0, 1, 0.0001],
      inferior: [0, -1, 0.0001],
    };
    const d = new THREE.Vector3(...(dirs[nome] || dirs.anterior)).normalize();
    this._voar(alvo, alvo.clone().add(d.multiplyScalar(dist)));
  }

  inicio() {
    this._voar(new THREE.Vector3(0, 0.1, 0), new THREE.Vector3(0, 0.1, 3.4));
  }

  zoom(fator) {
    const alvo = this.controles.target;
    const pos = this.camera.position.clone().sub(alvo).multiplyScalar(fator).add(alvo);
    this._voar(alvo.clone(), pos);
  }

  _voar(alvo, posicao) {
    const a0 = this.controles.target.clone();
    const p0 = this.camera.position.clone();
    const t0 = performance.now();
    const dur = 450;
    this.animacao = () => {
      const t = Math.min(1, (performance.now() - t0) / dur);
      const k = t * t * (3 - 2 * t);
      this.controles.target.lerpVectors(a0, alvo, k);
      this.camera.position.lerpVectors(p0, posicao, k);
      if (t >= 1) this.animacao = null;
    };
  }

  /* ---------------- rótulos dos acidentes ---------------- */

  /** Mostra os marcadores dos acidentes da ficha selecionada. */
  mostrarRotulos(realce = null) {
    this.rotulos.innerHTML = "";
    this.marcadores = [];
    this._malhaDosRotulos = this.selecao ? this.malhasDaFicha(this.selecao.id, this.selecao.lado)[0] : null;
    const s = this.selecao;
    if (!s || this.op.semNomes) return this.pedirDesenho();
    const ficha = D.porId[s.id];
    const pontos = D.marcadores[s.id];
    if (!ficha || !pontos) return this.pedirDesenho();
    for (const ac of ficha.acidentes || []) {
      if (!ac.marcador || !pontos[ac.marcador]) continue;
      for (const [lado, p] of Object.entries(pontos[ac.marcador])) {
        if (s.lado && lado && lado !== s.lado) continue;
        const pm = this.sexo === "feminino" ? pontoPelvico(p) : p;
        const pos = new THREE.Vector3(...pm).sub(CENTRO_DO_CORPO);
        if (this.planos.length && this.planos.some((pl) => pl.distanceToPoint(pos) < -0.002)) continue;
        const el = document.createElement("div");
        el.className = "rotulo" + (realce === ac.marcador ? " realce" : "");
        el.innerHTML = `<i></i><span></span>`;
        el.querySelector("span").textContent = ac.nome;
        el.title = ac.desc || "";
        el.addEventListener("click", () => this.op.aoClicarRotulo?.(ac));
        this.rotulos.appendChild(el);
        this.marcadores.push({ el, pos, chave: ac.marcador });
      }
    }
    this.pedirDesenho();
  }

  nomesSempre(ligado) {
    this.rotulos.classList.toggle("com-nomes", ligado);
  }

  realcarRotulo(chave) {
    for (const m of this.marcadores) m.el.classList.toggle("realce", m.chave === chave);
  }

  _posicionarRotulos() {
    if (!this.marcadores.length) return;
    const w = this.renderer.domElement.clientWidth;
    const h = this.renderer.domElement.clientHeight;
    const v = new THREE.Vector3();
    const desloc = this._malhaDosRotulos?.userData.desloc;
    for (const m of this.marcadores) {
      v.copy(m.pos);
      if (desloc) v.add(desloc);
      v.project(this.camera);
      const fora = v.z > 1 || Math.abs(v.x) > 1.05 || Math.abs(v.y) > 1.05;
      m.el.style.display = fora ? "none" : "";
      m.el.style.left = ((v.x + 1) / 2) * w + "px";
      m.el.style.top = ((1 - v.y) / 2) * h + "px";
    }
  }

  /* ---------------- fim ---------------- */

  destruir() {
    cancelAnimationFrame(this.quadro);
    this._observador?.disconnect();
    this.controles.dispose();
    for (const r of Object.values(this.sistemas))
      for (const m of r.malhas) {
        descartarTampas(m);
        m.material.dispose();
        m.userData.geoOriginal?.dispose();
        m.userData.geoFeminina?.dispose?.();
      }
    this.renderer.dispose();
    this.renderer.forceContextLoss?.();
    this.renderer.domElement.remove();
    this.rotulos.remove();
    this.dica.remove();
  }
}
