// Liga acidentes já descritos nas fichas a pontos 3D calculados na segunda
// leva de scripts/marcadores.py (nome do acidente -> chave do marcador).

const VERTEBRAS = {
  "Processos articulares superiores e inferiores": "processo-articular-superior",
  "Forame vertebral": "forame-vertebral",
};

export const MARCADORES_EXTRAS = {
  "osso-frontal": {
    "Arcos superciliares": "arco-superciliar",
    "Espinha nasal": "espinha-nasal-frontal",
    "Fossa da glândula lacrimal": "fossa-lacrimal-frontal",
    "Linha temporal": "linha-temporal-frontal",
  },
  "osso-parietal": {
    "Linhas temporais superior e inferior": "linhas-temporais-parietal",
    "Forame parietal": "forame-parietal",
  },
  "osso-temporal": {
    "Tubérculo articular (eminência articular)": "tuberculo-articular",
    "Forame estilomastóideo": "forame-estilomastoideo",
    "Meato acústico interno": "meato-acustico-interno",
    "Canal carótico": "canal-carotico",
    "Eminência arqueada": "eminencia-arqueada",
  },
  "osso-occipital": {
    "Linhas nucais suprema, superior e inferior": "linha-nucal-superior",
    "Crista occipital externa": "crista-occipital-externa",
    "Tubérculo faríngeo": "tuberculo-faringeo",
    Clivo: "clivo",
  },
  "osso-esfenoide": {
    "Espinha do esfenoide": "espinha-do-esfenoide",
    "Sela turca e fossa hipofisial": "sela-turca",
  },
  "osso-etmoide": {
    "Crista etmoidal (crista galli)": "crista-galli",
    "Lâmina perpendicular": "lamina-perpendicular",
    "Lâmina orbital (papirácea)": "lamina-orbital",
  },
  maxila: {
    "Processo zigomático": "processo-zigomatico-maxila",
    "Processo alveolar": "processo-alveolar",
    "Processo palatino": "processo-palatino",
    "Fossa canina": "fossa-canina",
  },
  "osso-zigomatico": {
    "Tubérculo marginal": "tuberculo-marginal",
    "Forame zigomaticofacial": "forame-zigomaticofacial",
  },
  "osso-nasal": { Násio: "nasio" },
  "osso-lacrimal": { "Hâmulo lacrimal": "hamulo-lacrimal" },
  "osso-palatino": {
    "Espinha nasal posterior": "espinha-nasal-posterior",
    "Processo piramidal": "processo-piramidal",
  },
  mandibula: {
    "Forame da mandíbula": "forame-da-mandibula",
    "Incisura da mandíbula": "incisura-da-mandibula",
    "Linha oblíqua": "linha-obliqua",
    "Espinhas genianas (mentuais) superior e inferior": "espinhas-genianas",
    "Fossa digástrica": "fossa-digastrica",
  },
  "atlas-c1": { "Faces articulares superiores": "face-articular-superior-atlas" },
  "axis-c2": { "Faces articulares superiores": "face-articular-superior-axis" },
  sacro: { "Face auricular": "face-auricular-sacro", "Hiato sacral": "hiato-sacral" },
  clavicula: { "Sulco do músculo subclávio": "sulco-subclavio" },
  escapula: {
    "Tubérculo supraglenoidal": "tuberculo-supraglenoidal",
    "Tubérculo infraglenoidal": "tuberculo-infraglenoidal",
    "Fossa supraespinal": "fossa-supraespinal",
    "Fossa infraespinal": "fossa-infraespinal",
    "Margem lateral": "margem-lateral-escapula",
    "Margem medial": "margem-medial-escapula",
  },
  umero: {
    "Colo cirúrgico": "colo-cirurgico",
    "Sulco intertubercular": "sulco-intertubercular",
    "Fossa do olécrano": "fossa-do-olecrano",
    "Fossa coronóidea": "fossa-coronoidea",
    "Sulco do nervo ulnar": "sulco-nervo-ulnar",
    "Sulco do nervo radial": "sulco-nervo-radial",
  },
  radio: {
    "Colo do rádio": "colo-do-radio",
    "Incisura ulnar": "incisura-ulnar",
    "Tuberosidade pronadora": "tuberosidade-pronadora",
  },
  ulna: {
    "Incisura troclear": "incisura-troclear",
    "Tuberosidade da ulna": "tuberosidade-da-ulna",
    "Incisura radial": "incisura-radial",
  },
  "osso-do-quadril": {
    "Espinha ilíaca posteroinferior": "eipi",
    "Fossa ilíaca": "fossa-iliaca",
    "Linha arqueada": "linha-arqueada",
    "Crista púbica e linha pectínea (pécten do púbis)": "crista-pubica",
    "Incisura isquiática maior": "incisura-isquiatica-maior",
  },
  femur: {
    "Colo do fêmur": "colo-do-femur",
    "Fóvea da cabeça do fêmur": "fovea-da-cabeca",
    "Linha intertrocantérica": "linha-intertrocanterica",
    "Crista intertrocantérica": "crista-intertrocanterica",
    "Tuberosidade glútea": "tuberosidade-glutea",
    "Tubérculo do adutor": "tuberculo-do-adutor",
    "Face patelar": "face-patelar",
    "Fossa intercondilar": "fossa-intercondilar",
  },
  tibia: {
    "Margem anterior ('canela')": "margem-anterior-tibia",
    "Tubérculo de Gerdy": "tuberculo-de-gerdy",
    "Linha do músculo sóleo": "linha-do-soleo",
    "Incisura fibular": "incisura-fibular",
  },
  fibula: {
    "Colo da fíbula": "colo-da-fibula",
    "Ápice da cabeça": "apice-da-cabeca-fibula",
    "Fossa maleolar lateral": "fossa-maleolar",
  },
  talus: {
    "Colo do tálus": "colo-do-talus",
    "Processo lateral": "processo-lateral-talus",
    "Processo posterior (tubérculos medial e lateral)": "processo-posterior-talus",
  },
  calcaneo: { "Tróclea fibular": "troclea-fibular" },
  patela: { "Faces articulares medial e lateral": "faces-articulares-patela" },
};

for (const prefixo of ["c", "t", "l"]) {
  const faixa = prefixo === "c" ? [3, 7] : prefixo === "t" ? [1, 12] : [1, 5];
  for (let n = faixa[0]; n <= faixa[1]; n++)
    MARCADORES_EXTRAS[`vertebra-${prefixo}${n}`] = VERTEBRAS;
}

/** Acrescenta a chave do marcador aos acidentes que ainda não têm uma. */
export function aplicarMarcadoresExtras(fichas) {
  return fichas.map((e) => {
    const mapa = MARCADORES_EXTRAS[e.id];
    if (!mapa || !e.acidentes) return e;
    return {
      ...e,
      acidentes: e.acidentes.map((a) =>
        !a.marcador && mapa[a.nome] ? { ...a, marcador: mapa[a.nome] } : a,
      ),
    };
  });
}
