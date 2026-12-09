// Livrinho: o estudante envia o PDF da matéria ou do roteiro, o site encontra
// as partes do corpo citadas e devolve um PDF com a imagem 3D e a ficha de cada
// uma. Tudo acontece no navegador: o arquivo não sai do computador.

import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useProgress } from "@react-three/drei";
import Cena from "../three/Cena";
import SistemaModelo from "../three/SistemaModelo";
import { captura } from "../three/captura";
import * as THREE from "three";
import { nosDaFicha } from "../data/estruturas";
import { SISTEMA_POR_ID } from "../data/sistemas";
import { lerPdf, prepararImagem } from "../lib/prova/extrair";
import { lerTextoDaImagem } from "../lib/livrinho/ocr";
import { criarPlanosDeCorte } from "../three/tampas";
import { vistaDaFicha, ladoInicial } from "../lib/vistaDaFicha";
import { entradasDoRoteiro, entradasDoTexto, entradasDasProvas } from "../lib/livrinho/entradas";
import { modoRoteiroLigado } from "../lib/modoRoteiro";
import { CENTRO_DO_CORPO } from "../lib/modelos";
import { temIlustracaoOssiculo, imagemOssiculos } from "../components/Ossiculos";
import { temEsquemaDaOrelha, imagemDoEsquemaDaOrelha } from "../components/EsquemaOrelha";

/** Vistas extras de cada estrutura, além da figura completa. */
const VISTAS_EXTRAS = [
  ["isolado", "Isolado", null],
  ["transversal", "Corte transversal", "superior"],
  ["sagital", "Corte sagital", "lateral-direita"],
  ["coronal", "Corte coronal", "anterior"],
];
const ESCALA_DO_EIXO = { sagital: ["x", 0.34], coronal: ["z", 0.16], transversal: ["y", 0.84] };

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

const temFigura = (ent) =>
  ent.tipo === "acidente" ? Boolean(ent.foco) : ent.e.nos?.length > 0 || ent.e.tipo === "articulacao";

const proximoQuadro = () => new Promise((ok) => requestAnimationFrame(() => ok()));
const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));

/** A mesma composição de modelos da ficha (estrutura em destaque e contexto). */
function FiguraDaFicha({ e, destaque, modo = "completo", planos = null }) {
  const chave = JSON.stringify(destaque);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const selecionada = useMemo(() => destaque, [chave]);
  if (modo === "isolado") {
    // só a estrutura, sem o resto do corpo
    return e.sistema === "articular" ? (
      <>
        <SistemaModelo sistema="articular" selecionada={selecionada} isolar />
        <SistemaModelo sistema="esqueletico" comArticular selecionada={selecionada} isolar />
      </>
    ) : (
      <SistemaModelo sistema={e.sistema} selecionada={selecionada} isolar sexo={e.sexo || null} />
    );
  }
  if (planos) {
    // corte: peças opacas, com a face cortada preenchida (tampas)
    return (
      <>
        <SistemaModelo
          sistema={e.sistema}
          selecionada={selecionada}
          planoDeCorte={planos}
          tampas
          realceForte
          sexo={e.sexo || null}
        />
        {e.sistema !== "esqueletico" && (
          <SistemaModelo
            sistema="esqueletico"
            comArticular={e.sistema === "articular"}
            planoDeCorte={planos}
            tampas
            selecionada={e.sistema === "articular" ? selecionada : null}
          />
        )}
      </>
    );
  }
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
        e.sistema !== "esqueletico" &&
        (e.referencia ? (
          // peça sem malha própria (ex.: cóclea): acende o osso de referência
          <SistemaModelo sistema="esqueletico" selecionada={selecionada} raioX />
        ) : (
          <SistemaModelo sistema="esqueletico" opacidade={0.14} />
        ))
      )}
      {e.sistema === "genital-feminino" && (
        <SistemaModelo sistema="tegumentar" opacidade={0.1} sexo="feminino" />
      )}
    </>
  );
}

/** Lê o canvas da cena sobre o fundo creme (JPEG não tem transparência). */
function fotografar(canvas, marca) {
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
  if (marca) {
    // ponto do acidente, como o marcador da ficha, com o nome ao lado
    const r = Math.round(c.width / 60);
    g.lineWidth = r / 2.5;
    g.strokeStyle = "#fff";
    g.fillStyle = "#e0532f";
    g.beginPath();
    g.arc(marca.x, marca.y, r, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.font = `600 ${Math.round(r * 2.1)}px Arial, sans-serif`;
    const w = g.measureText(marca.nome).width;
    const esquerda = marca.x + r * 2 + w + 16 > c.width;
    const x = esquerda ? marca.x - r * 2 - w - 12 : marca.x + r * 2;
    const y = marca.y - r * 1.6;
    g.fillStyle = "rgba(255,255,255,0.92)";
    g.strokeStyle = "#e0532f";
    g.lineWidth = 2;
    g.beginPath();
    g.roundRect?.(x - 6, y - r * 0.4, w + 12, r * 3.2, 6);
    g.fill();
    g.stroke();
    g.fillStyle = "#3a2a22";
    g.textBaseline = "middle";
    g.fillText(marca.nome, x, y + r * 1.2);
  }
  return c.toDataURL("image/jpeg", 0.86);
}

export default function Livrinho() {
  const [etapa, setEtapa] = useState("enviar"); // enviar | escolher | gerando | pronto
  const [lendo, setLendo] = useState(null);
  const [erro, setErro] = useState("");
  const [achadas, setAchadas] = useState([]); // entradas encontradas, na ordem do material
  const [marcadas, setMarcadas] = useState(new Set());
  const [titulo, setTitulo] = useState("");
  const [origem, setOrigem] = useState("");
  const [comImagens, setComImagens] = useState(true);
  const [comClinica, setComClinica] = useState(true);
  const [extras, setExtras] = useState({ isolado: true }); // vistas além da completa
  // partes do livro (todas ligadas por padrão)
  const [partes, setPartes] = useState({
    capitulos: true,
    questoes: true,
    indice: true,
    autoavaliacao: true,
    simulado: false,
  });
  const [progresso, setProgresso] = useState({ feito: 0, total: 0, nome: "" });
  const [atual, setAtual] = useState(null); // { e, lado, foco }
  const [arquivoPronto, setArquivoPronto] = useState(null);
  const cenaRef = useRef(null);
  const cancelar = useRef(false);
  const entrada = useRef(null);

  function escolher(lista, tit, orig) {
    setAchadas(lista);
    setMarcadas(new Set(lista.map((x) => x.chave)));
    setTitulo(tit);
    setOrigem(orig);
    setEtapa("escolher");
  }

  async function lerArquivos(arquivos) {
    if (!arquivos?.length) return;
    setErro("");
    let texto = "";
    let semTexto = 0;
    let paginas = 0;
    try {
      // na ordem em que os arquivos foram escolhidos (e as páginas, na ordem do PDF)
      for (const arq of arquivos) {
        if (arq.type.startsWith("image/")) {
          // foto, print ou slide: lê o texto da imagem (OCR)
          setLendo({ nome: arq.name, pagina: 1, total: 1, ocr: 0 });
          const img = await prepararImagem(arq);
          texto += (await lerTextoDaImagem(img, (p) => setLendo({ nome: arq.name, pagina: 1, total: 1, ocr: p }))) + "\n";
          paginas += 1;
          continue;
        }
        setLendo({ nome: arq.name, pagina: 0, total: 0 });
        const { paginas: pgs, imagens } = await lerPdf(arq, (pagina, total) =>
          setLendo({ nome: arq.name, pagina, total }),
        );
        paginas += pgs.length;
        // páginas sem texto (slides em imagem, digitalização): OCR, mantendo a ordem
        const ocr = {};
        for (const [k, im] of imagens.entries()) {
          setLendo({ nome: arq.name, pagina: im.n, total: pgs.length, ocr: 0, fila: `${k + 1}/${imagens.length}` });
          ocr[im.n] = await lerTextoDaImagem(im.blob, (p) =>
            setLendo({ nome: arq.name, pagina: im.n, total: pgs.length, ocr: p, fila: `${k + 1}/${imagens.length}` }),
          );
        }
        semTexto += pgs.filter((p) => p.texto.length < 80 && !(ocr[p.n] || "").trim()).length;
        texto += pgs.map((p) => (p.texto.length < 80 && ocr[p.n] ? ocr[p.n] : p.texto)).join("\n") + "\n";
      }
    } catch {
      setLendo(null);
      setErro("Não foi possível ler esse arquivo. Confira se é um PDF ou uma imagem (JPG, PNG).");
      return;
    }
    setLendo(null);
    const entradas = entradasDoTexto(texto);
    if (!entradas.length) {
      setErro(
        semTexto === paginas
          ? "Não consegui ler texto nesse arquivo. Se for foto, tente uma imagem mais nítida e bem iluminada."
          : "Não encontrei partes do corpo humano nesse arquivo.",
      );
      return;
    }
    // título a partir do nome do arquivo: sem extensão, sem códigos longos, com espaços
    const nomes = [...arquivos]
      .map((a) =>
        a.name
          .replace(/\.(pdf|png|jpe?g|webp|heic)$/i, "")
          .replace(/^[0-9a-f]{8}-/i, "")
          .replace(/_[0-9a-f]{16,}$/i, "")
          .replace(/[_]+/g, " ")
          .trim(),
      )
      .join(", ");
    escolher(entradas, nomes, [...arquivos].map((a) => a.name).join(", "));
  }

  /** Põe a estrutura (ou o acidente) na cena e espera estar enquadrada. */
  function mostrar(ent, { modo = "completo", planos = null, vistaForcada = null, raioFixo = null } = {}) {
    return new Promise((ok) => {
      let feito = false;
      const e = ent.e;
      const vista = vistaForcada || ent.vista || vistaDaFicha(e);
      const fim = (achou, centro, caixa) => {
        if (feito) return;
        feito = true;
        ok({ achou, vista, centro, caixa });
      };
      let foco;
      let destaque;
      if (ent.tipo === "acidente") {
        foco = ent.foco;
        destaque = foco.ids ? { ids: foco.ids } : { id: e.id, lado: foco.lado };
      } else {
        const lado = ladoInicial(e);
        const pecas = e.tipo === "articulacao" ? e.filhos.flatMap((f) => nosDaFicha(f)) : [];
        foco = { ...(pecas.length ? { ids: pecas } : { id: e.id }), lado };
        destaque = { id: e.id, lado };
      }
      setAtual({
        e,
        destaque,
        modo,
        planos,
        foco: {
          ...foco,
          vista,
          semTransicao: true,
          raioFixo,
          tentativas: 100, // até 20 s: o modelo do sistema pode estar carregando
          aoEnquadrar: fim,
          t: Date.now(),
        },
      });
      setTimeout(() => fim(false), 25000);
    });
  }

  async function gerar() {
    const lista = achadas.filter((x) => marcadas.has(x.chave));
    if (!lista.length) return;
    cancelar.current = false;
    setEtapa("gerando");
    setArquivoPronto(null);
    const itens = [];
    for (let i = 0; i < lista.length; i++) {
      if (cancelar.current) break;
      const ent = lista[i];
      setProgresso({ feito: i, total: lista.length, nome: ent.nome });
      let imagem = null;
      let imagem2 = null;
      let imagemProva = null;
      let vista = null;
      const fotos = [];
      if (comImagens && ent.tipo === "ficha" && temIlustracaoOssiculo(ent.e.id)) {
        // ossículos: esquema desenhado (não existem no modelo) + o temporal no 3D
        imagem2 = await imagemOssiculos(ent.e.id);
      } else if (comImagens && ent.tipo === "ficha" && temEsquemaDaOrelha(ent.e.id)) {
        imagem2 = await imagemDoEsquemaDaOrelha(ent.e.id);
      }
      if (comImagens && temFigura(ent)) {
        const r = await mostrar(ent);
        const temPecaPropria = ent.tipo === "ficha" && !ent.e.referencia; // peças só de referência não têm corte próprio
        if (r.achou) {
          // espera os modelos terminarem de carregar e a cena desenhar
          for (let k = 0; k < 100 && useProgress.getState().active; k++) await esperar(200);
          await esperar(120);
          await proximoQuadro();
          await proximoQuadro();
          if (captura.gl) {
            captura.gl.render(captura.scene, captura.camera);
            let marca = null;
            if (ent.ponto) {
              const v = new THREE.Vector3(...ent.ponto)
                .sub(new THREE.Vector3(...CENTRO_DO_CORPO))
                .project(captura.camera);
              const tela = captura.gl.domElement;
              if (Math.abs(v.x) < 1 && Math.abs(v.y) < 1)
                marca = { x: ((v.x + 1) / 2) * tela.width, y: ((1 - v.y) / 2) * tela.height, nome: ent.nome };
            }
            imagem = fotografar(captura.gl.domElement, marca);
            // simulado em papel: mesma figura, mas o ponto leva só "?"
            imagemProva = marca ? fotografar(captura.gl.domElement, { ...marca, nome: "?" }) : imagem;
            vista = NOME_DA_VISTA[r.vista] || "vista " + r.vista.replace(/-/g, " ");
          }
          // vistas extras: isolado e cortes pelo centro da estrutura
          if (ent.tipo === "ficha" && temPecaPropria)
            for (const [modo, rotulo, vistaDoCorte] of VISTAS_EXTRAS) {
              if (!extras[modo] || cancelar.current) continue;
              let planos = null;
              if (vistaDoCorte) {
                const [eixo, escala] = ESCALA_DO_EIXO[modo];
                const posicao = Math.max(-1, Math.min(1, r.centro[eixo] / escala));
                // fatia fina (1,5 cm) pelo centro da estrutura: aparece como um corte de atlas
                planos = criarPlanosDeCorte({ eixo: modo, posicao, fatia: true, espessura: 0.015 });
              }
              const r2 = await mostrar(ent, {
                modo: vistaDoCorte ? "completo" : "isolado",
                planos,
                vistaForcada: vistaDoCorte,
                // corte transversal: enquadra a largura da peça (não o comprimento)
                raioFixo:
                  modo === "transversal" && r.caixa
                    ? Math.max(0.06, (Math.max(r.caixa.max.x - r.caixa.min.x, r.caixa.max.z - r.caixa.min.z) / 2) * 1.7)
                    : null,
              });
              if (!r2.achou || !captura.gl) continue;
              for (let k = 0; k < 100 && useProgress.getState().active; k++) await esperar(200);
              await esperar(150);
              await proximoQuadro();
              await proximoQuadro();
              captura.gl.render(captura.scene, captura.camera);
              const nomeVista = NOME_DA_VISTA[r2.vista] || "vista " + r2.vista.replace(/-/g, " ");
              fotos.push({ imagem: fotografar(captura.gl.domElement), legenda: `${rotulo} (${nomeVista})` });
            }
        }
      }
      itens.push({ ...ent, ficha: ent.e, imagem, imagem2, imagemProva, vista, fotos });
    }
    setAtual(null);
    if (cancelar.current) {
      setEtapa("escolher");
      return;
    }
    setProgresso({ feito: lista.length, total: lista.length, nome: "Montando o PDF…" });
    await esperar(50);
    const { criarLivrinho } = await import("../lib/livrinho/pdf");
    const doc = await criarLivrinho(itens, { titulo, origem, clinica: comClinica, ...partes });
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
    for (const x of achadas) {
      const ult = g[g.length - 1];
      if (ult && ult.sistema === x.e.sistema) ult.itens.push(x);
      else g.push({ sistema: x.e.sistema, itens: [x] });
    }
    return g;
  }, [achadas]);

  const alternar = (ids, ligar) =>
    setMarcadas((m) => {
      const n = new Set(m);
      for (const id of ids) ligar ? n.add(id) : n.delete(id);
      return n;
    });

  const nExtras = Object.values(extras).filter(Boolean).length;
  const minutos = Math.max(1, Math.round((marcadas.size * (comImagens ? 1.2 * (1 + nExtras) : 0.05)) / 60));
  const nAcidentes = achadas.filter((x) => x.tipo === "acidente").length;
  const acidentesMarcados = achadas.filter((x) => x.tipo === "acidente" && marcadas.has(x.chave)).length;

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
            <b>Enviar PDF ou imagens da matéria</b>
            <small className="mut">
              PDF, foto, print ou slide (JPG, PNG). Pode escolher vários: o livrinho segue a ordem
              dos arquivos e das páginas.
            </small>
          </button>
          {modoRoteiroLigado() && (
            <button
              className="cartao livrinho-opcao"
              onClick={() => {
                escolher(entradasDasProvas(), "Provas práticas de anatomia 2026", "Gabaritos das provas N1, Prova 2 e N3 (60 estações)");
                setPartes((p) => ({ ...p, capitulos: false, simulado: true }));
              }}
            >
              <span className="livrinho-icone" aria-hidden="true">🏆</span>
              <b>Provas anteriores (60 estações)</b>
              <small className="mut">Na ordem do gabarito, com simulado em papel para imprimir.</small>
            </button>
          )}
          {modoRoteiroLigado() && (
            <button
              className="cartao livrinho-opcao"
              onClick={() =>
                escolher(entradasDoRoteiro(), "Roteiro prático de anatomia", "Roteiro de estudo prático (Anatomia Humana Básica)")
              }
            >
              <span className="livrinho-icone" aria-hidden="true">📋</span>
              <b>Usar o roteiro prático</b>
              <small className="mut">Na ordem do roteiro, com os acidentes e forames.</small>
            </button>
          )}
          <input
            ref={entrada}
            type="file"
            accept="application/pdf,.pdf,image/*"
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
              {lendo.ocr !== undefined &&
                ` · lendo o texto da imagem${lendo.fila ? ` ${lendo.fila}` : ""} ${Math.round(lendo.ocr * 100)}% (na primeira vez baixa o leitor, alguns MB)`}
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
            {comImagens && (
              <div className="linha peq livrinho-vistas">
                <span className="mut">Além da figura completa:</span>
                {VISTAS_EXTRAS.map(([id, nome]) => (
                  <label key={id} className="linha" style={{ gap: 5 }}>
                    <input
                      type="checkbox"
                      checked={!!extras[id]}
                      onChange={(ev) => setExtras({ ...extras, [id]: ev.target.checked })}
                    />
                    {nome}
                  </label>
                ))}
              </div>
            )}
            <div className="linha peq livrinho-vistas">
              <span className="mut">No livro:</span>
              <label className="linha" style={{ gap: 5 }}>
                <input type="checkbox" checked={comClinica} onChange={(ev) => setComClinica(ev.target.checked)} />
                Correlação clínica
              </label>
              {[
                ["capitulos", "Abertura dos capítulos"],
                ["questoes", "Teste-se (questões + gabarito)"],
                ["indice", "Índice remissivo"],
                ["autoavaliacao", "Autoavaliação"],
                ["simulado", "Simulado em papel (imagens numeradas + folha de respostas + gabarito)"],
              ].map(([id, nome]) => (
                <label key={id} className="linha" style={{ gap: 5 }}>
                  <input
                    type="checkbox"
                    checked={partes[id]}
                    onChange={(ev) => setPartes({ ...partes, [id]: ev.target.checked })}
                  />
                  {nome}
                </label>
              ))}
            </div>
            {nAcidentes > 0 && (
              <label className="linha peq" style={{ gap: 6 }}>
                <input
                  type="checkbox"
                  checked={acidentesMarcados > 0}
                  onChange={(ev) =>
                    alternar(
                      achadas.filter((x) => x.tipo === "acidente").map((x) => x.chave),
                      ev.target.checked,
                    )
                  }
                />
                Acidentes e forames como itens próprios ({nAcidentes})
              </label>
            )}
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
            Encontrei estas partes do corpo no material, na ordem em que aparecem. Desmarque o que
            não quiser no livrinho.
          </p>
          {porSistema.map((g) => {
            const sis = SISTEMA_POR_ID[g.sistema];
            const ids = g.itens.map((x) => x.chave);
            const todas = ids.every((id) => marcadas.has(id));
            return (
              <section className="cartao livrinho-sistema" key={g.sistema + ids[0]}>
                <label className="linha livrinho-sis-titulo">
                  <input type="checkbox" checked={todas} onChange={(ev) => alternar(ids, ev.target.checked)} />
                  <span className="ponto-cor" style={{ background: sis?.cor }} />
                  <b>{sis?.nome}</b>
                  <small className="mut">
                    {ids.filter((id) => marcadas.has(id)).length}/{ids.length}
                  </small>
                </label>
                <div className="livrinho-itens">
                  {g.itens.map((x) => (
                    <label key={x.chave} className={x.tipo === "acidente" ? "livrinho-acidente" : ""}>
                      <input
                        type="checkbox"
                        checked={marcadas.has(x.chave)}
                        onChange={(ev) => alternar([x.chave], ev.target.checked)}
                      />
                      <span>
                        {x.tipo === "acidente" && "↳ "}
                        {x.nome}
                        {x.tipo === "acidente" && <small className="mut"> · {x.e.nome}</small>}
                        {!temFigura(x) && !temIlustracaoOssiculo(x.e.id) && (
                          <small className="mut" title="Sem peça no modelo 3D: entra só o texto"> · sem 3D</small>
                        )}
                      </span>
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
            <FiguraDaFicha
              e={atual.e}
              destaque={atual.destaque}
              modo={atual.modo}
              planos={atual.planos}
              key={atual.e.sistema + atual.modo + (atual.planos ? "c" : "")}
            />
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
