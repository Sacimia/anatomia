/** Duas peças do atlas lado a lado, em tela cheia. */
export default function CompareViewer({ pecas, onClose }) {
  return (
    <div
      className="viewer"
      style={{ gridTemplateColumns: "1fr", gridTemplateRows: "auto 1fr" }}
    >
      <div className="row" style={{ padding: 12 }}>
        <b>Comparação</b>
        <span className="sp" />
        <button className="btn sm" onClick={onClose}>
          ✕ Fechar
        </button>
      </div>

      <div className="cmp" style={{ padding: "0 12px 12px", overflow: "auto" }}>
        {pecas.map((a) => (
          <div key={a.f + a.t}>
            <img
              src={a.src}
              alt=""
              style={{ width: "100%", borderRadius: 10, background: "#000" }}
            />
            <div style={{ marginTop: 6 }}>
              <b>{a.t}</b>
              <div className="small" style={{ color: "#9aa6ba" }}>
                {a.v} · {a.cr}
              </div>
              {a.leg.length > 0 && (
                <div className="small" style={{ color: "#c7cfdc", marginTop: 6 }}>
                  {a.leg.join(" · ")}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
