// Pelve feminina: deformação suave da região pélvica do modelo (masculino).
//
// O mesmo campo de deslocamento é aplicado a todos os sistemas (ossos,
// músculos, ligamentos, vasos, nervos, órgãos), então inserções, articulações
// e órgãos continuam encaixados. O acetábulo fica parado (o fêmur não sai do
// lugar) e o campo some longe da pelve. Coordenadas do modelo (metros, Y para
// cima, +Z anterior); calibrado em scripts/pelve_feminina.py.
//
// O que muda, como na pelve feminina típica:
// - abertura superior mais larga (estreito superior oval no sentido transverso);
// - ângulo subpúbico maior (arco em "U", cerca de 90°): ramos isquiopúbicos e
//   túberes isquiáticos afastados;
// - espinhas isquiáticas mais afastadas;
// - sacro mais largo e mais curto; cóccix mais para trás;
// - asas do ílio mais abertas.

const ACET = [0.078, 0.822, 0.092];

function ss(a, b, x) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

function g(x, c, s) {
  const u = (x - c) / s;
  return Math.exp(-(u * u) / 2);
}

/** Caixa (coordenadas do modelo) fora da qual o campo é zero. */
export const CAIXA_PELVE = { min: [-0.2, 0.68, -0.06], max: [0.2, 1.05, 0.26] };

/** Deslocamento [dx, dy, dz] de um ponto do modelo. */
export function deslocamentoPelvico(x, y, z) {
  if (y < 0.69 || y > 1.04) return null;
  const s = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const ex = x - s * ACET[0];
  const ey = y - ACET[1];
  const ez = z - ACET[2];
  const mascara = 1 - Math.exp(-(ex * ex + ey * ey + ez * ez) / (2 * 0.032 * 0.032));
  const lado = ss(0, 0.03, ax) * (1 - ss(0.085, 0.105, ax));
  let dx = 0.013 * g(y, 0.875, 0.032) * lado;
  dx += 0.024 * g(y, 0.768, 0.026) * ss(0.004, 0.055, ax) * (1 - ss(0.075, 0.095, ax));
  dx +=
    0.009 *
    g(y, 0.8, 0.022) *
    ss(0.02, 0.05, ax) *
    (1 - ss(0.07, 0.09, ax)) *
    ss(0.1, 0.06, z);
  const sacro = ss(0.1, 0.075, z) * g(y, 0.86, 0.045) * (1 - ss(0.06, 0.08, ax));
  dx = dx * s + x * 0.14 * sacro;
  dx += s * 0.013 * ss(0.9, 0.96, y) * ss(0.05, 0.12, ax);
  const dy = -(y - 0.86) * 0.06 * sacro;
  const dz = -0.007 * g(y, 0.8, 0.022) * ss(0.06, 0.035, z) * (1 - ss(0.02, 0.04, ax));
  const k = mascara * ss(0.7, 0.74, y) * (1 - ss(0.99, 1.03, y));
  if (k < 1e-4) return null;
  return [dx * k, dy * k, dz * k];
}

/** Ponto [x,y,z] já deslocado (para marcadores e pontos do quiz). */
export function pontoPelvico(p) {
  const d = deslocamentoPelvico(p[0], p[1], p[2]);
  return d ? [p[0] + d[0], p[1] + d[1], p[2] + d[2]] : p;
}
