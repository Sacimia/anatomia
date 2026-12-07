// Livrinho: o estudante envia o PDF da matéria ou do roteiro, o site encontra
// as partes do corpo citadas e devolve um PDF com a imagem 3D e a ficha de cada
// uma. Tudo acontece no navegador: o arquivo não sai do computador.

import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useProgress } from "@react-three/drei";
import Cena from "../three/Cena";
import SistemaModelo from "../three/SistemaModelo";
import { captura } from "../three/captura";
import { ESTRUTURA_POR_ID, nosDaFicha } from "../data/estruturas";
import { SISTEMAS, SISTEMA_POR_ID } from "../data/sistemas";
import { lerPdf } from "../lib/prova/extrair";
import { reconhecer } from "../lib/prova/catalogo";
import { ITENS_POR_FICHA } from "../lib/roteiroFichas";
import { vistaDaFicha, ladoInicial } from "../lib/vistaDaFicha";

const ORDEM_SISTEMA = Object.fromEntries(SISTEMAS.map((s, i) => [s.id, i]));
const NOME_DA_VISTA = {
  anterior: "vista anterior",
  posterior: "vista posterior",
  superior: "vista superior",
  inferior: "vista inferior",
  "lateral-direita": "vista lateral direita",
  "lateral-esquerda": "vista lateral esquerda",
  "posterolateral-direita": "vista posterolateral direita",
};
const LARGURA = 640;
const ALTURA = 480;

const ordenar = (ids) =>
  ids
    .map((id) => ESTRUTURA_POR_ID[id])
    .filter(Boolean)
    .sort(
      (a, b) =>
        (ORDEM_SISTEMA[a.sistema] ?? 99) - (ORDEM_SISTEMA[b.sistema] ?? 99) ||
        a.nome.localeCompare(b.nome, "pt-BR"),
    );

const proximoQuadro = () => new Promise((ok) => requestAnimationFrame(() => ok()));
const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));

/** A mesma composição de modelos da ficha (estrutura em destaque e contexto). */
function FiguraDaFicha({ e, lado }) {
  const selecionada = useMemo(() => ({ id: e.id, lado }), [e.id, lado]);
  return (
    <>
      <SistemaModelo sistema={e.sistema} selecionada={selecionada} raioX sexo={e.sexo || null} />
      {e.sistema === "articular" ? (
        <SistemaModelo
          sistema="esqueletico"
          comArticular
          opacidade={e.tipo === "articulacao" ? 0.45 : 1}
          selecionada={selecionada}
          raioX
        />
      ) : (
        e.sistema !== "esqueletico" && <SistemaModelo sistema="esqueletico" opacidade={0.14} />
      )}
      {e.sistema === "genital-feminino" && (
        <SistemaModelo sistema="tegumentar" opacidade={0.1} sexo="feminino" />
      )}
    </>
  );
}

/** Lê o canvas da cena sobre o fundo creme (JPEG não tem transparência). */
function fotografar(canvas) {
  const c = document.createElement("canvas");
  c.width = canvas.width;
  c.height = canvas.height;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(c.width / 2, c.height * 0.45, 10, c.width / 2, c.height / 2, c.width * 0.7);
  grad.addColorStop(0, "#fbf7ef");
  grad.addColorStop(1, "#ece3d3");
  g.fillStyle = grad;
  g.fillRect(0, 0, c.width, c.height);
  g.drawImage(canvas, 0, 0);
  return c.toDataURL("image/jpeg", 0.86);
}

export default function Livrinho() {
  const [etapa, setEtapa] = useState("enviar"); // enviar | escolher | gerando | pronto
  const [lendo, setLendo] = useState(null);
  const [erro, setErro] = useState("");
  const [achadas, setAchadas] = useState([]); // fichas encontradas, em ordem
  const [marcadas, setMarcadas] = useState(new Set());
  const [titulo, setTitulo] = useState("");
  const [origem, setOrigem] = useState("");
  const [comImagens, setComImagens] = useState(true);
  const [comClinica, setComClinica] = useState(true);
  const [progresso, setProgresso] = useState({ feito: 0, total: 0, nome: "" });
  const [atual, setAtual] = useState(null); // { e, lado, foco }
  const [arquivoPronto, setArquivoPronto] = useState(null);
  const cenaRef = useRef(null);
  const cancelar = useRef(false);
  const entrada = useRef(null);

  function escolher(ids, tit, orig) {
    const lista = ordenar(ids);
    setAchadas(lista);
    setMarcadas(new Set(lista.map((e) => e.id)));
    setTitulo(tit);
    setOrigem(orig);
    setEtapa("escolher");
  }

  async function lerArquivos(arquivos) {
    if (!arquivos?.length) return;
    setErro("");
    const acumulado = new Map();
    let semTexto = 0;
    let paginas = 0;
    try {
      for (const arq of arquivos) {
        setLendo({ nome: arq.name, pagina: 0, total: 0 });
        const { paginas: pgs } = await lerPdf(arq, (pagina, total) =>
          setLendo({ nome: arq.name, pagina, total }),
        );
        paginas += pgs.length;
        semTexto += pgs.filter((p) => p.texto.length < 80).length;
        reconhecer(pgs.map((p) => p.texto).join("\n"), acumulado);
      }
    } catch {
      setLendo(null);
      setErro("Não foi possível ler esse arquivo. Confira se é um PDF.");
      return;
    }
    setLendo(null);
    const ids = [...acumulado.keys()].filter((id) => ESTRUTURA_POR_ID[id]);
    if (!ids.length) {
      setErro(
        semTexto === paginas
          ? "O PDF parece ser só imagem (slides ou digitalização): não há texto para ler. Tente o PDF original ou use o roteiro prático."
          : "Não encontrei partes do corpo humano nesse arquivo.",
      );
      return;
    }
    // título a partir do nome do arquivo: sem extensão, sem códigos longos, com espaços
    const nomes = [...arquivos]
      .map((a) =>
        a.name
          .replace(/\.pdf$/i, "")
          .replace(/^[0-9a-f]{8}-/i, "")
          .replace(/_[0-9a-f]{16,}$/i, "")
          .replace(/[_]+/g, " ")
          .trim(),
      )
      .join(", ");
    escolher(ids, nomes, [...arquivos].map((a) => a.name).join(", "));
  }

  /** Põe a estrutura na cena e espera ela estar enquadrada. */
  function mostrar(e) {
    return new Promise((ok) => {
      let feito = false;
      const vista = vistaDaFicha(e);
      const fim = (achou) => {
        if (feito) return;
        feito = true;
        ok({ achou, vista });
      };
      const lado = ladoInicial(e);
      const pecas = e.tipo === "articulacao" ? e.filhos.flatMap((f) => nosDaFicha(f)) : [];
      setAtual({
        e,
        lado,
        foco: {
          ...(pecas.length ? { ids: pecas } : { id: e.id }),
          lado,
          vista,
          semTransicao: true,
          tentativas: 100, // até 20 s: o modelo do sistema pode estar carregando
          aoEnquadrar: fim,
          t: Date.now(),
        },
      });
      setTimeout(() => fim(false), 25000);
    });
  }

  async function gerar() {
    const lista = achadas.filter((e) => marcadas.has(e.id));
    if (!lista.length) return;
    cancelar.current = false;
    setEtapa("gerando");
    setArquivoPronto(null);
    const itens = [];
    for (let i = 0; i < lista.length; i++) {
      if (cancelar.current) break;
      const e = lista[i];
      setProgresso({ feito: i, total: lista.length, nome: e.nome });
      let imagem = null;
      let vista = null;
      if (comImagens && (e.nos?.length || e.tipo === "articulacao")) {
        const r = await mostrar(e);
        if (r.achou) {
          // espera os modelos terminarem de carregar e a cena desenhar
          for (let k = 0; k < 100 && useProgress.getState().active; k++) await esperar(200);
          await esperar(120);
          await proximoQuadro();
          await proximoQuadro();
          if (captura.gl) {
            captura.gl.render(captura.scene, captura.camera);
            imagem = fotografar(captura.gl.domElement);
            vista = NOME_DA_VISTA[r.vista] || "vista " + r.vista.replace(/-/g, " ");
          }
        }
      }
      itens.push({ ficha: e, imagem, vista });
    }
    setAtual(null);
    if (cancelar.current) {
      setEtapa("escolher");
      return;
    }
    setProgresso({ feito: lista.length, total: lista.length, nome: "Montando o PDF…" });
    await esperar(50);
    const { criarLivrinho } = await import("../lib/livrinho/pdf");
    const doc = await criarLivrinho(itens, { titulo, origem, clinica: comClinica });
    const blob = doc.output("blob");
    const nomeArq =
      "livrinho-" +
      (titulo || "anatomia")
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .replace(/[^a-zA-Z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
        .toLowerCase()
        .slice(0, 50) +
      ".pdf";
    setArquivoPronto({ url: URL.createObjectURL(blob), nome: nomeArq, tamanho: blob.size, paginas: doc.getNumberOfPages() });
    setEtapa("pronto");
  }

  const porSistema = useMemo(() => {
    const g = [];
    for (const e of achadas) {
      const ult = g[g.length - 1];
      if (ult && ult.sistema === e.sistema) ult.itens.push(e);
      else g.push({ sistema: e.sistema, itens: [e] });
    }
    return g;
  }, [achadas]);

  const alternar = (ids, ligar) =>
    setMarcadas((m) => {
      const n = new Set(m);
      for (const id of ids) ligar ? n.add(id) : n.delete(id);
      return n;
    });

  const minutos = Math.max(1, Math.round((marcadas.size * (comImagens ? 1.2 : 0.05)) / 60));

  return (
    <main className="pagina" style={{ maxWidth: 980 }}>
      <div className="prancha-topo">
        <div className="prancha-num">Estudar</div>
        <h1>Livrinho em PDF</h1>
        <p className="mut">
          Envie o PDF da matéria ou do roteiro: o site encontra as partes do corpo humano citadas e
          monta um livrinho com a imagem 3D de cada uma e as informações da ficha. O arquivo é lido
          aqui no seu navegador e não é enviado para lugar nenhum.
        </p>
      </div>

      {etapa === "enviar" && (
        <div className="livrinho-entrada">
          <button
            className="cartao livrinho-opcao"
            onClick={() => entrada.current?.click()}
            disabled={Boolean(lendo)}
          >
            <span className="livrinho-icone" aria-hidden="true">📄</span>
            <b>Enviar PDF da matéria ou do roteiro</b>
            <small className="mut">Pode escolher mais de um arquivo.</small>
          </button>
          <button
            className="cartao livrinho-opcao"
            onClick={() =>
              escolher(Object.keys(ITENS_POR_FICHA), "Roteiro prático de anatomia", "Roteiro de estudo prático (Anatomia Humana Básica)")
            }
          >
            <span className="livrinho-icone" aria-hidden="true">📋</span>
            <b>Usar o roteiro prático</b>
            <small className="mut">As estruturas do roteiro já cadastrado no site.</small>
          </button>
          <input
            ref={entrada}
            type="file"
            accept="application/pdf,.pdf"
            multiple
            hidden
            onChange={(ev) => {
              lerArquivos([...ev.target.files]);
              ev.target.value = "";
            }}
          />
          {lendo && (
            <p className="aviso" role="status" style={{ gridColumn: "1 / -1" }}>
              Lendo {lendo.nome}… {lendo.total ? `página ${lendo.pagina} de ${lendo.total}` : ""}
            </p>
          )}
          {erro && (
            <p className="aviso erro" role="alert" style={{ gridColumn: "1 / -1" }}>
              {erro}
            </p>
          )}
        </div>
      )}

      {etapa === "escolher" && (
        <>
          <div className="cartao livrinho-opcoes">
            <label>
              Título do livrinho
              <input value={titulo} onChange={(ev) => setTitulo(ev.target.value)} />
            </label>
            <label className="linha peq" style={{ gap: 6 }}>
              <input type="checkbox" checked={comImagens} onChange={(ev) => setComImagens(ev.target.checked)} />
              Imagens do modelo 3D
            </label>
            <label className="linha peq" style={{ gap: 6 }}>
              <input type="checkbox" checked={comClinica} onChange={(ev) => setComClinica(ev.target.checked)} />
              Correlação clínica
            </label>
            <div className="linha">
              <b>
                {marcadas.size} de {achadas.length} estruturas
              </b>
              <span className="mut peq">· cerca de {minutos} min para gerar</span>
              <span className="esp" />
              <button className="btn sm" onClick={() => setEtapa("enviar")}>
                Voltar
              </button>
              <button className="btn pri" onClick={gerar} disabled={!marcadas.size}>
                Gerar livrinho
              </button>
            </div>
          </div>
          <p className="mut peq">
            Encontrei estas partes do corpo no material. Desmarque o que não quiser no livrinho.
          </p>
          {porSistema.map((g) => {
            const sis = SISTEMA_POR_ID[g.sistema];
            const ids = g.itens.map((e) => e.id);
            const todas = ids.every((id) => marcadas.has(id));
            return (
              <section className="cartao livrinho-sistema" key={g.sistema}>
                <label className="linha livrinho-sis-titulo">
                  <input type="checkbox" checked={todas} onChange={(ev) => alternar(ids, ev.target.checked)} />
                  <span className="ponto-cor" style={{ background: sis?.cor }} />
                  <b>{sis?.nome}</b>
                  <small className="mut">
                    {ids.filter((id) => marcadas.has(id)).length}/{ids.length}
                  </small>
                </label>
                <div className="livrinho-itens">
                  {g.itens.map((e) => (
                    <label key={e.id}>
                      <input
                        type="checkbox"
                        checked={marcadas.has(e.id)}
                        onChange={(ev) => alternar([e.id], ev.target.checked)}
                      />
                      {e.nome}
                      {!e.nos?.length && e.tipo !== "articulacao" && (
                        <small className="mut" title="Sem peça no modelo 3D: entra só o texto"> · sem 3D</small>
                      )}
                    </label>
                  ))}
                </div>
              </section>
            );
          })}
        </>
      )}

      {etapa === "gerando" && (
        <div className="cartao livrinho-gerando">
          <b>Gerando o livrinho…</b>
          <div className="barra" style={{ margin: "10px 0" }}>
            <i style={{ width: `${(progresso.feito / Math.max(1, progresso.total)) * 100}%` }} />
          </div>
          <p className="mut peq" style={{ margin: 0 }}>
            {progresso.feito} de {progresso.total} · {progresso.nome}
          </p>
          <p className="mut peq">Deixe esta aba aberta até terminar.</p>
          <button className="btn sm" onClick={() => (cancelar.current = true)}>
            Cancelar
          </button>
        </div>
      )}

      {etapa === "pronto" && arquivoPronto && (
        <div className="cartao livrinho-gerando">
          <b>✅ Livrinho pronto!</b>
          <p className="mut">
            {arquivoPronto.paginas} páginas · {(arquivoPronto.tamanho / 1048576).toFixed(1)} MB
          </p>
          <div className="linha">
            <a className="btn pri" href={arquivoPronto.url} download={arquivoPronto.nome}>
              Baixar PDF
            </a>
            <a className="btn" href={arquivoPronto.url} target="_blank" rel="noreferrer">
              Abrir
            </a>
            <button className="btn" onClick={() => setEtapa("escolher")}>
              Mudar a seleção
            </button>
            <button className="btn" onClick={() => setEtapa("enviar")}>
              Outro arquivo
            </button>
          </div>
        </div>
      )}

      {/* palco da câmera: fora da tela, só para fotografar cada estrutura */}
      {atual && (
        <div className="livrinho-palco" ref={cenaRef} style={{ width: LARGURA, height: ALTURA }} aria-hidden="true">
          <Cena foco={atual.foco} zoom={false} bussola={false} principal>
            <FiguraDaFicha e={atual.e} lado={atual.lado} key={atual.e.sistema} />
          </Cena>
        </div>
      )}

      <p className="mut peq" style={{ marginTop: 24 }}>
        As imagens vêm dos modelos BodyParts3D (CC BY-SA 2.1 Japão), e os créditos vão na capa do
        livrinho. <Link to="/creditos">Créditos</Link>
      </p>
    </main>
  );
}
