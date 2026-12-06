// Guarda o renderizador da cena principal para salvar imagens.
//
// Em vez de manter o buffer de desenho preservado o tempo todo (custo contínuo
// de memória e desempenho), desenhamos um quadro e lemos a imagem na mesma hora.

export const captura = { gl: null, scene: null, camera: null };

export function salvarImagemDaCena(nomeDoArquivo = "atlas-anatomico.png") {
  const { gl, scene, camera } = captura;
  if (!gl) return false;
  gl.render(scene, camera);
  const link = document.createElement("a");
  link.download = nomeDoArquivo;
  link.href = gl.domElement.toDataURL("image/png");
  link.click();
  return true;
}
