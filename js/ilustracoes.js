// Ilustrações em SVG feitas para o atlas (sem imagens externas).

/** Ícone da marca: coração estilizado dentro de um círculo. */
export const ICONE = `
<svg viewBox="0 0 40 40" aria-hidden="true">
  <circle cx="20" cy="20" r="19" fill="var(--acento)"/>
  <path d="M20 30c-6-4.2-10-7.8-10-12.2 0-3 2.3-5.3 5.1-5.3 2 0 3.7 1.1 4.9 2.8 1.2-1.7 2.9-2.8 4.9-2.8 2.8 0 5.1 2.3 5.1 5.3 0 4.4-4 8-10 12.2z" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M12 20h4l2-3 3 6 2-3h5" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

/** Prancha da capa: silhueta com esqueleto axial, pulmões, coração e grandes vasos. */
export const PRANCHA = `
<svg viewBox="0 0 340 540" role="img" aria-label="Ilustração: corpo humano com esqueleto, pulmões, coração e grandes vasos">
  <defs>
    <linearGradient id="pr-pulmao" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#efbdb6"/>
      <stop offset="1" stop-color="#d08a82"/>
    </linearGradient>
    <linearGradient id="pr-coracao" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#cf5a4d"/>
      <stop offset="1" stop-color="#8e2f25"/>
    </linearGradient>
  </defs>
  <!-- moldura de prancha -->
  <rect x="6" y="6" width="328" height="528" rx="14" fill="var(--papel)" stroke="var(--linha)"/>
  <rect x="16" y="16" width="308" height="508" rx="8" fill="none" stroke="var(--linha)" stroke-dasharray="1 5"/>
  <text x="30" y="40" font-family="var(--serifa)" font-size="13" fill="var(--tinta-3)" font-style="italic">Tab. I</text>
  <text x="310" y="40" font-family="var(--serifa)" font-size="13" fill="var(--tinta-3)" text-anchor="end" font-style="italic">facies anterior</text>

  <!-- silhueta: cabeça, pescoço, tronco e membros -->
  <g fill="var(--papel-2)" stroke="var(--tinta-3)" stroke-width="1.5" stroke-linejoin="round">
    <ellipse cx="170" cy="86" rx="26" ry="32"/>
    <path d="M158 114 L156 132 C 128 138, 108 146, 98 158 C 88 170, 84 190, 80 216 L 68 300 C 66 310, 76 314, 79 304 L 96 228 L 100 212 L 104 270
             L 100 330 C 98 352, 104 368, 112 384 L 118 470 C 119 484, 136 484, 137 470 L 146 372 L 160 346 L 170 346 L 180 346 L 194 372 L 203 470
             C 204 484, 221 484, 222 470 L 228 384 C 236 368, 242 352, 240 330 L 236 270 L 240 212 L 244 228 L 261 304 C 264 314, 274 310, 272 300
             L 260 216 C 256 190, 252 170, 242 158 C 232 146, 212 138, 184 132 L 182 114 Z"/>
  </g>

  <!-- costelas -->
  <g stroke="#d3c4a2" stroke-linecap="round" fill="none" stroke-width="3" opacity=".85">
    ${Array.from({ length: 10 }, (_, i) => {
      const y = 166 + i * 11;
      const l = 30 + Math.sin(((i + 1) / 11) * Math.PI) * 26;
      return `<path d="M170 ${y} C ${170 - l * 0.6} ${y - 7}, ${170 - l} ${y + 2}, ${170 - l + 3} ${y + 18}"/>
              <path d="M170 ${y} C ${170 + l * 0.6} ${y - 7}, ${170 + l} ${y + 2}, ${170 + l - 3} ${y + 18}"/>`;
    }).join("")}
  </g>
  <!-- clavículas -->
  <g fill="none" stroke="#cdbb95" stroke-width="4.5" stroke-linecap="round">
    <path d="M162 150 C 142 142, 124 146, 110 156"/>
    <path d="M178 150 C 198 142, 216 146, 230 156"/>
  </g>
  <!-- coluna -->
  <g fill="#e6dbc2" stroke="#bfae8a" stroke-width="0.8">
    ${Array.from({ length: 22 }, (_, i) => `<rect x="${164 + (i > 16 ? 1 : 0)}" y="${120 + i * 10}" width="${12 - (i > 16 ? 2 : 0)}" height="7.5" rx="2.5"/>`).join("")}
  </g>
  <!-- esterno -->
  <path d="M164 152 L176 152 L174 222 L170 230 L166 222 Z" fill="#ece3cd" stroke="#bfae8a" stroke-width="1"/>
  <!-- pelve -->
  <path d="M128 336 C 120 306, 146 302, 170 320 C 194 302, 220 306, 212 336 C 206 358, 188 368, 170 366 C 152 368, 134 358, 128 336 Z"
    fill="#ece3cd" stroke="#bfae8a" stroke-width="1.2"/>
  <circle cx="148" cy="344" r="6" fill="var(--papel-2)" stroke="#bfae8a"/>
  <circle cx="192" cy="344" r="6" fill="var(--papel-2)" stroke="#bfae8a"/>

  <!-- traqueia e brônquios -->
  <path d="M170 118 V 180 M170 180 C 160 186, 150 190, 142 198 M170 180 C 180 186, 190 190, 198 198"
    fill="none" stroke="#a6b6c4" stroke-width="5" stroke-linecap="round"/>
  <g stroke="#a6b6c4" stroke-width="1.4">${Array.from({ length: 7 }, (_, i) => `<line x1="166" x2="174" y1="${124 + i * 8}" y2="${124 + i * 8}"/>`).join("")}</g>
  <!-- pulmões (o esquerdo com a incisura cardíaca) -->
  <path d="M160 172 C 130 170, 112 200, 110 248 C 109 268, 126 276, 160 266 C 162 234, 164 202, 160 172 Z" fill="url(#pr-pulmao)" opacity=".92"/>
  <path d="M180 172 C 210 170, 228 200, 230 248 C 231 268, 214 276, 188 268 C 192 254, 198 242, 192 228 C 184 210, 182 192, 180 172 Z" fill="url(#pr-pulmao)" opacity=".92"/>
  <g stroke="#b8665e" stroke-width="1" fill="none" opacity=".6">
    <path d="M114 226 C 130 220, 146 222, 158 214"/>
    <path d="M226 214 C 212 214, 196 210, 184 198"/>
  </g>
  <!-- grandes vasos -->
  <g fill="none" stroke-linecap="round">
    <path d="M176 212 C 172 194, 192 186, 196 204 L 192 300 L 190 330" stroke="#b8453a" stroke-width="6"/>
    <path d="M190 330 L 176 380 M190 330 L 204 380" stroke="#b8453a" stroke-width="4"/>
    <path d="M162 196 L 162 300 L 164 330" stroke="#4f74b8" stroke-width="6"/>
    <path d="M164 330 L 150 380 M164 330 L 180 380" stroke="#4f74b8" stroke-width="4"/>
  </g>
  <!-- coração: cone com o ápice para a esquerda do corpo (direita da figura) -->
  <path d="M158 216 C 150 222, 148 236, 156 248 C 166 262, 186 270, 198 274 C 204 262, 206 248, 202 236 C 198 222, 186 212, 174 212 C 168 212, 162 213, 158 216 Z"
    fill="url(#pr-coracao)" stroke="#6e2019" stroke-width="1.2"/>
  <path d="M166 226 C 176 240, 186 252, 196 266" fill="none" stroke="#f0b9ae" stroke-width="1.3" opacity=".75"/>

  <!-- chamadas em latim -->
  <g font-family="var(--serifa)" font-size="12" font-style="italic" fill="var(--tinta-2)">
    <g stroke="var(--tinta-3)" stroke-width=".8">
      <line x1="116" y1="232" x2="66" y2="218"/><line x1="196" y1="256" x2="270" y2="268"/>
      <line x1="172" y1="160" x2="270" y2="130"/><line x1="170" y1="300" x2="70" y2="312"/>
      <line x1="206" y1="352" x2="270" y2="372"/><line x1="196" y1="96" x2="270" y2="80"/>
    </g>
    <g fill="var(--acento)">
      <circle cx="116" cy="232" r="2.2"/><circle cx="196" cy="256" r="2.2"/><circle cx="172" cy="160" r="2.2"/>
      <circle cx="170" cy="300" r="2.2"/><circle cx="206" cy="352" r="2.2"/><circle cx="196" cy="96" r="2.2"/>
    </g>
    <text x="28" y="214">pulmo</text>
    <text x="314" y="264" text-anchor="end">cor</text>
    <text x="314" y="126" text-anchor="end">sternum</text>
    <text x="28" y="308">columna</text>
    <text x="314" y="368" text-anchor="end">pelvis</text>
    <text x="314" y="76" text-anchor="end">caput</text>
  </g>
</svg>`;
