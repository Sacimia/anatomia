import{r as e}from"./index-DhgtYw4C.js";var t=e(),n={pavilhao:{nome:`Pavilhão auricular`,ficha:`orelha-externa`,grupo:`externa`},meato:{nome:`Meato acústico externo`,ficha:`meato-acustico-externo`,grupo:`externa`},membrana:{nome:`Membrana timpânica`,ficha:`membrana-timpanica`,grupo:`media`},cavidade:{nome:`Cavidade timpânica`,ficha:`cavidade-timpanica`,grupo:`media`},martelo:{nome:`Martelo`,ficha:`martelo`,grupo:`media`},bigorna:{nome:`Bigorna`,ficha:`bigorna`,grupo:`media`},estribo:{nome:`Estribo`,ficha:`estribo`,grupo:`media`},tuba:{nome:`Tuba auditiva`,ficha:`tuba-auditiva`,grupo:`media`},vestibulo:{nome:`Vestíbulo`,ficha:`vestibulo-da-orelha`,grupo:`interna`},canais:{nome:`Canais semicirculares`,ficha:`canais-semicirculares`,grupo:`interna`},coclea:{nome:`Cóclea`,ficha:`coclea`,grupo:`interna`},nervo:{nome:`Nervo vestibulococlear (VIII)`,ficha:`nervo-vestibulococlear`,grupo:`interna`}},r=e=>Object.keys(n).filter(t=>n[t].grupo===e),i={orelha:null,"orelha-externa":r(`externa`),"meato-acustico-externo":[`meato`],"orelha-media":r(`media`),"membrana-timpanica":[`membrana`],"cavidade-timpanica":[`cavidade`,`martelo`,`bigorna`,`estribo`],"tuba-auditiva":[`tuba`],"ossiculos-da-audicao":[`martelo`,`bigorna`,`estribo`],"musculo-estapedio":[`estribo`,`cavidade`],"musculo-tensor-do-timpano":[`martelo`,`tuba`],"orelha-interna":r(`interna`).filter(e=>e!==`nervo`),"labirinto-osseo":[`vestibulo`,`canais`,`coclea`],vestibulo:[`vestibulo`],"vestibulo-da-orelha":[`vestibulo`],"canais-semicirculares":[`canais`],coclea:[`coclea`],"nervo-vestibulococlear":[`nervo`]},a=e=>e in i,o={externa:`#d98f6f`,media:`#c8553d`,interna:`#5b8fb0`,nervo:`#d9b23a`},s=`#e6ddd0`;function c(e,t,n,r){let i=[];for(let a=0;a<=90;a++){let o=a/90,s=o*r*Math.PI*2,c=n*(1-o*.78);i.push(`${(e+Math.cos(s)*c).toFixed(1)},${(t+Math.sin(s)*c).toFixed(1)}`)}return`M`+i.join(` L`)}function l(e=null,{ativa:t=null,rotulos:r=!0,som:i=!1}={}){let a=t=>!e||e.includes(t),l=e=>a(e)?e===`nervo`?o.nervo:o[n[e].grupo]:s,u=e=>t===e?` stroke="#2b1d16" stroke-width="3.5"`:` stroke="#6b5446" stroke-width="2"`,d=(e,t)=>`<g data-parte="${e}" style="cursor:pointer"${a(e)?``:` opacity="0.75"`}>${t}</g>`,f=(e,t,i,o,s,c=`start`)=>r?`<g pointer-events="none"><path d="M${o} ${s} L${t} ${i+(i>s?-12:4)}" stroke="#8a7a6c" stroke-width="1"/><text x="${t}" y="${i}" text-anchor="${c}" font-family="Arial, sans-serif" font-size="14" font-weight="${a(e)?700:400}" fill="${a(e)?`#2b1d16`:`#9a8a7c`}">${n[e].nome}</text></g>`:``;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 520" width="820" height="520" font-family="Arial, sans-serif">
  <rect width="820" height="520" fill="#f7f1e6"/>
  <!-- osso temporal (fundo) -->
  <path d="M250 40 L800 40 L800 500 L250 500 Q300 420 280 300 Q262 200 250 40 Z" fill="#ece3d3" stroke="#d8ccba" stroke-width="2"/>
  <text x="780" y="66" text-anchor="end" font-size="13" fill="#9a8a7c" font-style="italic">osso temporal</text>
  <!-- divisões -->
  <g font-size="13" fill="#9a8a7c" font-weight="bold" letter-spacing="1">
    <text x="150" y="505" text-anchor="middle">ORELHA EXTERNA</text>
    <text x="390" y="505" text-anchor="middle">MÉDIA</text>
    <text x="600" y="505" text-anchor="middle">INTERNA</text>
  </g>
  <path d="M330 470 L330 490 M452 470 L452 490" stroke="#cdbfac" stroke-width="2"/>
  ${d(`pavilhao`,`<path d="M150 70 C70 60 30 150 40 230 C48 300 70 360 110 400 C130 420 150 440 150 470 C150 490 120 500 108 480 C95 455 70 430 60 405 M150 70 C210 80 230 140 215 190 C205 225 180 232 170 250"
      fill="none"${u(`pavilhao`)} stroke-linecap="round"/>
     <path d="M150 70 C70 60 30 150 40 230 C48 300 70 360 110 400 C130 420 150 440 150 470 C150 490 120 500 108 480 C95 455 70 430 60 405 L58 380 C80 300 100 260 150 255 L170 250 C180 232 205 225 215 190 C230 140 210 80 150 70 Z"
      fill="${l(`pavilhao`)}"${u(`pavilhao`)}/>
     <path d="M140 110 C95 115 80 170 88 225 C95 270 110 300 130 320" fill="none" stroke="#a8644a" stroke-width="2.5" stroke-linecap="round"/>`)}
  ${d(`meato`,`<path d="M160 205 C210 200 260 205 330 192 L334 268 C262 258 214 262 160 262 Z" fill="${l(`meato`)}"${u(`meato`)}/>`)}
  ${d(`cavidade`,`<path d="M338 150 C360 132 432 132 448 152 L452 330 C432 352 362 352 340 330 Z" fill="${a(`cavidade`)?`#f3d9cf`:s}"${u(`cavidade`)}/>`)}
  ${d(`tuba`,`<path d="M395 340 C420 380 470 420 540 470 L560 452 C496 404 446 368 425 334 Z" fill="${l(`tuba`)}"${u(`tuba`)}/>
     <text x="560" y="488" font-size="11" fill="#9a8a7c">→ nasofaringe</text>`)}
  ${d(`membrana`,`<ellipse cx="336" cy="230" rx="7" ry="44" transform="rotate(-12 336 230)" fill="${l(`membrana`)}"${u(`membrana`)}/>`)}
  ${d(`martelo`,`<circle cx="362" cy="178" r="13" fill="${l(`martelo`)}"${u(`martelo`)}/>
     <path d="M356 188 L340 242 L348 244 L366 190 Z" fill="${l(`martelo`)}"${u(`martelo`)}/>`)}
  ${d(`bigorna`,`<path d="M374 170 C392 160 412 168 412 186 C412 198 404 202 398 204 L396 250 L388 250 L384 204 C376 202 370 196 372 184 Z" fill="${l(`bigorna`)}"${u(`bigorna`)}/>`)}
  ${d(`estribo`,`<path d="M394 252 C410 236 432 232 446 236 L446 276 C432 280 410 276 394 260 Z" fill="${l(`estribo`)}"${u(`estribo`)}/>
     <path d="M402 254 C414 246 428 246 438 248 L438 266 C428 268 414 268 402 260 Z" fill="#f3d9cf" stroke="none"/>`)}
  ${d(`canais`,`<g fill="none" stroke="${l(`canais`)}" stroke-width="11" stroke-linecap="round">
       <path d="M490 220 C470 160 500 110 540 112 C580 114 590 170 560 210"/>
       <path d="M500 232 C520 190 580 180 610 200 C640 222 620 262 580 258"/>
       <path d="M486 236 C450 220 440 180 466 170"/>
     </g>
     <g fill="none" stroke="#6b5446" stroke-width="1.2" opacity="0.6">
       <path d="M490 220 C470 160 500 110 540 112 C580 114 590 170 560 210"/>
       <path d="M500 232 C520 190 580 180 610 200 C640 222 620 262 580 258"/>
     </g>`)}
  ${d(`vestibulo`,`<ellipse cx="500" cy="248" rx="38" ry="26" fill="${l(`vestibulo`)}"${u(`vestibulo`)}/>`)}
  ${d(`coclea`,`<path d="${c(560,330,52,2.5)}" fill="none" stroke="${l(`coclea`)}" stroke-width="14" stroke-linecap="round"/>
     <path d="${c(560,330,52,2.5)}" fill="none" stroke="#6b5446" stroke-width="1.2" opacity="0.55"/>
     <path d="M500 268 C520 290 520 300 512 320" fill="none" stroke="${l(`coclea`)}" stroke-width="14" stroke-linecap="round"/>`)}
  ${d(`nervo`,`<path d="M530 250 C600 250 650 262 790 262 L790 282 C650 282 610 300 590 318 L578 306 C600 284 610 272 530 270 Z" fill="${l(`nervo`)}"${u(`nervo`)}/>`)}
  ${i?`<g fill="none" stroke="#5b8fb0" stroke-width="3" stroke-linecap="round" opacity="0.8">
      <path d="M8 200 Q18 232 8 264"/><path d="M22 190 Q36 232 22 274"/><path d="M38 182 Q54 232 38 282"/></g>`:``}
  ${f(`pavilhao`,30,40,100,90)}
  ${f(`meato`,175,300,230,258)}
  ${f(`membrana`,268,120,330,190,`middle`)}
  ${f(`martelo`,345,100,362,165)}
  ${f(`bigorna`,420,112,398,165)}
  ${f(`estribo`,436,322,430,270)}
  ${f(`cavidade`,290,392,360,336)}
  ${f(`tuba`,578,432,532,446)}
  ${f(`canais`,610,112,575,125)}
  ${f(`vestibulo`,650,228,536,246)}
  ${f(`coclea`,640,380,600,350)}
  ${f(`nervo`,700,312,700,284,`middle`)}
</svg>`}function u(e,t=1100){return new Promise(n=>{let r=new Image;r.onload=()=>{let e=document.createElement(`canvas`);e.width=t,e.height=Math.round(t*520/820),e.getContext(`2d`).drawImage(r,0,0,e.width,e.height),n(e.toDataURL(`image/jpeg`,.9))},r.onerror=()=>n(null),r.src=`data:image/svg+xml;charset=utf-8,`+encodeURIComponent(l(i[e]??null))})}function d({id:e,aoEscolher:r}){return(0,t.jsxs)(`figure`,{className:`esquema-orelha`,style:{margin:`12px 0 0`},children:[(0,t.jsx)(`div`,{dangerouslySetInnerHTML:{__html:l(i[e]??null)},onClick:e=>{let t=e.target.closest?.(`[data-parte]`)?.dataset.parte;t&&r?.(n[t].ficha)}}),(0,t.jsx)(`figcaption`,{className:`mut peq`,children:`Esquema da orelha em corte. A orelha média e a interna ficam dentro do osso temporal e não existem no modelo 3D. Clique numa parte para abrir a ficha.`})]})}export{a,l as i,n,u as r,d as t};