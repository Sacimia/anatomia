// Orientação da câmera: em que vista anatômica o usuário está olhando.
//
// Convenções do modelo: Y para cima (superior), +Z para a frente (anterior)
// e o lado DIREITO do corpo em −X. A direção usada é a do alvo para a câmera,
// ou seja, de onde se olha o corpo.

import * as THREE from "three";

/** Eixos anatômicos em coordenadas do mundo. */
export const EIXOS = {
  sup: new THREE.Vector3(0, 1, 0),
  inf: new THREE.Vector3(0, -1, 0),
  ant: new THREE.Vector3(0, 0, 1),
  post: new THREE.Vector3(0, 0, -1),
  dir: new THREE.Vector3(-1, 0, 0),
  esq: new THREE.Vector3(1, 0, 0),
};

/** Rótulos curtos da bússola. */
export const ROTULOS_DOS_EIXOS = {
  sup: "Sup",
  inf: "Inf",
  ant: "Ant",
  post: "Post",
  dir: "D",
  esq: "E",
};

const VISTAS_PURAS = [
  ["anterior", "Anterior", EIXOS.ant],
  ["posterior", "Posterior", EIXOS.post],
  ["lateral-direita", "Lateral direita", EIXOS.dir],
  ["lateral-esquerda", "Lateral esquerda", EIXOS.esq],
  ["superior", "Superior", EIXOS.sup],
  ["inferior", "Inferior", EIXOS.inf],
];

/**
 * Classifica a direção (alvo → câmera, normalizada) numa vista anatômica.
 * Devolve { chave, nome }: chave é a vista pura mais próxima (para acender o
 * botão correspondente) ou "" quando a vista é oblíqua.
 */
export function classificarVista(d) {
  const notas = VISTAS_PURAS.map(([chave, nome, eixo]) => ({
    chave,
    nome,
    nota: d.dot(eixo),
  })).sort((a, b) => b.nota - a.nota);

  const [melhor, segunda] = notas;
  if (melhor.nota > 0.9) return { chave: melhor.chave, nome: melhor.nome };

  const horizontal = (c) => !["superior", "inferior"].includes(c);
  const frenteOuTras = (c) => c === "anterior" || c === "posterior";
  const lateral = (c) => c.startsWith("lateral");

  // anterolateral / posterolateral
  if (horizontal(melhor.chave) && horizontal(segunda.chave)) {
    const fr = frenteOuTras(melhor.chave) ? melhor : segunda;
    const la = lateral(melhor.chave) ? melhor : segunda;
    if (frenteOuTras(fr.chave) && lateral(la.chave) && segunda.nota > 0.3) {
      const prefixo = fr.chave === "anterior" ? "Anterolateral" : "Posterolateral";
      const lado = la.chave.endsWith("direita") ? "direita" : "esquerda";
      // inclinação vertical marcada
      const v = d.y > 0.45 ? ", de cima" : d.y < -0.45 ? ", de baixo" : "";
      return { chave: "", nome: `${prefixo} ${lado}${v}` };
    }
  }

  // olhando de cima ou de baixo, mas inclinado
  if (!horizontal(melhor.chave) || Math.abs(d.y) > 0.45) {
    const h = notas.find((n) => horizontal(n.chave));
    const vertical = d.y > 0 ? "superior" : "inferior";
    if (!horizontal(melhor.chave)) {
      return {
        chave: "",
        nome: `${capital(vertical)}, inclinada (${h.nome.toLowerCase()})`,
      };
    }
    return { chave: "", nome: `${melhor.nome}, de ${d.y > 0 ? "cima" : "baixo"}` };
  }

  return { chave: melhor.chave, nome: `${melhor.nome} (oblíqua)` };
}

function capital(t) {
  return t[0].toUpperCase() + t.slice(1);
}

/**
 * Para a legenda: que direção anatômica aponta para a esquerda e para cima
 * da tela. Usa os vetores da câmera (direita e cima) no mundo.
 */
export function direcoesNaTela(camera) {
  const direita = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
  const cima = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
  // em empate (câmera a 45°), prefere superior/inferior para "cima"
  const peso = (nome, v, eixo) =>
    v.dot(eixo) + (nome === "sup" || nome === "inf" ? 0.08 : 0);
  const maisProximo = (v) =>
    Object.entries(EIXOS).sort((a, b) => peso(b[0], v, b[1]) - peso(a[0], v, a[1]))[0][0];
  return {
    esquerda: maisProximo(direita.clone().negate()),
    direita: maisProximo(direita),
    cima: maisProximo(cima),
  };
}

export const NOME_DO_EIXO = {
  sup: "superior",
  inf: "inferior",
  ant: "anterior",
  post: "posterior",
  dir: "lado direito",
  esq: "lado esquerdo",
};
