// Néfron em ação: o filtrado sai do glomérulo e percorre o túbulo. Cada
// partícula (água, Na⁺, glicose, ureia) é reabsorvida no segmento certo, na
// proporção fisiológica; H⁺ e K⁺ são secretados. ADH, aldosterona e glicemia
// mudam o que chega à urina. O desenho é SVG; as partículas são desenhadas num
// canvas por cima, a cada quadro, sem re-renderizar o React (leve em
// computadores modestos).

import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";

const LARGURA = 620;
const ALTURA = 720;

// trajeto do túbulo (coordenadas do desenho)
const SEGMENTOS = [
  {
    id: "tcp",
    nome: "Túbulo contorcido proximal",
    pts: [
      [196, 142],
      [232, 112],
      [268, 140],
      [236, 172],
      [272, 198],
      [304, 168],
      [326, 204],
      [330, 262],
    ],
    largura: 9,
    cor: "#d98c6a",
    texto:
      "Reabsorve a maior parte do filtrado: cerca de 65% da água e do Na⁺, toda a glicose e os aminoácidos, bicarbonato e metade da ureia. Epitélio com borda em escova e muitas mitocôndrias.",
    transporte:
      "SGLT2 (glicose com Na⁺) e SGLT1; trocador Na⁺/H⁺ (NHE3); Na⁺/K⁺-ATPase na membrana basolateral; aquaporina-1. Secreta H⁺ e ácidos orgânicos (penicilina, diuréticos).",
    farmaco:
      "Inibidores de SGLT2 (dapagliflozina): glicosúria proposital no diabetes tipo 2. Acetazolamida age aqui (anidrase carbônica).",
  },
  {
    id: "descendente",
    nome: "Ramo descendente da alça de Henle",
    pts: [
      [330, 262],
      [334, 420],
      [338, 600],
      [344, 640],
    ],
    largura: 5,
    cor: "#e2b07a",
    texto:
      "Permeável à água e pouco ao sal. A água sai para o interstício cada vez mais concentrado da medula, e o filtrado vai ficando hiperosmótico até a curva da alça.",
    transporte: "Aquaporina-1 abundante; quase sem transporte ativo de sal.",
    farmaco: "Sem alvo de diurético importante.",
  },
  {
    id: "ascendente",
    nome: "Ramo ascendente da alça de Henle",
    pts: [
      [344, 640],
      [356, 652],
      [366, 640],
      [370, 520],
      [374, 400],
      [378, 262],
    ],
    largura: 7,
    cor: "#c9a24f",
    texto:
      "Impermeável à água, bombeia sal para fora: cerca de 25% do Na⁺. É o 'segmento diluidor' e cria o gradiente de concentração da medula (multiplicador de contracorrente). O filtrado sai daqui hiposmótico (cerca de 100 mOsm/L).",
    transporte:
      "Cotransportador Na⁺-K⁺-2Cl⁻ (NKCC2) na porção espessa; reabsorve Ca²⁺ e Mg²⁺ pela via paracelular.",
    farmaco: "Furosemida bloqueia o NKCC2: diurético de alça, o mais potente.",
  },
  {
    id: "tcd",
    nome: "Túbulo contorcido distal",
    pts: [
      [378, 262],
      [372, 232],
      [330, 222],
      [300, 232],
      [262, 214],
      [292, 186],
      [350, 190],
      [404, 206],
      [446, 232],
      [478, 236],
    ],
    largura: 7,
    cor: "#9bb36a",
    texto:
      "Encosta no polo vascular do próprio glomérulo: a mácula densa sente o NaCl e ajusta o fluxo da arteríola aferente e a liberação de renina (aparelho justaglomerular). Reabsorve cerca de 5% do Na⁺ e regula o Ca²⁺.",
    transporte: "Cotransportador Na⁺-Cl⁻ (NCC); canais de Ca²⁺ sob controle do PTH.",
    farmaco: "Tiazídicos (hidroclorotiazida) bloqueiam o NCC.",
  },
  {
    id: "coletor",
    nome: "Ducto coletor",
    pts: [
      [478, 236],
      [492, 236],
      [496, 420],
      [500, 600],
      [504, 690],
    ],
    largura: 10,
    cor: "#6f9cc4",
    texto:
      "Ajuste fino. Com ADH, a aquaporina-2 é inserida e a água sai para a medula concentrada: urina concentrada (até 1200 mOsm/L). Sem ADH, a urina sai diluída. A aldosterona aumenta a reabsorção de Na⁺ e a secreção de K⁺; as células intercaladas secretam H⁺.",
    transporte:
      "Aquaporina-2 (ADH, receptor V2); ENaC e ROMK nas células principais (aldosterona); H⁺-ATPase nas intercaladas; transportadores de ureia na medula interna.",
    farmaco:
      "Espironolactona (antagonista da aldosterona) e amilorida (bloqueia ENaC): diuréticos poupadores de K⁺.",
  },
];

const CORPUSCULO = {
  id: "corpusculo",
  nome: "Corpúsculo renal (glomérulo e cápsula de Bowman)",
  texto:
    "O sangue chega pela arteríola aferente, passa pelos capilares glomerulares e sai pela eferente, mais estreita, o que mantém a pressão alta. Cerca de 20% do plasma é filtrado: água e pequenos solutos passam; células e proteínas grandes ficam. A taxa de filtração glomerular (TFG) normal é cerca de 125 mL/min (180 L/dia).",
  transporte:
    "Barreira de filtração: endotélio fenestrado, membrana basal e fendas entre os pedicelos dos podócitos.",
  farmaco:
    "Inibidores da ECA e BRA dilatam a eferente e reduzem a pressão glomerular (protegem o rim no diabetes).",
};

// tipos de partícula
const TIPOS = {
  agua: { nome: "Água", cor: "#3d8fd6", raio: 2.3 },
  na: { nome: "Na⁺", cor: "#e3b23c", raio: 2.6 },
  glicose: { nome: "Glicose", cor: "#4caf50", raio: 2.8 },
  ureia: { nome: "Ureia", cor: "#9b59b6", raio: 2.5 },
  hk: { nome: "H⁺ / K⁺ (secretados)", cor: "#e04848", raio: 2.4 },
};

/**
 * Fração do que ENTRA em cada segmento que é reabsorvida nele.
 * Depende de ADH (0–1), aldosterona (0–1) e glicemia alta.
 */
function regras(adh, aldo, glicemiaAlta) {
  return {
    agua: {
      tcp: 0.65,
      descendente: 0.43,
      ascendente: 0,
      tcd: 0.25,
      coletor: 0.1 + 0.88 * adh,
    },
    na: {
      tcp: 0.65,
      descendente: 0,
      ascendente: 0.72,
      tcd: 0.5,
      coletor: 0.3 + 0.6 * aldo,
    },
    glicose: {
      tcp: glicemiaAlta ? 0.6 : 1,
      descendente: 0,
      ascendente: 0,
      tcd: 0,
      coletor: 0,
    },
    ureia: { tcp: 0.5, descendente: 0, ascendente: 0, tcd: 0, coletor: 0.15 + 0.5 * adh },
    hk: { tcp: 0, descendente: 0, ascendente: 0, tcd: 0, coletor: 0 },
  };
}

/** Trajeto contínuo: lista de pontos com o segmento de cada trecho. */
function montarTrajeto() {
  const pts = [];
  const seg = [];
  for (const [k, s] of SEGMENTOS.entries()) {
    for (const [i, p] of s.pts.entries()) {
      if (k > 0 && i === 0) continue;
      pts.push(p);
      seg.push(k);
    }
  }
  const comp = [0];
  for (let i = 1; i < pts.length; i++)
    comp.push(
      comp[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]),
    );
  // início e fim de cada segmento (em comprimento ao longo do trajeto)
  const limites = SEGMENTOS.map((_, k) => {
    const idx = seg.map((s, i) => (s === k ? i : -1)).filter((i) => i >= 0);
    const ini = k === 0 ? 0 : comp[idx[0] - 1];
    return [ini, comp[idx[idx.length - 1]]];
  });
  return { pts, comp, limites, total: comp[comp.length - 1] };
}

function pontoEm(traj, d) {
  const { pts, comp } = traj;
  let i = 1;
  while (i < comp.length - 1 && comp[i] < d) i++;
  const t = (d - comp[i - 1]) / (comp[i] - comp[i - 1] || 1);
  const a = pts[i - 1];
  const b = pts[i];
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, b[0] - a[0], b[1] - a[1]];
}

function sortearTipo(r) {
  // composição do filtrado (proporções visuais, não molares)
  if (r < 0.52) return "agua";
  if (r < 0.78) return "na";
  if (r < 0.9) return "glicose";
  return "ureia";
}

/** Para cada partícula nova: onde (se) ela será reabsorvida. */
function destino(tipo, R, traj) {
  for (const [k, s] of SEGMENTOS.entries()) {
    const p = R[tipo][s.id] || 0;
    if (Math.random() < p) {
      const [a, b] = traj.limites[k];
      return a + (b - a) * (0.15 + Math.random() * 0.75);
    }
  }
  return Infinity; // vai para a urina
}

function avancar(est, dt, R, traj, velocidade, contagem) {
  const v = 70 * velocidade;
  // filtração: novas partículas saem do glomérulo
  est.acumulado += dt * 16 * velocidade;
  while (est.acumulado > 1) {
    est.acumulado -= 1;
    const tipo = sortearTipo(Math.random());
    est.particulas.push({
      tipo,
      d: -Math.random() * 30,
      sai: destino(tipo, R, traj),
      fora: 0,
      lado: Math.random() < 0.5 ? -1 : 1,
    });
  }
  // secreção de H⁺/K⁺ no TCP e no ducto coletor
  est.secrecao += dt * 2.2 * velocidade;
  while (est.secrecao > 1) {
    est.secrecao -= 1;
    const k = Math.random() < 0.4 ? 0 : 4;
    const [a, b] = traj.limites[k];
    est.particulas.push({
      tipo: "hk",
      d: a + (b - a) * Math.random(),
      sai: Infinity,
      fora: -1,
      lado: 1,
    });
  }
  const vivos = [];
  for (const p of est.particulas) {
    if (p.fora > 0) {
      p.fora += dt * 1.6 * velocidade; // saindo do túbulo para o capilar
      if (p.fora < 1) vivos.push(p);
      continue;
    }
    if (p.fora < 0) p.fora = Math.min(0, p.fora + dt * 2 * velocidade); // entrando (secreção)
    p.d += v * dt;
    if (p.d >= p.sai) {
      p.fora = 0.001;
      contagem.reabsorvidas[p.tipo] = (contagem.reabsorvidas[p.tipo] || 0) + 1;
      vivos.push(p);
      continue;
    }
    if (p.d >= traj.total) {
      contagem.urina[p.tipo] = (contagem.urina[p.tipo] || 0) + 1;
      continue;
    }
    vivos.push(p);
  }
  est.particulas = vivos;
}

function desenhar(ctx, est, traj, escala) {
  ctx.setTransform(escala, 0, 0, escala, 0, 0);
  ctx.clearRect(0, 0, LARGURA, ALTURA);
  for (const p of est.particulas) {
    const t = TIPOS[p.tipo];
    let x;
    let y;
    let alfa = 1;
    if (p.d < 0) {
      // ainda no espaço de Bowman
      const ang = (p.d / 30) * Math.PI * 2 + p.lado;
      x = 150 + Math.cos(ang) * 26;
      y = 122 + Math.sin(ang) * 26;
    } else {
      const [px, py, dx, dy] = pontoEm(traj, Math.min(p.d, traj.total));
      const n = Math.hypot(dx, dy) || 1;
      const nx = -dy / n;
      const ny = dx / n;
      const desvio = p.fora > 0 ? p.fora * 26 : p.fora < 0 ? -p.fora * 26 : 0;
      const jitter = ((p.d * 7.3) % 5) - 2.5;
      x = px + nx * (jitter + desvio * p.lado);
      y = py + ny * (jitter + desvio * p.lado);
      if (p.fora > 0) alfa = 1 - p.fora;
    }
    ctx.globalAlpha = alfa;
    ctx.fillStyle = t.cor;
    ctx.beginPath();
    ctx.arc(x, y, t.raio, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export default function Nefron() {
  const [adh, setAdh] = useState(0.6);
  const [aldo, setAldo] = useState(0.5);
  const [glicemiaAlta, setGlicemiaAlta] = useState(false);
  const [velocidade, setVelocidade] = useState(1);
  const [pausado, setPausado] = useState(false);
  const [escolhido, setEscolhido] = useState("tcp");
  const [urina, setUrina] = useState({});
  const canvas = useRef(null);
  const caixa = useRef(null);
  const config = useRef({});
  const traj = useMemo(() => montarTrajeto(), []);

  useEffect(() => {
    config.current = { R: regras(adh, aldo, glicemiaAlta), velocidade, pausado };
  }, [adh, aldo, glicemiaAlta, velocidade, pausado]);

  useEffect(() => {
    const est = { particulas: [], acumulado: 0, secrecao: 0 };
    const contagem = { urina: {}, reabsorvidas: {} };
    let ultimo = performance.now();
    let id;
    let quadro = 0;
    const laco = (agora) => {
      const dt = Math.min(0.05, (agora - ultimo) / 1000);
      ultimo = agora;
      const c = canvas.current;
      const { R, velocidade: vel, pausado: parado } = config.current;
      if (c && R && !parado) {
        avancar(est, dt, R, traj, vel, contagem);
        const largura = caixa.current?.clientWidth || LARGURA;
        const escala = (largura / LARGURA) * (window.devicePixelRatio || 1);
        if (c.width !== Math.round(LARGURA * escala)) {
          c.width = Math.round(LARGURA * escala);
          c.height = Math.round(ALTURA * escala);
        }
        desenhar(c.getContext("2d"), est, traj, escala);
        if (++quadro % 30 === 0) setUrina({ ...contagem.urina });
      }
      id = requestAnimationFrame(laco);
    };
    id = requestAnimationFrame(laco);
    return () => cancelAnimationFrame(id);
  }, [traj]);

  // números fisiológicos aproximados a partir das regras
  const R = regras(adh, aldo, glicemiaAlta);
  const restante = (tipo) =>
    SEGMENTOS.reduce((f, s) => f * (1 - (R[tipo][s.id] || 0)), 1);
  const fluxo = 125 * restante("agua");
  const osm = Math.round(80 + 1120 * adh);
  const naExcretado = restante("na") * 100;
  const info =
    escolhido === "corpusculo" ? CORPUSCULO : SEGMENTOS.find((s) => s.id === escolhido);
  const totalUrina = Object.values(urina).reduce((a, b) => a + b, 0) || 1;

  return (
    <main className="pagina nefron">
      <div className="prancha-topo">
        <div className="prancha-num">Animação · Sistema urinário</div>
        <h1>Néfron em ação</h1>
        <p className="mut" style={{ margin: 0 }}>
          Do glomérulo ao ducto coletor: o que é filtrado, reabsorvido e secretado em cada
          parte do túbulo. Clique num segmento para ver os transportadores e os remédios
          que agem nele.
        </p>
      </div>

      <div className="nefron-grade">
        <figure className="nefron-figura" ref={caixa}>
          <svg
            viewBox={`0 0 ${LARGURA} ${ALTURA}`}
            role="img"
            aria-label="Esquema de um néfron"
          >
            <defs>
              <linearGradient id="nefron-medula" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#f6efe2" />
                <stop offset="0.4" stopColor="#f3e2c8" />
                <stop offset="1" stopColor="#e7bf95" />
              </linearGradient>
            </defs>
            <rect x="0" y="0" width={LARGURA} height="300" fill="#f7f1e6" />
            <rect
              x="0"
              y="300"
              width={LARGURA}
              height={ALTURA - 300}
              fill="url(#nefron-medula)"
            />
            <text x="12" y="22" className="nefron-zona">
              Córtex
            </text>
            <text x="12" y="322" className="nefron-zona">
              Medula externa
            </text>
            <text x="12" y="470" className="nefron-zona">
              Medula interna
            </text>
            {[
              [282, "300"],
              [420, "600"],
              [540, "900"],
              [660, "1200"],
            ].map(([y, v]) => (
              <text
                key={y}
                x={LARGURA - 12}
                y={y}
                textAnchor="end"
                className="nefron-osm"
              >
                {v} mOsm/L
              </text>
            ))}
            {/* arteríolas e glomérulo */}
            <path d="M40 70 C 90 80, 110 96, 132 108" className="nefron-arteriola" />
            <path
              d="M132 136 C 110 150, 90 162, 46 176"
              className="nefron-arteriola efe"
            />
            <text x="34" y="62" className="nefron-rot">
              arteríola aferente
            </text>
            <text x="30" y="194" className="nefron-rot">
              arteríola eferente
            </text>
            <g
              onClick={() => setEscolhido("corpusculo")}
              className={"nefron-clicavel" + (escolhido === "corpusculo" ? " on" : "")}
            >
              <circle cx="150" cy="122" r="44" className="nefron-bowman" />
              {[0, 1, 2, 3, 4, 5].map((k) => (
                <circle
                  key={k}
                  cx={150 + Math.cos(k * 1.05) * 12}
                  cy={122 + Math.sin(k * 1.05) * 12}
                  r="9"
                  className="nefron-glomerulo"
                />
              ))}
            </g>
            <text x="108" y="182" className="nefron-rot">
              glomérulo
            </text>
            {/* túbulo */}
            {SEGMENTOS.map((s) => (
              <g
                key={s.id}
                onClick={() => setEscolhido(s.id)}
                className={"nefron-clicavel" + (escolhido === s.id ? " on" : "")}
              >
                <polyline
                  points={s.pts.map((p) => p.join(",")).join(" ")}
                  fill="none"
                  stroke={s.cor}
                  strokeWidth={s.largura * 2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.55"
                />
                <polyline
                  points={s.pts.map((p) => p.join(",")).join(" ")}
                  fill="none"
                  stroke="transparent"
                  strokeWidth="26"
                />
              </g>
            ))}
            <text x="226" y="96" className="nefron-rot">
              TCP
            </text>
            <text x="300" y="470" className="nefron-rot" textAnchor="end">
              descendente
            </text>
            <text x="386" y="470" className="nefron-rot">
              ascendente
            </text>
            <text x="404" y="196" className="nefron-rot">
              TCD
            </text>
            <text x="512" y="372" className="nefron-rot">
              ducto coletor
            </text>
            <text x="258" y="252" className="nefron-rot">
              mácula densa
            </text>
            <text x="512" y="706" className="nefron-rot">
              → papila: urina
            </text>
          </svg>
          <canvas ref={canvas} className="nefron-canvas" />
          <div className="nefron-legenda">
            {Object.entries(TIPOS).map(([k, t]) => (
              <span key={k}>
                <i style={{ background: t.cor }} /> {t.nome}
              </span>
            ))}
          </div>
        </figure>

        <div className="nefron-lado">
          <div className="cartao">
            <h3>{info.nome}</h3>
            <p>{info.texto}</p>
            <p className="peq">
              <b>Transporte:</b> {info.transporte}
            </p>
            <p className="peq">
              <b>Remédios:</b> {info.farmaco}
            </p>
            <div className="chips">
              {[{ id: "corpusculo", nome: "Corpúsculo" }, ...SEGMENTOS].map((s) => (
                <button
                  key={s.id}
                  className={"chip sm" + (escolhido === s.id ? " on" : "")}
                  onClick={() => setEscolhido(s.id)}
                >
                  {s.id === "corpusculo"
                    ? "Corpúsculo"
                    : s.id === "tcp"
                      ? "TCP"
                      : s.id === "tcd"
                        ? "TCD"
                        : s.nome.replace("Ramo ", "").replace(" da alça de Henle", "")}
                </button>
              ))}
            </div>
          </div>

          <div className="cartao">
            <h3>Controles</h3>
            <label className="peq nefron-controle">
              ADH (vasopressina): <b>{Math.round(adh * 100)}%</b>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={adh}
                onChange={(e) => setAdh(Number(e.target.value))}
              />
            </label>
            <label className="peq nefron-controle">
              Aldosterona: <b>{Math.round(aldo * 100)}%</b>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={aldo}
                onChange={(e) => setAldo(Number(e.target.value))}
              />
            </label>
            <label className="linha-check">
              <input
                type="checkbox"
                checked={glicemiaAlta}
                onChange={(e) => setGlicemiaAlta(e.target.checked)}
              />
              Glicemia acima do limiar renal (~180 mg/dL)
            </label>
            <label className="peq nefron-controle">
              Velocidade: <b>{velocidade}×</b>
              <input
                type="range"
                min="0.25"
                max="2"
                step="0.25"
                value={velocidade}
                onChange={(e) => setVelocidade(Number(e.target.value))}
              />
            </label>
            <button className="btn sm" onClick={() => setPausado((p) => !p)}>
              {pausado ? "▶ Continuar" : "⏸ Pausar"}
            </button>
          </div>

          <div className="cartao">
            <h3>Resultado (aproximado)</h3>
            <div className="nefron-numeros">
              <div>
                <b>125</b>
                <span>mL/min filtrados (TFG)</span>
              </div>
              <div>
                <b>{fluxo.toFixed(1).replace(".", ",")}</b>
                <span>mL/min de urina</span>
              </div>
              <div>
                <b>{osm}</b>
                <span>mOsm/L na urina</span>
              </div>
              <div>
                <b>{naExcretado.toFixed(1).replace(".", ",")}%</b>
                <span>do Na⁺ filtrado excretado</span>
              </div>
            </div>
            <p className="peq mut">
              {glicemiaAlta
                ? "Glicosúria: os SGLT do túbulo proximal saturam e parte da glicose vai para a urina (diabetes descompensado)."
                : adh > 0.7
                  ? "ADH alto (desidratação): pouca urina, muito concentrada."
                  : adh < 0.25
                    ? "ADH baixo (muita água ingerida ou diabetes insípido): muita urina diluída."
                    : "Ajuste os controles e veja o que chega à papila."}
            </p>
            <p className="peq" style={{ marginBottom: 4 }}>
              O que está chegando à urina:
            </p>
            <div className="nefron-barra">
              {Object.entries(TIPOS).map(([k, t]) =>
                urina[k] ? (
                  <i
                    key={k}
                    style={{
                      width: `${(urina[k] / totalUrina) * 100}%`,
                      background: t.cor,
                    }}
                    title={t.nome}
                  />
                ) : null,
              )}
            </div>
          </div>
          <p className="peq">
            <Link to="/estrutura/rim">Ficha do rim</Link> ·{" "}
            <Link to="/atlas?sel=rim">Rim no atlas 3D (faça um corte coronal)</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
