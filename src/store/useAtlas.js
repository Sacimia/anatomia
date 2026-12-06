// Estado global do atlas (zustand).
//
// - estado da cena 3D (sistemas visíveis, seleção, corte, raio X...)
// - dados do estudante salvos no navegador (anotações, favoritas, quiz)

import { create } from "zustand";

import { persist, createJSONStorage } from "zustand/middleware";
import { SISTEMAS } from "../data/sistemas";

/** Plano de corte: eixo, posição (-1..1), lado mantido, fatia e tampas. */
const CORTE_INICIAL = {
  ativo: false,
  eixo: "sagital",
  posicao: 0,
  inverter: false,
  fatia: false,
  espessura: 0.03,
  tampas: true,
  soSelecao: false,
};

/** Opacidade inicial de cada sistema (0 = escondido). */
const OPACIDADE_INICIAL = Object.fromEntries(
  SISTEMAS.map((s) => [s.id, s.id === "esqueletico" ? 1 : 0]),
);

/** localStorage que não quebra se o navegador bloquear o armazenamento. */
const armazenamentoSeguro = createJSONStorage(() => {
  try {
    localStorage.setItem("__teste", "1");
    localStorage.removeItem("__teste");
    return localStorage;
  } catch {
    const memoria = {};
    return {
      getItem: (k) => memoria[k] ?? null,
      setItem: (k, v) => (memoria[k] = v),
      removeItem: (k) => delete memoria[k],
    };
  }
});

const DIA = 864e5;

/**
 * Revisão espaçada no estilo SM-2.
 * nota: 1 errei · 3 difícil · 4 bom · 5 fácil
 * Errou: volta em 10 minutos. Acertou: 1 dia, depois 3 dias, depois
 * intervalo × facilidade. A facilidade cai quando a resposta é difícil.
 */
export function proximaRevisao(anterior, nota) {
  const c = anterior || { reps: 0, intervalo: 0, facilidade: 2.5, vence: 0 };
  let { reps, intervalo, facilidade } = c;

  if (nota < 3) {
    reps = 0;
    intervalo = 0;
  } else {
    reps += 1;
    intervalo = reps === 1 ? 1 : reps === 2 ? 3 : Math.round(intervalo * facilidade);
    if (nota === 5) intervalo = Math.round(intervalo * 1.3);
  }
  facilidade = Math.max(1.3, facilidade + 0.1 - (5 - nota) * (0.08 + (5 - nota) * 0.02));

  const vence = Date.now() + (intervalo ? intervalo * DIA : 10 * 60e3);
  return { reps, intervalo, facilidade: Math.round(facilidade * 100) / 100, vence };
}

export const useAtlas = create(
  persist(
    (set, get) => ({
      /* ================= cena 3D ================= */

      opacidade: OPACIDADE_INICIAL, // sistema -> 0..1
      selecionada: null, // { id, lado } ou null
      escondidas: {}, // "chave__D" -> true
      isolar: false, // mostra só a seleção
      raioX: false, // deixa o resto transparente
      segmentosPulmonares: false, // pulmões divididos em segmentos broncopulmonares
      pulmaoPorDentro: false, // pulmões translúcidos: brônquios, bronquíolos e vasos
      explodir: 0, // 0..1
      corte: { ...CORTE_INICIAL }, // posição -1..1
      vista: null, // { nome, t } — muda para disparar a animação da câmera
      rotulos: true,
      acidentes: true, // marcadores dos acidentes ósseos

      qualidade: "auto", // auto | leve | detalhada | alta

      // aparência realista: materiais por tecido, relevo procedural e oclusão de ambiente
      realismo: true,
      alternarRealismo: () => set((s) => ({ realismo: !s.realismo })),

      // sexo do modelo: escolhe o sistema genital e a uretra mostrados
      sexo: "masculino",
      definirSexo: (sexo) =>
        set((s) => {
          if (s.sexo === sexo) return {};
          const de = sexo === "feminino" ? "genital" : "genital-feminino";
          const para = sexo === "feminino" ? "genital-feminino" : "genital";
          const opacidade = { ...s.opacidade };
          opacidade[para] = Math.max(opacidade[para] || 0, opacidade[de] || 0);
          opacidade[de] = 0;
          return { sexo, opacidade };
        }),

      definirQualidade: (qualidade) => set({ qualidade }),

      /** Aplica várias opacidades de uma vez (camadas predefinidas). */
      aplicarCamada: (mapa) =>
        set((st) => {
          const m = { ...mapa };
          if (st.sexo === "feminino" && m.genital) {
            m["genital-feminino"] = m.genital;
            delete m.genital;
          }
          return {
            opacidade: Object.fromEntries(SISTEMAS.map((s) => [s.id, m[s.id] ?? 0])),
            raioX: false,
            isolar: false,
          };
        }),

      definirOpacidade: (sistema, valor) =>
        set((s) => ({ opacidade: { ...s.opacidade, [sistema]: valor } })),

      alternarSistema: (sistema) =>
        set((s) => ({
          opacidade: { ...s.opacidade, [sistema]: s.opacidade[sistema] > 0 ? 0 : 1 },
        })),

      mostrarSomente: (sistemas) =>
        set({
          opacidade: Object.fromEntries(
            SISTEMAS.map((s) => [s.id, sistemas.includes(s.id) ? 1 : 0]),
          ),
        }),

      selecionar: (id, lado = "") => set({ selecionada: id ? { id, lado } : null }),

      esconder: (no) => set((s) => ({ escondidas: { ...s.escondidas, [no]: true } })),

      mostrarTudo: () => set({ escondidas: {}, isolar: false }),

      alternar: (chave) => set((s) => ({ [chave]: !s[chave] })),

      definirExplodir: (valor) => set({ explodir: valor }),

      definirCorte: (alteracoes) =>
        set((s) => ({ corte: { ...s.corte, ...alteracoes } })),

      irParaVista: (nome) => set({ vista: { nome, t: Date.now() } }),

      limparCena: () =>
        set({
          selecionada: null,
          escondidas: {},
          isolar: false,
          raioX: false,
          explodir: 0,
          corte: { ...CORTE_INICIAL },
        }),

      reiniciarCena: () =>
        set({
          opacidade: OPACIDADE_INICIAL,
          selecionada: null,
          escondidas: {},
          isolar: false,
          raioX: false,
          explodir: 0,
          corte: { ...CORTE_INICIAL },
          vista: { nome: "anterior", t: Date.now() },
        }),

      /* ================= dados do estudante (salvos) ================= */

      anotacoes: {}, // id -> texto
      favoritas: {}, // id -> true
      quiz: {}, // sistema -> { acertos, total, melhor }
      revisao: {}, // id -> { reps, intervalo, facilidade, vence } (revisão espaçada)

      anotar: (id, texto) => set((s) => ({ anotacoes: { ...s.anotacoes, [id]: texto } })),

      alternarFavorita: (id) =>
        set((s) => {
          const favoritas = { ...s.favoritas };
          if (favoritas[id]) delete favoritas[id];
          else favoritas[id] = true;
          return { favoritas };
        }),

      /** Registra a resposta de um cartão (nota de 1 a 5) no esquema SM-2. */
      avaliarCartao: (id, nota) =>
        set((s) => ({
          revisao: { ...s.revisao, [id]: proximaRevisao(s.revisao[id], nota) },
        })),

      zerarRevisao: () => set({ revisao: {} }),

      registrarQuiz: (sistema, acertos, total) => {
        const anterior = get().quiz[sistema] || { acertos: 0, total: 0, melhor: 0 };
        const taxa = total ? acertos / total : 0;
        set((s) => ({
          quiz: {
            ...s.quiz,
            [sistema]: {
              acertos: anterior.acertos + acertos,
              total: anterior.total + total,
              melhor: Math.max(anterior.melhor, taxa),
            },
          },
        }));
      },
    }),
    {
      name: "atlas-anatomico-v1",
      storage: armazenamentoSeguro,
      // só os dados do estudante são salvos; a cena começa limpa a cada visita
      partialize: (s) => ({
        anotacoes: s.anotacoes,
        favoritas: s.favoritas,
        quiz: s.quiz,
        sexo: s.sexo,
        realismo: s.realismo,
      }),
    },
  ),
);

// depuração (só no servidor de desenvolvimento)
if (import.meta.env.DEV && typeof window !== "undefined") window.__atlas = useAtlas;
