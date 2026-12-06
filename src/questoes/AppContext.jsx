// Contexto global: estado salvo, navegação, avisos (toast) e visualizador de imagens.

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { carregarEstado, salvarEstado } from "./lib/progress";

const AppContext = createContext(null);

export function useApp() {
  return useContext(AppContext);
}

export function AppProvider({ children }) {
  // Estado salvo no navegador (progresso, filtros, simulado em andamento...)
  const [S, setS] = useState(carregarEstado);

  // Tela atual e seus parâmetros
  const [rota, setRota] = useState({ view: "home", params: {} });

  // Avisos temporários
  const [toasts, setToasts] = useState([]);

  // Sobreposições: { tipo: "viewer", peca } ou { tipo: "compare", pecas }
  const [overlay, setOverlay] = useState(null);

  // Salva sempre que o estado muda
  useEffect(() => {
    salvarEstado(S);
  }, [S]);

  /**
   * Atualiza o estado. A função recebe uma cópia ("rascunho") que pode ser
   * alterada livremente; a cópia vira o novo estado.
   */
  const update = useCallback((alterar) => {
    setS((anterior) => {
      const rascunho = structuredClone(anterior);
      alterar(rascunho);
      return rascunho;
    });
  }, []);

  const go = useCallback((view, params = {}) => {
    setRota({ view, params });
    window.scrollTo(0, 0);
  }, []);

  const toast = useCallback((mensagem) => {
    const id = Math.random();
    setToasts((t) => [...t, { id, mensagem }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2200);
  }, []);

  const abrirVisualizador = useCallback((peca) => {
    setOverlay({ tipo: "viewer", peca });
  }, []);

  const abrirComparacao = useCallback((pecas) => {
    setOverlay({ tipo: "compare", pecas });
  }, []);

  const fecharOverlay = useCallback(() => setOverlay(null), []);

  const valor = {
    S,
    update,
    rota,
    go,
    toast,
    toasts,
    overlay,
    abrirVisualizador,
    abrirComparacao,
    fecharOverlay,
  };

  return <AppContext.Provider value={valor}>{children}</AppContext.Provider>;
}
