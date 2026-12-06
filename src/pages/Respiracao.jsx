// Respiração em ação: mecânica da ventilação, espirograma com volumes e
// capacidades, pressões e troca gasosa no alvéolo. A animação mexe direto no
// SVG a cada quadro (sem re-renderizar o React), leve em computadores modestos.

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

// volumes de referência (mL, adulto jovem)
const VR = 1200; // volume residual
const VRE = 1200; // volume de reserva expiratório
const VC_ = 500; // volume corrente
const VRI = 3000; // volume de reserva inspiratório
const CRF = VR + VRE; // 2400
const CPT = CRF + VC_ + VRI; // 6100

const MODOS = {
  tranquila: { nome: "Respiração tranquila", f: 12, vc: VC_, base: CRF },
  exercicio: { nome: "Exercício", f: 28, vc: 1800, base: CRF - 400 },
  manobra: { nome: "Manobra de capacidade vital", f: 12, vc: VC_, base: CRF },
};

const JANELA = 24; // segundos visíveis no espirograma

/** Volume (mL) no tempo t (s) em cada modo; a manobra dura 24 s e repete. */
function volume(modo, t) {
  const m = MODOS[modo];
  const ciclo = 60 / m.f;
  const tranquila = (tt) => {
    const fase = (tt % ciclo) / ciclo;
    // inspiração em 40% do ciclo, expiração em 60% (passiva, mais lenta)
    const x =
      fase < 0.4
        ? 0.5 - 0.5 * Math.cos((Math.PI * fase) / 0.4)
        : 0.5 + 0.5 * Math.cos((Math.PI * (fase - 0.4)) / 0.6);
    return m.base + m.vc * x;
  };
  if (modo !== "manobra") return tranquila(t);
  const tt = t % 24;
  if (tt < 10) return tranquila(tt);
  const suave = (a, b, u) =>
    a + (b - a) * (0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, u))));
  if (tt < 13) return suave(CRF, CPT, (tt - 10) / 3); // inspiração máxima
  if (tt < 14) return CPT; // pausa
  if (tt < 18) return suave(CPT, VR, (tt - 14) / 4); // expiração máxima
  if (tt < 19) return VR;
  return suave(VR, CRF, (tt - 19) / 2.5);
}

function pressoes(v, fluxo) {
  // intrapleural: −5 cmH2O na CRF, mais negativa com volume maior; positiva na expiração forçada
  let ppl =
    v >= CRF ? -5 - ((v - CRF) / (CPT - CRF)) * 25 : -5 + ((CRF - v) / (CRF - VR)) * 9;
  if (fluxo < -1.2) ppl += Math.min(8, (-fluxo - 1.2) * 4); // músculos expiratórios
  const palv = -fluxo * 2; // resistência ~2 cmH2O/(L/s)
  return { ppl, palv, ptp: palv - ppl };
}

const RIBS = [0, 1, 2, 3, 4, 5, 6];

export default function Respiracao() {
  const [modo, setModo] = useState("tranquila");
  const [pausado, setPausado] = useState(false);
  const raiz = useRef(null);
  const conf = useRef({ modo, pausado });

  useEffect(() => {
    conf.current = { modo, pausado };
  }, [modo, pausado]);

  useEffect(() => {
    let t = 0;
    let ultimo = performance.now();
    let id;
    const amostras = [];
    let vAnterior = volume(conf.current.modo, 0);
    const particulas = Array.from({ length: 26 }, (_, i) => ({
      y: (i / 26) * 120,
      x: (i % 3) - 1,
    }));
    const gases = Array.from({ length: 14 }, (_, i) => ({
      k: i % 2 ? "co2" : "o2",
      u: Math.random(),
    }));
    let modoAnterior = conf.current.modo;
    // elementos animados, achados pelo atributo data-k
    const r = {};
    raiz.current?.querySelectorAll("[data-k]").forEach((el) => (r[el.dataset.k] = el));
    const laco = (agora) => {
      const dt = Math.min(0.05, (agora - ultimo) / 1000);
      ultimo = agora;
      const { modo: md, pausado: parado } = conf.current;
      if (md !== modoAnterior) {
        modoAnterior = md;
        t = 0;
        amostras.length = 0;
      }
      if (!parado) {
        t += dt;
        const v = volume(md, t);
        const fluxo = (v - vAnterior) / 1000 / dt; // L/s
        vAnterior = v;
        amostras.push([t, v]);
        while (amostras.length && amostras[0][0] < t - JANELA) amostras.shift();
        const k = (v - VR) / (CPT - VR); // 0 (VR) a 1 (CPT)
        // diafragma desce e as costelas sobem/abrem (alça de balde)
        r.diafragma?.setAttribute(
          "d",
          `M 60 ${300 - 10 + k * 40} Q 180 ${200 + k * 70} 300 ${300 - 10 + k * 40}`,
        );
        r.pulmaoE?.setAttribute(
          "transform",
          `translate(180 190) scale(${0.9 + k * 0.16} ${0.88 + k * 0.2}) translate(-180 -190)`,
        );
        r.costelas?.setAttribute(
          "transform",
          `translate(180 70) scale(${0.95 + k * 0.08} 1) rotate(0) translate(-180 -70)`,
        );
        RIBS.forEach((i) => {
          const el = r["costela" + i];
          if (el)
            el.setAttribute(
              "transform",
              `rotate(${-k * 5 * (1 - i / 9)} 180 ${70 + i * 28})`,
            );
        });
        // ar na traqueia: entra na inspiração, sai na expiração
        particulas.forEach((p, i) => {
          p.y = (p.y + fluxo * dt * 70 + 120) % 120;
          const el = r["ar" + i];
          if (el) {
            el.setAttribute("cy", 8 + p.y * 0.55);
            el.setAttribute("opacity", Math.min(1, Math.abs(fluxo) * 1.2 + 0.08));
          }
        });
        // troca gasosa: O2 do alvéolo para o sangue, CO2 do sangue para o alvéolo
        gases.forEach((g, i) => {
          g.u = (g.u + dt * 0.35) % 1;
          const el = r["gas" + i];
          if (!el) return;
          const x = 60 + (i % 7) * 26;
          const y = g.k === "o2" ? 40 + g.u * 90 : 130 - g.u * 90;
          el.setAttribute("cx", x);
          el.setAttribute("cy", y);
        });
        const p = pressoes(v, fluxo);
        const escreve = (chave, txt) => r[chave] && (r[chave].textContent = txt);
        escreve("vol", `${Math.round(v)} mL`);
        escreve(
          "fluxo",
          `${fluxo >= 0 ? "+" : ""}${fluxo.toFixed(2).replace(".", ",")} L/s`,
        );
        escreve("ppl", `${p.ppl.toFixed(1).replace(".", ",")}`);
        escreve("palv", `${p.palv.toFixed(1).replace(".", ",")}`);
        escreve("ptp", `${p.ptp.toFixed(1).replace(".", ",")}`);
        const fase =
          fluxo > 0.05
            ? v > CRF + MODOS[md].vc * 1.6
              ? "Inspiração forçada"
              : "Inspiração"
            : fluxo < -0.05
              ? v < CRF - 100 || fluxo < -1.2
                ? "Expiração forçada"
                : "Expiração (passiva)"
              : "Pausa";
        escreve("fase", fase);
        if (r.faseTexto && r.faseTexto.dataset.fase !== fase) {
          r.faseTexto.dataset.fase = fase;
          r.faseTexto.textContent = TEXTOS[fase];
        }
        // espirograma
        if (r.traco) {
          const pts = amostras
            .map(
              ([ta, va]) =>
                `${(((ta - (t - JANELA)) / JANELA) * 520 + 40).toFixed(1)},${(260 - ((va - 0) / 6500) * 240).toFixed(1)}`,
            )
            .join(" ");
          r.traco.setAttribute("points", pts);
        }
      }
      id = requestAnimationFrame(laco);
    };
    id = requestAnimationFrame(laco);
    return () => cancelAnimationFrame(id);
  }, []);

  const yV = (v) => 260 - (v / 6500) * 240;

  return (
    <main className="pagina respiracao" ref={raiz}>
      <div className="prancha-topo">
        <div className="prancha-num">Animação · Sistema respiratório</div>
        <h1>Respiração em ação</h1>
        <p className="mut" style={{ margin: 0 }}>
          Diafragma e costelas, volumes e capacidades pulmonares, pressões e troca gasosa
          no alvéolo, tudo sincronizado.
        </p>
      </div>

      <div className="chips" style={{ marginBottom: 12 }}>
        {Object.entries(MODOS).map(([id, m]) => (
          <button
            key={id}
            className={"chip" + (modo === id ? " on" : "")}
            onClick={() => setModo(id)}
          >
            {m.nome}
          </button>
        ))}
        <button className="chip" onClick={() => setPausado((p) => !p)}>
          {pausado ? "▶ Continuar" : "⏸ Pausar"}
        </button>
      </div>

      <div className="resp-grade">
        <figure className="cartao resp-figura">
          <svg viewBox="0 0 360 340" role="img" aria-label="Tórax respirando">
            {/* traqueia com o ar */}
            <rect x="171" y="0" width="18" height="70" rx="6" className="resp-traqueia" />
            {Array.from({ length: 26 }, (_, i) => (
              <circle
                key={i}
                data-k={"ar" + i}
                cx={176 + (i % 3) * 4}
                cy="10"
                r="1.8"
                className="resp-ar"
              />
            ))}
            <g data-k="costelas">
              {RIBS.map((i) => (
                <g key={i} data-k={"costela" + i}>
                  <path
                    d={`M 180 ${78 + i * 28} C ${120 - i * 6} ${70 + i * 28}, ${70 - i * 4} ${100 + i * 30}, ${60 + i * 2} ${130 + i * 26}`}
                    className="resp-costela"
                  />
                  <path
                    d={`M 180 ${78 + i * 28} C ${240 + i * 6} ${70 + i * 28}, ${290 + i * 4} ${100 + i * 30}, ${300 - i * 2} ${130 + i * 26}`}
                    className="resp-costela"
                  />
                </g>
              ))}
            </g>
            <g data-k="pulmaoE">
              <path
                d="M 168 80 C 120 80, 78 140, 76 230 C 76 270, 110 280, 165 262 C 170 200, 172 140, 168 80 Z"
                className="resp-pulmao"
              />
              <path
                d="M 192 80 C 240 80, 282 140, 284 230 C 284 270, 250 280, 195 262 C 200 230, 214 210, 205 185 C 196 150, 192 120, 192 80 Z"
                className="resp-pulmao"
              />
              <path d="M 168 80 L 168 70 M 192 80 L 192 70" className="resp-bronquio" />
            </g>
            <path
              data-k="diafragma"
              d="M 60 290 Q 180 200 300 290"
              className="resp-diafragma"
            />
            <text x="180" y="330" textAnchor="middle" className="resp-rot">
              diafragma (nervo frênico, C3–C5)
            </text>
          </svg>
          <div className="resp-numeros">
            <div>
              <span>Fase</span>
              <b data-k="fase">—</b>
            </div>
            <div>
              <span>Volume pulmonar</span>
              <b data-k="vol">—</b>
            </div>
            <div>
              <span>Fluxo de ar</span>
              <b data-k="fluxo">—</b>
            </div>
          </div>
          <p className="peq" data-k="faseTexto" style={{ minHeight: 60 }} />
        </figure>

        <div>
          <div className="cartao">
            <h3>Espirograma</h3>
            <svg
              viewBox="0 0 600 290"
              className="resp-espiro"
              role="img"
              aria-label="Espirograma"
            >
              {[
                [CPT, "CPT"],
                [CRF + VC_, ""],
                [CRF, "CRF"],
                [VR, "VR"],
              ].map(([v, nome]) => (
                <g key={v}>
                  <line x1="40" x2="560" y1={yV(v)} y2={yV(v)} className="resp-guia" />
                  {nome && (
                    <text x="34" y={yV(v) + 4} textAnchor="end" className="resp-eixo">
                      {nome}
                    </text>
                  )}
                </g>
              ))}
              {/* chaves dos volumes */}
              {[
                [CRF + VC_, CPT, "VRI 3000"],
                [CRF, CRF + VC_, "VC 500"],
                [VR, CRF, "VRE 1200"],
                [0, VR, "VR 1200"],
              ].map(([a, b, nome]) => (
                <g key={nome}>
                  <line x1="570" x2="570" y1={yV(a)} y2={yV(b)} className="resp-chave" />
                  <text x="576" y={(yV(a) + yV(b)) / 2 + 4} className="resp-eixo">
                    {nome}
                  </text>
                </g>
              ))}
              <polyline data-k="traco" className="resp-traco" fill="none" />
              <text x="40" y="284" className="resp-eixo">
                tempo (últimos {JANELA} s) · volume em mL
              </text>
            </svg>
            <p className="peq">
              <b>Capacidades:</b> CPT (total) = VRI + VC + VRE + VR ≈ 5900 mL · CV (vital)
              = VRI + VC + VRE ≈ 4700 mL · CI (inspiratória) = VC + VRI ≈ 3500 mL · CRF
              (residual funcional) = VRE + VR ≈ 2400 mL. O espirômetro não mede o VR (nem
              a CRF e a CPT, que o incluem).
            </p>
          </div>

          <div className="grade g2">
            <div className="cartao">
              <h3>Pressões (cmH₂O)</h3>
              <div className="resp-pressoes">
                <div>
                  <span>Intrapleural</span>
                  <b data-k="ppl">—</b>
                </div>
                <div>
                  <span>Alveolar</span>
                  <b data-k="palv">—</b>
                </div>
                <div>
                  <span>Transpulmonar</span>
                  <b data-k="ptp">—</b>
                </div>
              </div>
              <p className="peq mut">
                A pressão intrapleural é sempre negativa na respiração tranquila (cerca de
                −5 a −8). O ar entra quando a alveolar fica abaixo da atmosférica (0) e
                sai quando fica acima.
              </p>
            </div>
            <div className="cartao">
              <h3>Troca gasosa no alvéolo</h3>
              <svg
                viewBox="0 0 260 170"
                className="resp-troca"
                role="img"
                aria-label="Alvéolo e capilar"
              >
                <rect
                  x="20"
                  y="20"
                  width="220"
                  height="60"
                  rx="30"
                  className="resp-alveolo"
                />
                <rect
                  x="20"
                  y="104"
                  width="220"
                  height="44"
                  rx="22"
                  className="resp-capilar"
                />
                <text x="130" y="15" textAnchor="middle" className="resp-eixo">
                  alvéolo: PO₂ 100 · PCO₂ 40 mmHg
                </text>
                <text x="130" y="164" textAnchor="middle" className="resp-eixo">
                  capilar: chega PO₂ 40 / PCO₂ 46 → sai 100 / 40
                </text>
                {Array.from({ length: 14 }, (_, i) => (
                  <circle
                    key={i}
                    data-k={"gas" + i}
                    r="4"
                    className={i % 2 ? "resp-co2" : "resp-o2"}
                  />
                ))}
              </svg>
              <p className="peq">
                <span className="resp-ponto o2" /> O₂ desce para o sangue ·{" "}
                <span className="resp-ponto co2" /> CO₂ sobe para o alvéolo, por difusão
                através da membrana alveolocapilar (cerca de 0,5 µm).
              </p>
            </div>
          </div>
          <div className="cartao">
            <h3>Do brônquio ao alvéolo</h3>
            <div className="resp-geracoes">
              {GERACOES.map(([g, nome, zona, nota]) => (
                <div key={nome} className={"resp-geracao " + zona}>
                  <b>{g}</b>
                  <span>{nome}</span>
                  <small>{nota}</small>
                </div>
              ))}
            </div>
            <p className="peq mut">
              Gerações de Weibel. A zona de condução (0–16) só leva o ar: é o espaço morto
              anatômico (cerca de 150 mL dos 500 mL de cada respiração). A troca gasosa
              começa nos bronquíolos respiratórios. No atlas, ligue &quot;Pulmões por
              dentro&quot; para ver brônquios, bronquíolos e os vasos pulmonares.
            </p>
          </div>
          <p className="peq">
            <Link to="/atlas?sistema=respiratorio">Sistema respiratório no atlas 3D</Link>{" "}
            · ligue &quot;Segmentos broncopulmonares&quot; no painel para ver os
            segmentos.
          </p>
        </div>
      </div>
    </main>
  );
}

const GERACOES = [
  ["0", "Traqueia", "conducao", "anéis de cartilagem em C"],
  ["1", "Brônquios principais", "conducao", "direito mais vertical"],
  ["2–3", "Lobares e segmentares", "conducao", "um por lobo, um por segmento"],
  ["4–11", "Brônquios menores", "conducao", "placas de cartilagem"],
  ["12–16", "Bronquíolos e terminais", "conducao", "sem cartilagem, músculo liso"],
  ["17–19", "Bronquíolos respiratórios", "respiratoria", "primeiros alvéolos"],
  ["20–22", "Ductos alveolares", "respiratoria", "paredes feitas de alvéolos"],
  ["23", "Sacos alveolares", "respiratoria", "~300 milhões de alvéolos, ~70 m²"],
];

const TEXTOS = {
  Inspiração:
    "Inspiração ativa: o diafragma contrai e desce (aumenta o diâmetro vertical) e os intercostais externos elevam as costelas (diâmetros anteroposterior e transverso). A pressão intrapleural fica mais negativa, os pulmões expandem e a pressão alveolar cai abaixo da atmosférica: o ar entra.",
  "Inspiração forçada":
    "Inspiração forçada: entram os músculos acessórios — esternocleidomastóideo, escalenos e peitoral menor — elevando ainda mais o esterno e as costelas superiores, até a capacidade pulmonar total.",
  "Expiração (passiva)":
    "Expiração tranquila é passiva: o diafragma relaxa e o recuo elástico dos pulmões e da parede torácica diminui o volume. A pressão alveolar sobe acima da atmosférica e o ar sai.",
  "Expiração forçada":
    "Expiração forçada é ativa: os músculos da parede abdominal (reto, oblíquos, transverso) empurram as vísceras e o diafragma para cima, e os intercostais internos abaixam as costelas. A pressão intrapleural pode ficar positiva — no fim sobra o volume residual.",
  Pausa:
    "Pausa entre os movimentos: sem fluxo de ar, a pressão alveolar é igual à atmosférica.",
};
