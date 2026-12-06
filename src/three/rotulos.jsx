// Rótulos presos às estruturas selecionadas.
//
// Os rótulos são elementos HTML comuns sobrepostos ao canvas. A cada quadro,
// o ponto 3D de cada rótulo é projetado na tela e o elemento é reposicionado
// direto no DOM (sem re-renderizar o React).

import { createContext, useEffect } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";

/** { registrar(sistema, lista), elementos: Map } — fornecido pela <Cena />. */
export const RotulosContext = createContext(null);

const ponto = new THREE.Vector3();

/**
 * Dentro do Canvas: reposiciona os elementos dos rótulos.
 * rotulos: [{ chave, malha, ponto? }] — sem "ponto", usa o centro da malha.
 * "ponto" está nas coordenadas do modelo (as mesmas de userData.centro).
 */
export function AtualizadorDeRotulos({ rotulos, elementos }) {
  const { camera, size, invalidate } = useThree();

  // desenha de novo quando a lista muda
  useEffect(() => invalidate(), [rotulos, invalidate]);

  useFrame(() => {
    // retângulos de texto já posicionados neste quadro (para evitar sobreposição);
    // o acidente em destaque é posicionado primeiro e sempre aparece
    const ocupados = [];
    const ordem = [...rotulos].sort(
      (a, b) =>
        Number(/ativo/.test(b.classe || "")) - Number(/ativo/.test(a.classe || "")),
    );
    for (const r of ordem) {
      const el = elementos.current.get(r.chave);
      if (!el) continue;
      const m = r.malha;
      const d = m.userData;
      // ponto do rótulo (centro da peça ou um acidente ósseo) + deslocamento
      // da vista explodida, em coordenadas do mundo
      ponto
        .copy(r.ponto || d.centro)
        .add(m.position)
        .sub(d.base);
      m.parent.localToWorld(ponto);
      const planos = m.material.clippingPlanes || [];
      const cortado = planos.some((pl) => pl.distanceToPoint(ponto) < 0);
      ponto.project(camera);
      const atras = ponto.z > 1;
      const x = ((ponto.x + 1) / 2) * size.width;
      const y = ((1 - ponto.y) / 2) * size.height;
      el.style.transform = `translate(${x}px, ${y}px)`;
      el.style.visibility = atras || cortado || !m.visible ? "hidden" : "visible";
      // na metade esquerda da tela o texto abre para a esquerda (evita sobreposição)
      // ...mas só se o texto couber; senão abre para o lado com espaço
      const largura = (el.querySelector(".rotulo3d-texto")?.offsetWidth || 0) + 16;
      const metadeEsquerda = x < size.width / 2;
      const abreEsquerda = metadeEsquerda ? x > largura : size.width - x < largura;
      el.classList.toggle("esq", abreEsquerda);

      // texto que colide com outro já posicionado: fica só o ponto
      const texto = el.querySelector(".rotulo3d-texto");
      const w = texto?.offsetWidth || 0;
      const h = texto?.offsetHeight || 0;
      const x0 = abreEsquerda ? x - w - 10 : x + 6;
      const caixa = [x0, y - h / 2, x0 + w, y + h / 2];
      const visivel = el.style.visibility === "visible";
      const colide =
        visivel &&
        ocupados.some(
          (o) => caixa[0] < o[2] && caixa[2] > o[0] && caixa[1] < o[3] && caixa[3] > o[1],
        );
      el.classList.toggle("so-ponto", colide);
      if (visivel && !colide) ocupados.push(caixa);
    }
  });

  return null;
}

/** Fora do Canvas: os elementos HTML dos rótulos. */
export function CamadaDeRotulos({ rotulos, elementos }) {
  return (
    <div className="camada-rotulos" aria-hidden="true">
      {rotulos.map((r) => (
        <div
          key={r.chave}
          className={"rotulo3d" + (r.classe ? " " + r.classe : "")}
          ref={(el) => {
            if (el) elementos.current.set(r.chave, el);
            else elementos.current.delete(r.chave);
          }}
        >
          <span className="rotulo3d-ponto" />
          <span className="rotulo3d-texto">
            {r.texto}
            {r.sub && <em> · {r.sub}</em>}
          </span>
        </div>
      ))}
    </div>
  );
}
