// Informa o centro (coordenadas do mundo) da peça selecionada, para o atlas
// poder posicionar o plano de corte exatamente através dela.

import { useEffect } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { nosDaFicha } from "../data/estruturas";

export default function CentroDaSelecao({ selecionada, aoMudar, chave }) {
  const cena = useThree((s) => s.scene);
  useEffect(() => {
    if (!selecionada?.id) {
      aoMudar(null);
      return;
    }
    const ids = new Set([selecionada.id, ...nosDaFicha(selecionada.id)]);
    // espera o modelo carregar (pode levar alguns instantes)
    let tentativas = 0;
    let t;
    const medir = () => {
      const caixa = new THREE.Box3();
      cena.traverse((o) => {
        const d = o.userData;
        if (!o.isMesh || d.tampa || !ids.has(d.id)) return;
        if (selecionada.lado && d.lado && d.lado !== selecionada.lado) return;
        if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
        o.updateWorldMatrix(true, false);
        caixa.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld));
      });
      if (!caixa.isEmpty()) aoMudar(caixa.getCenter(new THREE.Vector3()));
      else if (tentativas++ < 25) t = setTimeout(medir, 300);
      else aoMudar(null);
    };
    t = setTimeout(medir, 50);
    return () => clearTimeout(t);
  }, [cena, selecionada, aoMudar, chave]);
  return null;
}
