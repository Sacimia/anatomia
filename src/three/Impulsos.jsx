// Impulsos nervosos no atlas 3D: "cometas" de luz percorrendo as vias de
// condução e o arco reflexo patelar, no sentido em que o sinal viaja.
// Vermelho: vias motoras (descem); azul: tato fino e propriocepção (sobem);
// verde: dor e temperatura (sobem); roxo/vermelho no arco reflexo.

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const COR = {
  motor: "#ff4a3d",
  sensitivo: "#4f8dff",
  dor: "#33d17a",
  aferente: "#4f8dff",
  eferente: "#ff4a3d",
};
const VEL = 0.11; // m/s
const ENTRE = 0.16; // distância entre dois impulsos na mesma via
const RASTRO = 6; // esferas por cometa
const PASSO = 0.003; // distância entre as esferas do rastro

function preparar(lista) {
  const vias = lista.map((t) => {
    const pts = t.p.map((q) => new THREE.Vector3(q[0], q[1], q[2]));
    const acc = [0];
    for (let i = 1; i < pts.length; i++)
      acc.push(acc[i - 1] + pts[i].distanceTo(pts[i - 1]));
    return { ...t, pts, acc, len: acc[acc.length - 1] };
  });
  const cometas = [];
  vias.forEach((v, k) => {
    const n = Math.max(1, Math.round(v.len / ENTRE));
    for (let i = 0; i < n; i++) cometas.push({ k, s: (i / n) * v.len });
  });
  return { vias, cometas };
}

function ponto(v, s, alvo) {
  const { pts, acc } = v;
  const d = Math.min(v.len, Math.max(0, s));
  let i = 1;
  while (i < acc.length - 1 && acc[i] < d) i++;
  const f = (d - acc[i - 1]) / (acc[i] - acc[i - 1] || 1);
  return alvo.lerpVectors(pts[i - 1], pts[i], f);
}

/** Avança os cometas (fora do componente: só mexe em objetos do three.js). */
function avancar(dados, malha, tmp, dt) {
  let idx = 0;
  for (const c of dados.cometas) {
    const v = dados.vias[c.k];
    c.s += VEL * dt;
    if (c.s > v.len + RASTRO * PASSO) c.s -= v.len + RASTRO * PASSO;
    for (let r = 0; r < RASTRO; r++) {
      const s = c.s - r * PASSO;
      const esc = s < 0 || s > v.len ? 0 : 1 - r / RASTRO;
      ponto(v, s, tmp.v);
      tmp.m.makeScale(esc, esc, esc).setPosition(tmp.v);
      malha.setMatrixAt(idx++, tmp.m);
    }
  }
  malha.instanceMatrix.needsUpdate = true;
}

export default function Impulsos({ visivel = true }) {
  const [dados, setDados] = useState(null);
  const malha = useRef();

  useEffect(() => {
    let vivo = true;
    import("../data/impulsos-nervosos.json").then(
      (m) => vivo && setDados(preparar(m.default)),
    );
    return () => {
      vivo = false;
    };
  }, []);

  const geo = useMemo(() => new THREE.SphereGeometry(0.003, 8, 6), []);
  const mat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        toneMapped: false,
      }),
    [],
  );
  const tmp = useMemo(() => ({ m: new THREE.Matrix4(), v: new THREE.Vector3() }), []);

  useEffect(() => {
    if (!dados || !malha.current) return;
    const cor = new THREE.Color();
    let idx = 0;
    for (const c of dados.cometas) {
      cor.set(COR[dados.vias[c.k].tipo] || "#ffffff");
      for (let r = 0; r < RASTRO; r++) malha.current.setColorAt(idx++, cor);
    }
    malha.current.instanceColor.needsUpdate = true;
    malha.current.material.needsUpdate = true;
  }, [dados]);

  useFrame((estado, delta) => {
    if (!dados || !malha.current || !visivel) return;
    estado.invalidate(); // a cena roda sob demanda: pede o próximo quadro enquanto anima
    avancar(dados, malha.current, tmp, Math.min(delta, 0.05));
  });

  if (!dados) return null;
  return (
    <instancedMesh
      ref={malha}
      args={[geo, mat, dados.cometas.length * RASTRO]}
      visible={visivel}
      renderOrder={6}
      frustumCulled={false}
      raycast={() => null}
    />
  );
}
