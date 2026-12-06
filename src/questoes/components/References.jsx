/** Bloco recolhível com referências bibliográficas e tags da questão. */
export default function References({ q }) {
  return (
    <details className="refs">
      <summary>Referências e tags</summary>
      <ul>
        {q.refs.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
      <div className="chips" style={{ marginTop: 8 }}>
        {q.tags.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>
    </details>
  );
}
