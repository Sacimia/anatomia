// Descobre quais estruturas visíveis o plano de corte atravessa (ou, numa
// fatia, quais ficam dentro dela) e devolve a lista para o painel do atlas.
// Testa a caixa de cada peça e depois uma amostra dos vértices: uma peça é
// cortada quando tem vértices dos dois lados do plano.

import { useEffect } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";

const V = new THREE.Vector3();
const CAIXA = new THREE.Box3();

function cortaPeca(malha, planos) {
  CAIXA.copy(malha.geometry.boundingBox).applyMatrix4(malha.matrixWorld);
  if (!planos.some((p) => p.intersectsBox(CAIXA))) {
    // numa fatia, a peça inteira pode estar entre os dois planos
    return (
      planos.length > 1 && planos.every((p) => p.distanceToPoint(CAIXA.getCenter(V)) > 0)
    );
  }
  const pos = malha.geometry.attributes.position;
  const passo = Math.max(1, Math.floor(pos.count / 500));
  for (const p of planos) {
    let pos_ = false;
    let neg = false;
    for (let i = 0; i < pos.count; i += passo) {
      V.fromBufferAttribute(pos, i).applyMatrix4(malha.matrixWorld);
      if (p.distanceToPoint(V) > 0) pos_ = true;
      else neg = true;
      if (pos_ && neg) return true;
    }
  }
  return false;
}

function listar(cena, planos) {
  const vistos = new Map();
  cena.traverse((o) => {
    if (!o.isMesh || !o.visible || o.userData.tampa || !o.userData.id) return;
    if (o.material.opacity < 0.2) return;
    let pai = o.parent;
    while (pai) {
      if (!pai.visible) return;
      pai = pai.parent;
    }
    if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    if (!cortaPeca(o, planos)) return;
    const { id, lado, sistema } = o.userData;
    const chave = id;
    const item = vistos.get(chave) || { id, sistema, lados: new Set() };
    if (lado) item.lados.add(lado);
    vistos.set(chave, item);
  });
  return [...vistos.values()].map((i) => ({ ...i, lados: [...i.lados] }));
}

export default function ListaDoCorte({ planos, aoMudar, chave }) {
  const cena = useThree((s) => s.scene);
  useEffect(() => {
    if (!planos?.length) {
      aoMudar([]);
      return;
    }
    // espera o controle parar (e os modelos atualizarem) antes de varrer
    // (chave muda quando os sistemas visíveis mudam)
    const t = setTimeout(() => aoMudar(listar(cena, planos)), 350);
    return () => clearTimeout(t);
  }, [cena, planos, aoMudar, chave]);
  return null;
}
