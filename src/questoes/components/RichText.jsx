/**
 * Mostra um texto que pode conter itálico no formato <i>...</i>
 * (alguns comentários do banco usam isso), sem usar innerHTML.
 */
export default function RichText({ texto }) {
  const partes = String(texto).split(/(<i>.*?<\/i>)/g);
  return partes.map((parte, i) => {
    const m = parte.match(/^<i>(.*?)<\/i>$/);
    return m ? <i key={i}>{m[1]}</i> : parte;
  });
}
