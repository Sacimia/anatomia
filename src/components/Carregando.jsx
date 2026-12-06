import { useProgress } from "@react-three/drei";

/** Aviso de download dos modelos 3D (aparece só enquanto carrega). */
export default function Carregando() {
  const { active, progress } = useProgress();
  if (!active) return null;
  return <div className="carregando">Carregando modelos 3D… {Math.round(progress)}%</div>;
}
