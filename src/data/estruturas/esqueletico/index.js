// Sistema esquelético: ossos por região e grupos. As articulações ficam no
// sistema articular (../articular).

import cranio from "./cranio";
import coluna from "./coluna";
import torax from "./torax";
import membroSuperior from "./membro-superior";
import membroInferior from "./membro-inferior";
import grupos from "./grupos";
import falanges from "./falanges";
import semModelo from "./sem-modelo";
import { aplicarMarcadoresExtras } from "./marcadores-extras";

export { TIPOS_DE_ACIDENTE } from "./util";

export default aplicarMarcadoresExtras([
  ...grupos,
  ...cranio,
  ...coluna,
  ...semModelo,
  ...torax,
  ...membroSuperior,
  ...membroInferior,
  ...falanges,
]);
