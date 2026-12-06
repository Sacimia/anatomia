// Fluxo de sangue no atlas 3D: pontinhos que correm pelos vasos no sentido
// da circulação (vermelho nas artérias, azul nas veias). As artérias pulsam
// no ritmo do coração (75 bpm). Usa uma única InstancedMesh: leve mesmo em
// computadores modestos.

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const ESPACO = 0.012; // um ponto a cada 1,2 cm de vaso
const VEL = { a: 0.07, v: 0.04 }; // m/s (desacelerado para ver)
const COR = { a: new THREE.Color("#e0312b"), v: new THREE.Color("#2f63d6") };
const CICLO = 0.8; // s

function preparar(trajetos) {
  const vasos = trajetos.map((t) => {
    const pts = t.p.map((q) => new THREE.Vector3(q[0], q[1], q[2]));
    const acc = [0];
    for (let i = 1; i < pts.length; i++)
      acc.push(acc[i - 1] + pts[i].distanceTo(pts[i - 1]));
    return { ...t, pts, acc, len: acc[acc.length - 1] };
  });
  const particulas = [];
  vasos.forEach((v, k) => {
    const n = Math.max(2, Math.round(v.len / ESPACO));
    for (let i = 0; i < n; i++)
      particulas.push({ k, s: (i / n) * v.len + Math.random() * ESPACO * 0.5 });
  });
  return { vasos, particulas };
}

function ponto(v, s, alvo) {
  const { pts, acc } = v;
  let i = 1;
  while (i < acc.length - 1 && acc[i] < s) i++;
  const f = (s - acc[i - 1]) / (acc[i] - acc[i - 1] || 1);
  return alvo.lerpVectors(pts[i - 1], pts[i], Math.min(1, Math.max(0, f)));
}

/** Avança todas as partículas (fora do componente: só mexe em objetos do three.js). */
function avancar(dados, malha, tmp, dt) {
  tmp.t = (tmp.t + dt) % CICLO;
  // pulso arterial: rápido na sístole (primeiro terço do ciclo), lento na diástole
  const pulso = tmp.t / CICLO < 0.35 ? 1.9 : 0.5;
  dados.particulas.forEach((p, i) => {
    const v = dados.vasos[p.k];
    p.s += VEL[v.tipo] * (v.tipo === "a" ? pulso : 1) * dt;
    if (p.s > v.len) p.s -= v.len;
    ponto(v, p.s, tmp.v);
    tmp.m.makeTranslation(tmp.v.x, tmp.v.y, tmp.v.z);
    malha.setMatrixAt(i, tmp.m);
  });
  malha.instanceMatrix.needsUpdate = true;
}

export default function FluxoSangue({ visivel = true }) {
  const [dados, setDados] = useState(null);
  const malha = useRef();

  useEffect(() => {
    let vivo = true;
    import("../data/trajetos-sangue.json").then(
      (m) => vivo && setDados(preparar(m.default)),
    );
    return () => {
      vivo = false;
    };
  }, []);

  const geo = useMemo(() => new THREE.SphereGeometry(0.0022, 6, 4), []);
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ toneMapped: false }), []);

  useEffect(() => {
    if (!dados || !malha.current) return;
    dados.particulas.forEach((p, i) =>
      malha.current.setColorAt(i, COR[dados.vasos[p.k].tipo]),
    );
    malha.current.instanceColor.needsUpdate = true;
    // a cor por instância só entra no shader se o material for recompilado
    malha.current.material.needsUpdate = true;
  }, [dados]);

  const tmp = useMemo(
    () => ({ m: new THREE.Matrix4(), v: new THREE.Vector3(), t: 0 }),
    [],
  );

  useFrame((estado, delta) => {
    if (!dados || !malha.current || !visivel) return;
    estado.invalidate(); // a cena roda sob demanda: pede o próximo quadro enquanto anima
    avancar(dados, malha.current, tmp, Math.min(delta, 0.05));
  });

  if (!dados) return null;
  return (
    <instancedMesh
      ref={malha}
      args={[geo, mat, dados.particulas.length]}
      visible={visivel}
      renderOrder={5}
      frustumCulled={false}
      raycast={() => null}
    />
  );
}
