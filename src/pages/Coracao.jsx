// Coração em ação: animação do ciclo cardíaco e do percurso do sangue.
// Veias cavas → átrio direito → tricúspide → ventrículo direito → valva pulmonar
// → pulmões → veias pulmonares → átrio esquerdo → mitral → ventrículo esquerdo
// → valva aórtica → aorta → corpo → veias cavas.
//
// As partículas andam num anel fechado; cada uma não ultrapassa a da frente, e
// as valvas fechadas seguram a fila. Assim os átrios enchem enquanto as valvas
// atrioventriculares estão fechadas e os ventrículos esvaziam na ejeção, sem
// nenhuma regra extra. A animação mexe direto no SVG a cada quadro (sem
// re-renderizar o React) para rodar leve em computadores modestos.

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

/* ------------------------------------------------------------------ fases */

// duração de cada fase a 75 bpm (s); a diástase absorve o que sobra do ciclo
const FASES = [
  {
    id: "sistole-atrial",
    nome: "Sístole atrial",
    dur: 0.096,
    av: true,
    sl: false,
    ecg: "Logo após a onda P",
    texto:
      "Os átrios se contraem e empurram o último volume de sangue para os ventrículos (cerca de 20–30% do enchimento). Tricúspide e mitral estão abertas; pulmonar e aórtica, fechadas.",
  },
  {
    id: "contracao-isovolumetrica",
    nome: "Contração isovolumétrica",
    dur: 0.048,
    av: false,
    sl: false,
    som: "B1",
    ecg: "Complexo QRS",
    texto:
      "Os ventrículos começam a contrair. A pressão sobe acima da dos átrios e fecha a tricúspide e a mitral: é a primeira bulha (B1, o 'tum'). Com as quatro valvas fechadas, o volume não muda, só a pressão.",
  },
  {
    id: "ejecao",
    nome: "Ejeção ventricular",
    dur: 0.216,
    av: false,
    sl: true,
    ecg: "Segmento ST",
    texto:
      "A pressão dos ventrículos supera a das artérias: abrem-se as valvas pulmonar e aórtica e cada ventrículo ejeta cerca de 70 mL. O direito manda sangue pobre em O₂ aos pulmões; o esquerdo manda sangue oxigenado ao corpo. Enquanto isso, os átrios relaxados se enchem com o sangue das veias.",
  },
  {
    id: "relaxamento-isovolumetrico",
    nome: "Relaxamento isovolumétrico",
    dur: 0.064,
    av: false,
    sl: false,
    som: "B2",
    ecg: "Fim da onda T",
    texto:
      "Os ventrículos relaxam e a pressão cai abaixo da das artérias: as valvas pulmonar e aórtica fecham. É a segunda bulha (B2, o 'tá'). As quatro valvas ficam fechadas de novo por um instante.",
  },
  {
    id: "enchimento-rapido",
    nome: "Enchimento ventricular rápido",
    dur: 0.136,
    av: true,
    sl: false,
    ecg: "Após a onda T",
    texto:
      "A pressão dos ventrículos cai abaixo da dos átrios: tricúspide e mitral abrem e o sangue acumulado nos átrios entra de uma vez. É a fase que mais enche o ventrículo (cerca de 70%).",
  },
  {
    id: "diastase",
    nome: "Enchimento lento (diástase)",
    dur: null,
    av: true,
    sl: false,
    ecg: "Linha de base até a próxima onda P",
    texto:
      "O sangue continua chegando pelas veias, atravessa os átrios e entra devagar nos ventrículos. Quanto maior a frequência cardíaca, mais curta fica esta fase: é a diástase que encurta no exercício.",
  },
];
const COR_FASE = ["#d9a441", "#b45a3c", "#a8322f", "#7c4a8c", "#3a7ab8", "#5b8f6a"];

/** Limites das fases (frações do ciclo) para uma frequência cardíaca. */
function limites(bpm) {
  const T = 60 / bpm;
  const k = Math.min(1, Math.pow(T / 0.8, 0.35)); // a sístole encurta pouco; a diástole, muito
  const durs = FASES.map((f) => (f.dur ? f.dur * k : 0));
  const soma = durs.reduce((a, b) => a + b, 0);
  durs[5] = Math.max(0.02, T - soma);
  const total = durs.reduce((a, b) => a + b, 0);
  let acc = 0;
  return durs.map((d) => {
    const ini = acc / total;
    acc += d;
    return [ini, acc / total];
  });
}

const suave = (x) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};

/** Contração (0–1) dos átrios e dos ventrículos num instante do ciclo. */
function contracao(t, L) {
  const [a0, a1] = L[0];
  const atrio =
    t < a1
      ? suave((t - a0) / (a1 - a0))
      : t < L[2][0] + (L[2][1] - L[2][0]) * 0.4
        ? 1 - suave((t - a1) / (L[2][0] + (L[2][1] - L[2][0]) * 0.4 - a1))
        : 0;
  let vent = 0;
  if (t >= L[1][0] && t < L[1][1])
    vent = 0.2 * suave((t - L[1][0]) / (L[1][1] - L[1][0]));
  else if (t >= L[2][0] && t < L[2][1])
    vent = 0.2 + 0.8 * suave((t - L[2][0]) / (L[2][1] - L[2][0]));
  else if (t >= L[3][0] && t < L[3][1])
    vent = 1 - 0.3 * suave((t - L[3][0]) / (L[3][1] - L[3][0]));
  else if (t >= L[4][0] && t < L[4][1])
    vent = 0.7 * (1 - suave((t - L[4][0]) / (L[4][1] - L[4][0])));
  return { atrio, vent };
}

/* ------------------------------------------------------------------ percurso */

// Segmentos do anel, na ordem do fluxo. portao: valva no FIM do segmento.
// largura: espalhamento lateral das partículas; camara: qual câmara se contrai.
const SEGMENTOS = [
  {
    id: "veias",
    nome: "Veias cavas",
    pts: [
      [300, 612],
      [130, 612],
      [130, 255],
      [272, 255],
    ],
    vel: 420,
    larg: 7,
    gap: 4,
  },
  {
    id: "ad",
    nome: "Átrio direito",
    pts: [
      [272, 255],
      [345, 262],
      [370, 318],
    ],
    vel: 300,
    larg: 44,
    gap: 0.9,
    portao: "T",
    camara: "atrio",
    lado: "D",
  },
  {
    id: "vd",
    nome: "Ventrículo direito",
    pts: [
      [370, 328],
      [352, 420],
      [400, 478],
      [452, 420],
      [468, 334],
    ],
    vel: 250,
    larg: 34,
    gap: 0.9,
    portao: "P",
    camara: "vent",
    lado: "D",
  },
  {
    id: "tp",
    nome: "Tronco e artérias pulmonares",
    pts: [
      [468, 324],
      [468, 190],
      [466, 104],
    ],
    vel: 260,
    larg: 7,
    gap: 4,
    arterial: "P",
  },
  {
    id: "pulmoes",
    nome: "Capilares dos pulmões",
    pts: [
      [466, 98],
      [505, 70],
      [545, 92],
      [585, 68],
      [622, 90],
      [650, 98],
    ],
    vel: 300,
    larg: 13,
    gap: 2,
    troca: "O2",
  },
  {
    id: "vp",
    nome: "Veias pulmonares",
    pts: [
      [650, 104],
      [650, 192],
    ],
    vel: 420,
    larg: 7,
    gap: 4,
  },
  {
    id: "ae",
    nome: "Átrio esquerdo",
    pts: [
      [650, 196],
      [642, 262],
      [630, 318],
    ],
    vel: 300,
    larg: 44,
    gap: 0.9,
    portao: "M",
    camara: "atrio",
    lado: "E",
  },
  {
    id: "ve",
    nome: "Ventrículo esquerdo",
    pts: [
      [630, 328],
      [655, 430],
      [592, 515],
      [545, 432],
      [532, 334],
    ],
    vel: 250,
    larg: 34,
    gap: 0.9,
    portao: "A",
    camara: "vent",
    lado: "E",
  },
  {
    id: "aorta",
    nome: "Aorta e artérias",
    pts: [
      [532, 324],
      [532, 172],
      [558, 150],
      [858, 150],
      [880, 174],
      [880, 590],
      [858, 612],
      [700, 612],
    ],
    vel: 300,
    larg: 7,
    gap: 4,
    arterial: "A",
  },
  {
    id: "corpo",
    nome: "Capilares do corpo",
    pts: [
      [700, 612],
      [650, 594],
      [600, 626],
      [550, 594],
      [500, 626],
      [450, 594],
      [400, 626],
      [350, 598],
      [300, 612],
    ],
    vel: 320,
    larg: 13,
    gap: 2,
    troca: "CO2",
  },
];

function prepararSegmentos() {
  let total = 0;
  return SEGMENTOS.map((s) => {
    const comp = [];
    let c = 0;
    for (let i = 1; i < s.pts.length; i++) {
      const [x0, y0] = s.pts[i - 1];
      const [x1, y1] = s.pts[i];
      c += Math.hypot(x1 - x0, y1 - y0);
      comp.push(c);
    }
    const seg = { ...s, ini: total, comp, len: c };
    total += c;
    return seg;
  }).map((s, _i, arr) => Object.assign(s, { total: arr.reduce((a, b) => a + b.len, 0) }));
}

function pontoEm(seg, d) {
  const { pts, comp } = seg;
  let i = 0;
  while (i < comp.length - 1 && comp[i] < d) i++;
  const antes = i === 0 ? 0 : comp[i - 1];
  const f = Math.min(1, Math.max(0, (d - antes) / (comp[i] - antes || 1)));
  const [x0, y0] = pts[i];
  const [x1, y1] = pts[i + 1];
  const dx = x1 - x0;
  const dy = y1 - y0;
  const n = Math.hypot(dx, dy) || 1;
  return [x0 + dx * f, y0 + dy * f, -dy / n, dx / n];
}

const CENTROS = {
  atrioD: [355, 256],
  atrioE: [645, 256],
  ventD: [385, 420],
  ventE: [615, 440],
};

function mistura(o) {
  // azul (venoso) → vermelho (arterial)
  const a = [58, 110, 210];
  const b = [214, 48, 40];
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * o));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

/* ------------------------------------------------------------------ ECG */

function ecg(t) {
  const g = (c, w, a) => a * Math.exp(-(((t - c) / w) ** 2));
  const gw = (c, w, a) => g(c, w, a) + g(c - 1, w, a) + g(c + 1, w, a);
  return (
    gw(-0.03, 0.022, 0.16) +
    gw(0.112, 0.006, -0.12) +
    gw(0.128, 0.008, 1) +
    gw(0.146, 0.008, -0.28) +
    gw(0.36, 0.04, 0.3)
  );
}

/* ------------------------------------------------------------------ som das bulhas */

function tocarBulha(ctx, tipo) {
  if (!ctx) return;
  const agora = ctx.currentTime;
  const osc = ctx.createOscillator();
  const ganho = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(tipo === "B1" ? 55 : 75, agora);
  osc.frequency.exponentialRampToValueAtTime(tipo === "B1" ? 35 : 50, agora + 0.12);
  ganho.gain.setValueAtTime(0.0001, agora);
  ganho.gain.exponentialRampToValueAtTime(tipo === "B1" ? 0.9 : 0.6, agora + 0.01);
  ganho.gain.exponentialRampToValueAtTime(0.0001, agora + (tipo === "B1" ? 0.16 : 0.11));
  osc.connect(ganho).connect(ctx.destination);
  osc.start(agora);
  osc.stop(agora + 0.2);
}

/* ------------------------------------------------------------------ componente */

const N = 380;
const segs = prepararSegmentos();
const TOTAL = segs[segs.length - 1].ini + segs[segs.length - 1].len;
const ESTACOES = SEGMENTOS.map((s) => s.nome);

export default function Coracao() {
  const [tocando, setTocando] = useState(true);
  const [vel, setVel] = useState(0.35);
  const [bpm, setBpm] = useState(75);
  const [rotulos, setRotulos] = useState(true);
  const [seguir, setSeguir] = useState(true);
  const [som, setSom] = useState(false);
  const [fase, setFase] = useState(0);
  const [estacao, setEstacao] = useState(0);

  const svgRef = useRef(null);
  const ecgRef = useRef(null);
  const estado = useRef(null);
  const audio = useRef(null);
  const opcoes = useRef({});
  const passo = useRef(null);

  useEffect(() => {
    opcoes.current = { tocando, vel, bpm, seguir, som };
  }, [tocando, vel, bpm, seguir, som]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return undefined;
    const q = (sel) => svg.querySelector(sel);
    const circulos = [...svg.querySelectorAll(".hemacia")];
    const camaras = {
      atrioD: q("#camara-ad"),
      atrioE: q("#camara-ae"),
      ventD: q("#camara-vd"),
      ventE: q("#camara-ve"),
    };
    const valvas = {
      T: [...svg.querySelectorAll(".valva-T")],
      M: [...svg.querySelectorAll(".valva-M")],
      P: [...svg.querySelectorAll(".valva-P")],
      A: [...svg.querySelectorAll(".valva-A")],
    };
    const cursor = ecgRef.current?.querySelector("#ecg-cursor");

    // posições iniciais: espalhadas no anel, com as câmaras já cheias pela metade
    const s = new Float64Array(N);
    for (let i = 0; i < N; i++) s[i] = (i / N) * TOTAL;
    const faixa = Float64Array.from(
      { length: N },
      (_, i) => ((i * 0.618034) % 1) * 2 - 1,
    );
    const abertura = { T: 1, M: 1, P: 0, A: 0 };
    estado.current = { t: 0.2, s };

    let ultimo = performance.now();
    let faseAnterior = -1;
    let estacaoAnterior = -1;
    let raf;

    const segDe = (pos) => {
      let k = segs.length - 1;
      while (k > 0 && segs[k].ini > pos) k--;
      return k;
    };

    const quadro = (agora) => {
      const op = opcoes.current;
      const dtReal = Math.min(0.05, (agora - ultimo) / 1000);
      ultimo = agora;
      const T = 60 / op.bpm;
      const L = limites(op.bpm);
      const st = estado.current;

      let dt = 0;
      if (passo.current != null) {
        // avançar até o início da próxima fase e parar
        const alvo = passo.current;
        const ini = L[alvo][0];
        let falta = ini - st.t;
        if (falta <= 0) falta += 1;
        dt = Math.min(falta, (dtReal * 1.2) / T);
        if (falta - dt < 1e-4) passo.current = null;
      } else if (op.tocando) {
        dt = (dtReal * op.vel) / T;
      }
      st.t = (st.t + dt) % 1;
      const t = st.t;
      const f = L.findIndex(([a, b]) => t >= a && t < b);
      const F = FASES[f < 0 ? 5 : f];
      const { atrio, vent } = contracao(t, L);

      // valvas abrem e fecham com suavidade
      const alvoV = { T: F.av, M: F.av, P: F.sl, A: F.sl };
      for (const k of Object.keys(abertura)) {
        abertura[k] +=
          ((alvoV[k] ? 1 : 0) - abertura[k]) *
          Math.min(1, dtReal * (op.tocando || passo.current != null ? 18 : 0));
      }

      // câmaras
      const escala = {
        atrioD: 1 - 0.13 * atrio,
        atrioE: 1 - 0.13 * atrio,
        ventD: 1 - 0.16 * vent,
        ventE: 1 - 0.16 * vent,
      };
      for (const [k, el] of Object.entries(camaras)) {
        if (!el) continue;
        const [cx, cy] = CENTROS[k];
        el.setAttribute(
          "transform",
          `translate(${cx} ${cy}) scale(${escala[k]}) translate(${-cx} ${-cy})`,
        );
      }
      for (const k of ["T", "M"]) {
        for (const el of valvas[k]) {
          const lado = Number(el.dataset.lado);
          const [hx, hy] = el.dataset.dobradica.split(",").map(Number);
          el.setAttribute("transform", `rotate(${lado * 70 * abertura[k]} ${hx} ${hy})`);
        }
      }
      for (const k of ["P", "A"]) {
        for (const el of valvas[k]) {
          const lado = Number(el.dataset.lado);
          const [hx, hy] = el.dataset.dobradica.split(",").map(Number);
          el.setAttribute("transform", `rotate(${-lado * 75 * abertura[k]} ${hx} ${hy})`);
        }
      }

      // partículas: velocidade desejada por segmento, sem ultrapassar a da frente
      if (dt > 0) {
        const aberto = {
          T: abertura.T > 0.5,
          M: abertura.M > 0.5,
          P: abertura.P > 0.5,
          A: abertura.A > 0.5,
        };
        const velDe = (seg) => {
          let v = seg.vel;
          if (seg.camara === "atrio") {
            if (!aberto[seg.portao]) v = 220;
            else if (F.id === "sistole-atrial") v = 950;
            else if (F.id === "enchimento-rapido") v = 750;
          }
          if (seg.camara === "vent") v = aberto[seg.portao] ? 1300 * (0.4 + vent) : 160;
          if (seg.arterial) v = aberto[seg.arterial] ? 1150 : 260;
          if (seg.id === "veias" && F.id === "sistole-atrial") v *= 0.5;
          return v;
        };
        // da partícula mais adiantada para trás; o anel é tratado a partir da posição 0
        const ordem = Array.from({ length: N }, (_, i) => i).sort((a, b) => s[b] - s[a]);
        for (let j = 0; j < N; j++) {
          const i = ordem[j];
          const k = segDe(s[i]);
          const seg = segs[k];
          let novo = s[i] + velDe(seg) * dt;
          // valva fechada no fim do segmento segura a fila
          if (seg.portao && !aberto[seg.portao])
            novo = Math.min(novo, seg.ini + seg.len - 1);
          // não passa a partícula da frente
          const frente = ordem[(j - 1 + N) % N];
          let sf = s[frente];
          if (j === 0) sf += TOTAL;
          const gap = seg.gap;
          if (novo > sf - gap) novo = Math.max(s[i], sf - gap);
          s[i] = novo % TOTAL;
        }
      }

      // desenhar
      for (let i = 0; i < N; i++) {
        const k = segDe(s[i]);
        const seg = segs[k];
        const d = s[i] - seg.ini;
        const [x, y, nx, ny] = pontoEm(seg, d);
        let larg = seg.larg;
        if (seg.camara) {
          const chave = (seg.camara === "atrio" ? "atrio" : "vent") + seg.lado;
          larg *= escala[chave] ** 3;
          // perto das valvas a fila afunila
          const fim = 1 - d / seg.len;
          larg *= Math.min(1, 0.35 + fim * 2.2);
        }
        const off = faixa[i] * larg;
        const c = circulos[i];
        c.setAttribute("cx", (x + nx * off).toFixed(1));
        c.setAttribute("cy", (y + ny * off).toFixed(1));
        let o = 0;
        if (k >= 5 && k <= 8) o = 1;
        else if (seg.troca === "O2") o = suave(d / seg.len);
        else if (seg.troca === "CO2") o = 1 - suave(d / seg.len);
        c.setAttribute("fill", mistura(o));
      }

      if (cursor) cursor.setAttribute("x", (t * 500).toFixed(1));

      const fi = f < 0 ? 5 : f;
      if (fi !== faseAnterior) {
        if (
          faseAnterior >= 0 &&
          op.som &&
          (op.tocando || passo.current != null) &&
          FASES[fi].som
        )
          tocarBulha(audio.current, FASES[fi].som);
        faseAnterior = fi;
        setFase(fi);
      }
      if (op.seguir) {
        const ek = segDe(s[0]);
        if (ek !== estacaoAnterior) {
          estacaoAnterior = ek;
          setEstacao(ek);
        }
      }
      raf = requestAnimationFrame(quadro);
    };
    raf = requestAnimationFrame(quadro);
    return () => cancelAnimationFrame(raf);
  }, []);

  const ligarSom = () => {
    if (!som && !audio.current) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audio.current = new AC();
    }
    setSom((v) => !v);
  };

  const avancar = () => {
    setTocando(false);
    passo.current = (fase + 1) % FASES.length;
  };

  const L = limites(bpm);
  const F = FASES[fase];
  const volumeSistolico = 70;
  const debito = ((bpm * volumeSistolico) / 1000).toFixed(1);
  const ecgPts = Array.from({ length: 201 }, (_, i) => {
    const t = i / 200;
    return `${(t * 500).toFixed(1)},${(60 - ecg(t) * 42).toFixed(1)}`;
  }).join(" ");

  return (
    <main className="pagina coracao-pagina">
      <div className="coracao-topo">
        <div>
          <div className="prancha-num">Animação · Sistema cardiovascular</div>
          <h1>Coração em ação</h1>
          <p className="mut">
            O ciclo cardíaco e o caminho do sangue: das veias ao átrio, do átrio ao
            ventrículo, do ventrículo às artérias, pelos capilares e de volta às veias.
          </p>
        </div>
        <Link className="btn" to="/estrutura/coracao">
          Ficha do coração
        </Link>
      </div>

      <div className="coracao-grade">
        <figure className="coracao-figura">
          <svg
            ref={svgRef}
            viewBox="0 0 1000 660"
            role="img"
            aria-label="Esquema animado do coração e das circulações pulmonar e sistêmica"
          >
            <defs>
              <linearGradient id="grad-pulmao" x1="0" x2="1">
                <stop offset="0" stopColor="#7d9bd6" />
                <stop offset="1" stopColor="#e07a6e" />
              </linearGradient>
              <linearGradient id="grad-corpo" x1="1" x2="0">
                <stop offset="0" stopColor="#e07a6e" />
                <stop offset="1" stopColor="#7d9bd6" />
              </linearGradient>
            </defs>

            {/* leitos capilares */}
            <rect
              x="420"
              y="30"
              width="276"
              height="92"
              rx="40"
              fill="url(#grad-pulmao)"
              opacity="0.28"
            />
            <rect
              x="270"
              y="572"
              width="460"
              height="74"
              rx="34"
              fill="url(#grad-corpo)"
              opacity="0.28"
            />

            {/* vasos (atrás das câmaras) */}
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path
                d="M300 612 H130 V255 H272"
                stroke="#4f74b8"
                strokeWidth="24"
                opacity="0.35"
              />
              <path d="M468 326 V104" stroke="#4f74b8" strokeWidth="24" opacity="0.35" />
              <path d="M650 104 V196" stroke="#c9504a" strokeWidth="22" opacity="0.35" />
              <path
                d="M532 326 V172 Q532 150 558 150 H858 Q880 150 880 174 V590 Q880 612 858 612 H700"
                stroke="var(--papel)"
                strokeWidth="34"
              />
              <path
                d="M532 326 V172 Q532 150 558 150 H858 Q880 150 880 174 V590 Q880 612 858 612 H700"
                stroke="#c9504a"
                strokeWidth="24"
                opacity="0.4"
              />
            </g>

            {/* câmaras */}
            <g className="camaras" strokeLinejoin="round">
              <g id="camara-ad">
                <rect
                  x="270"
                  y="196"
                  width="170"
                  height="124"
                  rx="44"
                  fill="#4f74b8"
                  fillOpacity="0.16"
                  stroke="#b9675e"
                  strokeWidth="9"
                />
              </g>
              <g id="camara-ae">
                <rect
                  x="560"
                  y="196"
                  width="170"
                  height="124"
                  rx="44"
                  fill="#c9504a"
                  fillOpacity="0.14"
                  stroke="#b9675e"
                  strokeWidth="9"
                />
              </g>
              <g id="camara-vd">
                <path
                  d="M268 328 H492 L494 420 Q478 520 420 524 Q300 486 268 328 Z"
                  fill="#4f74b8"
                  fillOpacity="0.16"
                  stroke="#b9675e"
                  strokeWidth="10"
                />
              </g>
              <g id="camara-ve">
                <path
                  d="M508 328 H732 Q738 470 566 568 Q500 520 506 420 Z"
                  fill="#c9504a"
                  fillOpacity="0.14"
                  stroke="#a9554d"
                  strokeWidth="18"
                />
              </g>
            </g>

            {/* valvas: dois folhetos que giram na dobradiça */}
            <g strokeWidth="6" strokeLinecap="round" stroke="#efe3cf" className="valvas">
              <line
                className="valva-T"
                data-lado="1"
                data-dobradica="326,323"
                x1="326"
                y1="323"
                x2="370"
                y2="323"
              />
              <line
                className="valva-T"
                data-lado="-1"
                data-dobradica="414,323"
                x1="414"
                y1="323"
                x2="370"
                y2="323"
              />
              <line
                className="valva-M"
                data-lado="1"
                data-dobradica="586,323"
                x1="586"
                y1="323"
                x2="630"
                y2="323"
              />
              <line
                className="valva-M"
                data-lado="-1"
                data-dobradica="674,323"
                x1="674"
                y1="323"
                x2="630"
                y2="323"
              />
              <line
                className="valva-P"
                data-lado="1"
                data-dobradica="455,322"
                x1="455"
                y1="322"
                x2="468"
                y2="322"
              />
              <line
                className="valva-P"
                data-lado="-1"
                data-dobradica="481,322"
                x1="481"
                y1="322"
                x2="468"
                y2="322"
              />
              <line
                className="valva-A"
                data-lado="1"
                data-dobradica="519,322"
                x1="519"
                y1="322"
                x2="532"
                y2="322"
              />
              <line
                className="valva-A"
                data-lado="-1"
                data-dobradica="545,322"
                x1="545"
                y1="322"
                x2="532"
                y2="322"
              />
            </g>

            {/* sangue */}
            <g>
              {Array.from({ length: N }, (_, i) => (
                <circle
                  key={i}
                  className="hemacia"
                  r={i === 0 && seguir ? 6.5 : 3.1}
                  stroke={i === 0 && seguir ? "#fff" : "none"}
                  strokeWidth={i === 0 && seguir ? 2.2 : 0}
                  cx="-20"
                  cy="-20"
                />
              ))}
            </g>

            {rotulos && (
              <g className="coracao-rotulos">
                <text x="355" y="214">
                  Átrio direito
                </text>
                <text x="645" y="214">
                  Átrio esquerdo
                </text>
                <text x="350" y="505">
                  Ventrículo direito
                </text>
                <text x="640" y="520">
                  Ventrículo esquerdo
                </text>
                <text x="558" y="22" className="grande">
                  Pulmões · capilares pulmonares
                </text>
                <text x="558" y="138" className="peq">
                  sai CO₂ · entra O₂
                </text>
                <text x="500" y="566" className="grande">
                  Corpo · capilares sistêmicos
                </text>
                <text x="500" y="656" className="peq">
                  entrega O₂ aos tecidos · recolhe CO₂
                </text>
                <text x="118" y="430" transform="rotate(-90 118 430)">
                  Veias cavas (sup. e inf.)
                </text>
                <text x="904" y="380" transform="rotate(90 904 380)">
                  Aorta e artérias
                </text>
                <text x="458" y="176" className="peq" style={{ textAnchor: "end" }}>
                  Tronco pulmonar
                </text>
                <text x="664" y="182" className="peq" style={{ textAnchor: "start" }}>
                  Veias pulmonares
                </text>
                <text x="370" y="345" className="valva-rot">
                  tricúspide
                </text>
                <text x="630" y="345" className="valva-rot">
                  mitral
                </text>
                <text x="468" y="312" className="valva-rot">
                  pulmonar
                </text>
                <text x="532" y="312" className="valva-rot">
                  aórtica
                </text>
              </g>
            )}
          </svg>

          <svg
            ref={ecgRef}
            viewBox="0 0 500 96"
            className="coracao-ecg"
            aria-label="Eletrocardiograma e fases do ciclo"
          >
            {L.map(([a, b], i) => (
              <rect
                key={i}
                x={a * 500}
                y="80"
                width={(b - a) * 500}
                height="14"
                fill={COR_FASE[i]}
                opacity={i === fase ? 1 : 0.4}
              />
            ))}
            <polyline
              points={ecgPts}
              fill="none"
              stroke="var(--tinta)"
              strokeWidth="1.6"
            />
            <text x="4" y="12" className="ecg-rot">
              ECG (um ciclo)
            </text>
            <rect
              id="ecg-cursor"
              x="0"
              y="4"
              width="2"
              height="90"
              fill="var(--acento)"
            />
          </svg>
        </figure>

        <aside className="coracao-painel">
          <div className="coracao-controles">
            <button className="btn pri" onClick={() => setTocando((v) => !v)}>
              {tocando ? "❚❚ Pausar" : "▶ Continuar"}
            </button>
            <button
              className="btn"
              onClick={avancar}
              title="Avança até a próxima fase e pausa"
            >
              Próxima fase ›
            </button>
          </div>
          <label className="coracao-campo">
            Velocidade
            <select value={vel} onChange={(e) => setVel(Number(e.target.value))}>
              <option value={0.15}>Muito lenta</option>
              <option value={0.35}>Lenta</option>
              <option value={0.7}>Média</option>
              <option value={1}>Tempo real</option>
            </select>
          </label>
          <label className="coracao-campo">
            Frequência: <b>{bpm} bpm</b>
            <input
              type="range"
              min="45"
              max="160"
              value={bpm}
              onChange={(e) => setBpm(Number(e.target.value))}
            />
          </label>
          <div className="coracao-opcoes">
            <label>
              <input
                type="checkbox"
                checked={rotulos}
                onChange={() => setRotulos((v) => !v)}
              />{" "}
              Nomes
            </label>
            <label>
              <input
                type="checkbox"
                checked={seguir}
                onChange={() => setSeguir((v) => !v)}
              />{" "}
              Seguir uma hemácia
            </label>
            <label>
              <input type="checkbox" checked={som} onChange={ligarSom} /> Bulhas (som)
            </label>
          </div>

          <section className="coracao-fase" style={{ borderColor: COR_FASE[fase] }}>
            <div className="mut peq">
              Fase {fase + 1} de 6 · ECG: {F.ecg}
            </div>
            <h2>{F.nome}</h2>
            <div className="valvas-estado">
              <span className={F.av ? "aberta" : "fechada"}>
                Tricúspide e mitral {F.av ? "abertas" : "fechadas"}
              </span>
              <span className={F.sl ? "aberta" : "fechada"}>
                Pulmonar e aórtica {F.sl ? "abertas" : "fechadas"}
              </span>
            </div>
            <p>{F.texto}</p>
          </section>

          {seguir && (
            <section className="coracao-percurso">
              <h3>Onde está a hemácia destacada</h3>
              <ol>
                {ESTACOES.map((nome, i) => (
                  <li key={nome} className={i === estacao ? "aqui" : ""}>
                    {nome}
                  </li>
                ))}
              </ol>
            </section>
          )}

          <section className="coracao-numeros">
            <div>
              <b>{volumeSistolico} mL</b>
              <span>volume sistólico</span>
            </div>
            <div>
              <b>{debito} L/min</b>
              <span>débito cardíaco (FC × VS)</span>
            </div>
            <div>
              <b>{Math.round((60 / bpm) * 1000)} ms</b>
              <span>duração do ciclo</span>
            </div>
          </section>
        </aside>
      </div>

      <section className="coracao-notas">
        <h2>Para fixar</h2>
        <ul>
          <li>
            <b>Lado direito</b> recebe sangue pobre em O₂ (azul) das veias cavas e o envia
            aos pulmões; <b>lado esquerdo</b> recebe sangue oxigenado (vermelho) das veias
            pulmonares e o envia ao corpo pela aorta. Os dois lados batem juntos.
          </li>
          <li>
            <b>Valvas atrioventriculares</b> (tricúspide e mitral) ficam entre átrio e
            ventrículo; <b>semilunares</b> (pulmonar e aórtica) na saída dos ventrículos.
            Elas abrem e fecham só pela diferença de pressão.
          </li>
          <li>
            <b>B1</b> ('tum') = fechamento das AV no início da sístole; <b>B2</b> ('tá') =
            fechamento das semilunares no início da diástole.
          </li>
          <li>
            Nas fases <b>isovolumétricas</b> as quatro valvas estão fechadas: muda a
            pressão, não o volume.
          </li>
          <li>
            Na circulação pulmonar a nomenclatura se inverte: a artéria pulmonar leva
            sangue venoso e as veias pulmonares levam sangue arterial. Artéria é o vaso
            que sai do coração; veia, o que chega.
          </li>
          <li>
            O esquema é didático: as câmaras estão afastadas e o tempo é desacelerado.
            Veja as estruturas reais no <Link to="/atlas?sel=coracao">atlas 3D</Link>,
            onde também dá para ligar o fluxo de sangue nos vasos.
          </li>
        </ul>
      </section>
    </main>
  );
}
