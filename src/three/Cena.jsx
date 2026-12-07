// Cena 3D reutilizável: canvas, luzes, câmera orbital, cliques e enquadramentos.
//
// Os modelos entram como children (normalmente <SistemaModelo />).

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { CameraControls } from "@react-three/drei";
import { EffectComposer, N8AO } from "@react-three/postprocessing";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { CENTRO_DO_CORPO } from "../lib/modelos";
import { RotulosContext, AtualizadorDeRotulos, CamadaDeRotulos } from "./rotulos";
import { captura } from "./captura";
import { useAtlas } from "../store/useAtlas";
import { qualidadeEfetiva } from "../lib/desempenho";
import { nosDaFicha } from "../data/estruturas";
import { EIXOS, ROTULOS_DOS_EIXOS, classificarVista, direcoesNaTela } from "./orientacao";

const DIST = 3.3;

/** Posições da câmera para as vistas anatômicas padronizadas (alvo no centro do corpo). */
export const VISTAS = {
  anterior: { nome: "Anterior", pos: [0, 0.15, DIST] },
  posterior: { nome: "Posterior", pos: [0, 0.15, -DIST] },
  "lateral-direita": { nome: "Lateral direita", pos: [-DIST, 0.15, 0] },
  "lateral-esquerda": { nome: "Lateral esquerda", pos: [DIST, 0.15, 0] },
  superior: { nome: "Superior", pos: [0, DIST, 0.001] },
  inferior: { nome: "Inferior", pos: [0, -DIST, 0.001] },
};

const D2 = DIST * 0.7071;

/** Vistas oblíquas, usadas pelas fichas (não aparecem nos botões do atlas). */
export const VISTAS_OBLIQUAS = {
  "anterolateral-direita": [-D2, 0.15, D2],
  "anterolateral-esquerda": [D2, 0.15, D2],
  "posterolateral-direita": [-D2, 0.15, -D2],
  "posterolateral-esquerda": [D2, 0.15, -D2],
};

function posicaoDaVista(nome) {
  return VISTAS[nome]?.pos || VISTAS_OBLIQUAS[nome] || VISTAS.anterior.pos;
}

/** Ilumina a cena com um ambiente de estúdio (reflexos suaves, sem baixar nada). */
function criarAmbiente(gl) {
  const pmrem = new THREE.PMREMGenerator(gl);
  const textura = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  return textura;
}

function definirAmbiente(scene, textura, intensidade) {
  scene.environment = textura;
  scene.environmentIntensity = intensidade;
}

function AmbienteRealista() {
  const { gl, scene, invalidate } = useThree();
  useEffect(() => {
    const textura = criarAmbiente(gl);
    definirAmbiente(scene, textura, 0.2);
    invalidate();
    return () => {
      definirAmbiente(scene, null, 1);
      textura.dispose();
    };
  }, [gl, scene, invalidate]);
  return null;
}

/** Coloca um rótulo da bússola (elemento do DOM) na posição projetada. */
function posicionarEixo(el, x, y, frente) {
  el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
  // apontando para o observador (ou para longe): some, para não cobrir o centro
  el.style.opacity = Math.abs(frente) > 0.88 ? "0" : String(1 - Math.abs(frente) * 0.8);
  el.style.zIndex = frente > 0 ? "2" : "1";
}

/** Controla a câmera: vistas, enquadramento da seleção e posição inicial. */
function ControleCamera({
  vista,
  foco,
  inicial,
  girar,
  acoesRef,
  bussolaRef,
  aoMudarOrientacao,
}) {
  const controles = useRef(null);
  const { scene, camera } = useThree();
  // último enquadramento feito (repetido pelo botão "enquadrar")
  const ultimoEnquadramento = useRef(null);

  // ações dos botões de zoom (ficam fora do Canvas)
  useEffect(() => {
    if (!acoesRef) return;
    const c = () => controles.current;
    acoesRef.current = {
      aproximar: () => c()?.dollyTo(c().distance * 0.7, true),
      afastar: () => c()?.dollyTo(c().distance / 0.7, true),
      enquadrar: () => ultimoEnquadramento.current?.(),
      /** Gira em graus: azimute (em torno do eixo vertical) e inclinação. */
      girar: (azimute, polar = 0) =>
        c()?.rotate(
          THREE.MathUtils.degToRad(azimute),
          THREE.MathUtils.degToRad(polar),
          true,
        ),
      /** Passa a girar em torno de um ponto (coordenadas do mundo). */
      centrarEm: (p) => c()?.setOrbitPoint(p.x, p.y, p.z),
    };
    return () => {
      acoesRef.current = null;
    };
  }, [acoesRef]);

  // posição inicial
  useEffect(() => {
    const c = controles.current;
    if (!c) return;
    if (inicial?.caixa) return; // o enquadramento por foco cuida disso
    const p = posicaoDaVista(inicial?.vista || "anterior");
    c.setLookAt(p[0], p[1], p[2], 0, 0, 0, false);
    ultimoEnquadramento.current = () => c.setLookAt(p[0], p[1], p[2], 0, 0, 0, true);
  }, [inicial]);

  // vistas padronizadas
  useEffect(() => {
    const c = controles.current;
    if (!c || !vista) return;
    const p = posicaoDaVista(vista.nome);
    c.setLookAt(p[0], p[1], p[2], 0, 0, 0, true);
    ultimoEnquadramento.current = () => c.setLookAt(p[0], p[1], p[2], 0, 0, 0, true);
  }, [vista]);

  // enquadra as malhas da estrutura em foco
  useEffect(() => {
    const c = controles.current;
    if (!c || !foco) return;
    // tenta a cada 200 ms até a malha existir (o modelo pode estar carregando)
    let tentativas = 0;
    let id;
    // livrinho: foco.vista põe a câmera na vista pedida, sem animação
    if (foco.vista) {
      const p = posicaoDaVista(foco.vista);
      c.setLookAt(p[0], p[1], p[2], 0, 0, 0, false);
    }
    const tentar = () => {
      const caixa = new THREE.Box3();
      let soNervos = true;
      scene.traverse((o) => {
        if (!o.isMesh || !o.visible) return;
        const d = o.userData;
        const alvo = foco.sistema
          ? d.sistema === foco.sistema
          : foco.ids
            ? foco.ids.includes(d.id)
            : (d.id === foco.id || nosDaFicha(foco.id).includes(d.id)) &&
              (!foco.lado || foco.lado === d.lado);
        if (alvo) {
          // só a própria peça (os filhos podem ser tampas de corte, enormes)
          if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
          o.updateWorldMatrix(true, false); // a peça pode ter acabado de carregar
          caixa.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld));
          if (d.sistema !== "nervoso") soNervos = false;
        }
      });
      if (!caixa.isEmpty()) {
        // esfera envolvente: diferente de fitToBox, fitToSphere mantém o ângulo
        // atual da câmera (não "salta" para o eixo mais próximo), então as vistas
        // oblíquas das fichas e a rotação feita pelo usuário são preservadas
        const esfera = caixa.getBoundingSphere(new THREE.Sphere());
        // nervos finos (raízes, ramos curtos) pedem um pouco de contexto em volta
        esfera.radius =
          foco.raioFixo || // livrinho: corte transversal enquadra a fatia, não a peça inteira
          Math.max(foco.raioMinimo || (soNervos ? 0.07 : 0.01), esfera.radius * 1.08);
        c.fitToSphere(esfera, !foco.semTransicao);
        ultimoEnquadramento.current = () => c.fitToSphere(esfera, true);
        // sem transição, aplica a câmera já (com frameloop "demand" não há quadro garantido)
        if (foco.semTransicao) c.update(0);
        foco.aoEnquadrar?.(true, esfera.center.clone(), caixa.clone());
      } else if (tentativas++ < (foco.tentativas || 40)) {
        id = setTimeout(tentar, 200);
      } else foco.aoEnquadrar?.(false);
    };
    id = setTimeout(tentar, 30);
    return () => clearTimeout(id);
  }, [foco, scene]);

  // rotação lenta (capa), interrompida quando o usuário mexe na câmera
  const girando = useRef(girar);
  useEffect(() => {
    const c = controles.current;
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    girando.current = girar && !reduzido;
    if (!c) return;
    const parar = () => (girando.current = false);
    c.addEventListener("controlstart", parar);
    return () => c.removeEventListener("controlstart", parar);
  }, [girar]);

  // orientação: nome da vista atual e bússola (só recalcula quando a câmera anda)
  const ultimaOrientacao = useRef("");
  const alvo = useMemo(() => new THREE.Vector3(), []);
  const direcao = useMemo(() => new THREE.Vector3(), []);
  const inversa = useMemo(() => new THREE.Quaternion(), []);
  const eixoNaCamera = useMemo(() => new THREE.Vector3(), []);

  useFrame((estado, delta) => {
    const c = controles.current;
    if (girando.current && c) {
      c.azimuthAngle += delta * 0.18;
      estado.invalidate();
    }
    if (!c) return;

    // bússola: projeta os eixos anatômicos no plano da tela
    const elementos = bussolaRef?.current;
    if (elementos) {
      inversa.copy(camera.quaternion).invert();
      for (const [nome, eixo] of Object.entries(EIXOS)) {
        const el = elementos[nome];
        if (!el) continue;
        eixoNaCamera.copy(eixo).applyQuaternion(inversa);
        const x = eixoNaCamera.x * 30;
        const y = -eixoNaCamera.y * 30;
        // eixos que apontam para o observador ou para longe ficam discretos
        const frente = eixoNaCamera.z;
        posicionarEixo(el, x, y, frente);
      }
    }

    if (!aoMudarOrientacao) return;
    c.getTarget(alvo);
    direcao.copy(camera.position).sub(alvo).normalize();
    const vistaAtual = classificarVista(direcao);
    const tela = direcoesNaTela(camera);
    const chave = `${vistaAtual.nome}|${tela.esquerda}|${tela.cima}`;
    if (chave !== ultimaOrientacao.current) {
      ultimaOrientacao.current = chave;
      aoMudarOrientacao({ ...vistaAtual, ...tela });
    }
  });

  return (
    <CameraControls
      ref={controles}
      makeDefault
      minDistance={0.03}
      maxDistance={8}
      dollySpeed={0.6}
      smoothTime={0.35}
    />
  );
}

export default function Cena({
  children,
  vista = null, // { nome, t }
  foco = null, // { id, lado, t }
  vistaInicial = "anterior",
  aoSelecionar, // (userData | null) => void
  aoPassar, // ({ dados, x, y } | null) => void
  girar = false, // rotação lenta automática (capa)
  principal = false, // cena usada por "Salvar imagem"
  zoom = !girar, // botões de zoom e rotação no canto da cena
  ao = false, // oclusão de ambiente (sombras de contato entre as peças)
  bussola = !girar, // indicador de orientação (vista atual e eixos)
  aoMudarOrientacao, // ({ chave, nome, esquerda, direita, cima }) => void
  className = "",
}) {
  const qualidade = qualidadeEfetiva(useAtlas((s) => s.qualidade));
  const realista = useAtlas((s) => s.realismo);
  const inicioDoToque = useRef([0, 0]);
  const deslocamento = CENTRO_DO_CORPO.map((v) => -v);
  const inicial = useMemo(() => ({ vista: vistaInicial }), [vistaInicial]);
  const acoesRef = useRef(null);
  const toqueRef = useRef(null); // "toque e segure" no celular
  const apagarRef = useRef(null);
  const bussolaRef = useRef({});
  const [orientacao, setOrientacao] = useState(null);
  const mudarOrientacao = useCallback(
    (o) => {
      setOrientacao(o);
      aoMudarOrientacao?.(o);
    },
    [aoMudarOrientacao],
  );

  // teclado na cena principal: setas giram, + e − aproximam
  useEffect(() => {
    if (!principal) return;
    const aoTeclar = (e) => {
      if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.ctrlKey || e.metaKey)
        return;
      const a = acoesRef.current;
      if (!a) return;
      const passo = e.shiftKey ? 45 : 15;
      const mapa = {
        ArrowLeft: () => a.girar(-passo),
        ArrowRight: () => a.girar(passo),
        ArrowUp: () => a.girar(0, -passo),
        ArrowDown: () => a.girar(0, passo),
        "+": a.aproximar,
        "=": a.aproximar,
        "-": a.afastar,
      };
      if (mapa[e.key]) {
        e.preventDefault();
        mapa[e.key]();
      }
    };
    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, [principal]);

  // rótulos registrados por cada <SistemaModelo />: sistema -> lista
  const [rotulosPorSistema, setRotulosPorSistema] = useState({});
  const elementosDosRotulos = useRef(new Map());
  const registrar = useCallback(
    (sistema, lista) => setRotulosPorSistema((r) => ({ ...r, [sistema]: lista })),
    [],
  );
  const contextoRotulos = useMemo(
    () => ({ registrar, elementos: elementosDosRotulos }),
    [registrar],
  );
  const rotulos = useMemo(
    () => Object.values(rotulosPorSistema).flat(),
    [rotulosPorSistema],
  );

  // Se a placa de vídeo ficar sem memória, o navegador derruba o WebGL e a cena
  // fica branca. Aqui a cena é recriada sozinha e passa para a qualidade leve.
  const [geracao, setGeracao] = useState(0);
  const [reiniciando, setReiniciando] = useState(false);
  const aoPerderContexto = useCallback((e) => {
    e.preventDefault();
    setReiniciando(true);
    useAtlas.getState().definirQualidade?.("leve");
    setTimeout(() => {
      setGeracao((g) => g + 1);
      setReiniciando(false);
    }, 900);
  }, []);

  return (
    <div
      className={"cena " + className}
      onPointerDown={(e) => (inicioDoToque.current = [e.clientX, e.clientY])}
    >
      {reiniciando && (
        <div className="cena-aviso" role="status">
          O 3D ficou sem memória e está sendo reiniciado na qualidade leve…
        </div>
      )}
      <Canvas
        key={geracao}
        frameloop="demand"
        dpr={qualidade === "leve" ? 1 : [1, 1.75]}
        camera={{ fov: 32, near: 0.01, far: 50, position: [0, 0.15, DIST] }}
        gl={{
          antialias: true,
          localClippingEnabled: true,
          stencil: true, // tampas de corte
          powerPreference: "high-performance",
        }}
        onCreated={({ gl, scene, camera }) => {
          gl.localClippingEnabled = true;
          gl.domElement.addEventListener("webglcontextlost", aoPerderContexto, {
            once: true,
          });
          if (principal) Object.assign(captura, { gl, scene, camera });
          if (import.meta.env.DEV && principal) window.__cena = { gl, scene, camera };
        }}
        onPointerMissed={(e) => {
          const [x, y] = inicioDoToque.current;
          const arrastou = Math.hypot(e.clientX - x, e.clientY - y) > 5;
          if (e.type === "click" && !arrastou) aoSelecionar?.(null);
        }}
      >
        {realista ? (
          <>
            {/* luz de estúdio: principal quente, preenchimento frio e contraluz */}
            <AmbienteRealista />
            <hemisphereLight args={["#fff6ea", "#4a3c32", 0.3]} />
            <directionalLight position={[2.2, 3, 3.5]} intensity={1.7} color="#fff1e0" />
            <directionalLight
              position={[-3, 1.2, 1.5]}
              intensity={0.55}
              color="#dfe8ff"
            />
            <directionalLight position={[0.5, 2, -3.5]} intensity={1.6} color="#fff8f0" />
          </>
        ) : (
          <>
            <hemisphereLight args={["#fffaf0", "#6b5e50", 0.9]} />
            <directionalLight position={[2, 3, 4]} intensity={1.6} />
            <directionalLight position={[-3, 1, -2]} intensity={0.6} color="#dfe8ff" />
            <directionalLight position={[0, -3, 1]} intensity={0.25} />
          </>
        )}

        <group
          position={deslocamento}
          onClick={(e) => {
            if (e.delta > 5) return; // foi um arrasto, não um clique
            e.stopPropagation();
            aoSelecionar?.(e.object.userData);
          }}
          onPointerMove={(e) => {
            e.stopPropagation();
            const tipo = e.nativeEvent?.pointerType;
            if (tipo === "touch") {
              // dedo andou: é um giro do modelo, não um "toque e segure"
              const t = toqueRef.current;
              if (t && Math.hypot(e.clientX - t.x, e.clientY - t.y) > 10) {
                clearTimeout(t.timer);
                toqueRef.current = null;
              }
              return;
            }
            aoPassar?.({ dados: e.object.userData, x: e.clientX, y: e.clientY });
          }}
          onPointerDown={(e) => {
            if (e.nativeEvent?.pointerType !== "touch" || !aoPassar) return;
            // celular: tocar e segurar sobre uma peça mostra o nome dela
            clearTimeout(toqueRef.current?.timer);
            const dados = e.object.userData;
            const x = e.clientX;
            const y = e.clientY;
            toqueRef.current = {
              x,
              y,
              timer: setTimeout(() => {
                aoPassar({ dados, x, y, toque: true });
                navigator.vibrate?.(15);
                clearTimeout(apagarRef.current);
                apagarRef.current = setTimeout(() => aoPassar(null), 2500);
              }, 420),
            };
          }}
          onPointerUp={() => {
            clearTimeout(toqueRef.current?.timer);
            toqueRef.current = null;
          }}
          onPointerOut={(e) => {
            if (e.nativeEvent?.pointerType !== "touch") aoPassar?.(null);
          }}
          onDoubleClick={(e) => {
            // duplo clique: a rotação passa a ser em torno do ponto clicado
            e.stopPropagation();
            acoesRef.current?.centrarEm(e.point);
          }}
        >
          <RotulosContext.Provider value={contextoRotulos}>
            <Suspense fallback={null}>{children}</Suspense>
          </RotulosContext.Provider>
        </group>

        <ControleCamera
          vista={vista}
          foco={foco}
          inicial={inicial}
          girar={girar}
          acoesRef={acoesRef}
          bussolaRef={bussola ? bussolaRef : null}
          aoMudarOrientacao={bussola || aoMudarOrientacao ? mudarOrientacao : null}
        />
        <AtualizadorDeRotulos rotulos={rotulos} elementos={elementosDosRotulos} />
        {/* o compositor fica montado e só é ligado/desligado: desmontá-lo no meio
            da cena deixava a tela em branco até a câmera se mexer */}
        {realista && qualidade !== "leve" && (
          <EffectComposer multisampling={4} enabled={ao}>
            {/* raio e queda em metros: sombras de contato de poucos centímetros */}
            <N8AO
              aoRadius={0.06}
              distanceFalloff={0.8}
              intensity={3.5}
              quality="medium"
              halfRes
            />
          </EffectComposer>
        )}
      </Canvas>
      <CamadaDeRotulos rotulos={rotulos} elementos={elementosDosRotulos} />
      {bussola && (
        <div className="bussola" aria-live="polite">
          <div className="bussola-rosa" aria-hidden="true">
            <span className="bussola-centro" />
            {Object.keys(EIXOS).map((nome) => (
              <span
                key={nome}
                className={"bussola-eixo " + nome}
                ref={(el) => {
                  if (el) bussolaRef.current[nome] = el;
                  else delete bussolaRef.current[nome];
                }}
              >
                {ROTULOS_DOS_EIXOS[nome]}
              </span>
            ))}
          </div>
          {orientacao && (
            <div className="bussola-nome">
              <small>Vista</small>
              {orientacao.nome}
            </div>
          )}
        </div>
      )}
      {zoom && (
        <div className="botoes-zoom" role="group" aria-label="Zoom e rotação">
          <button
            type="button"
            title="Girar para a esquerda (←)"
            aria-label="Girar para a esquerda"
            onClick={() => acoesRef.current?.girar(-45)}
          >
            ⟲
          </button>
          <button
            type="button"
            title="Girar para a direita (→)"
            aria-label="Girar para a direita"
            onClick={() => acoesRef.current?.girar(45)}
          >
            ⟳
          </button>
          <button
            type="button"
            title="Aproximar"
            aria-label="Aproximar"
            onClick={() => acoesRef.current?.aproximar()}
          >
            +
          </button>
          <button
            type="button"
            title="Afastar"
            aria-label="Afastar"
            onClick={() => acoesRef.current?.afastar()}
          >
            −
          </button>
          <button
            type="button"
            title="Enquadrar de novo"
            aria-label="Enquadrar de novo"
            onClick={() => acoesRef.current?.enquadrar()}
          >
            ⤢
          </button>
        </div>
      )}
    </div>
  );
}

export { criarPlanosDeCorte, NIVEIS, posicaoTransversal } from "./tampas";
