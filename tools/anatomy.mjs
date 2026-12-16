import { writeFileSync } from "node:fs";
const draw = (name, title, desc, shapes, labels) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 460" role="img" aria-labelledby="title desc">
<title id="title">${title}</title><desc id="desc">${desc}</desc>
<defs>
<linearGradient id="bone" x2="0" y2="1"><stop stop-color="#fff3ce"/><stop offset="1" stop-color="#e4ac71"/></linearGradient>
<linearGradient id="blue" x2=".5" y2="1"><stop stop-color="#cff7ee"/><stop offset="1" stop-color="#63bbb8"/></linearGradient>
<linearGradient id="skin" x2=".8" y2="1"><stop stop-color="#ffe4c9"/><stop offset="1" stop-color="#f6a790"/></linearGradient>
</defs>
<rect width="820" height="460" rx="18" fill="#f4fafb"/>
<g stroke="#23455c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none">${shapes}</g>
<g font-family="Arial,sans-serif" font-size="19" font-weight="600" fill="#15354c">
${labels.map(([label, x, y, a, b, align = "middle"]) => `<path d="M${x} ${y + (b > y ? 9 : -21)} V${(y + b) / 2} L${a} ${b}" stroke="#33536b" stroke-width="1.6" fill="none"/><circle cx="${a}" cy="${b}" r="4" fill="#143b56" stroke="white" stroke-width="1.5"/><text x="${x}" y="${y}" text-anchor="${align}">${label}</text>`).join("")}
</g></svg>`;
  writeFileSync("assets/" + name + ".svg", svg);
};
draw(
  "ear",
  "From pinna to auditory nerve",
  "The canal ends at the eardrum. The ossicles span the middle ear from the drum to the oval window. The cochlea connects to the auditory nerve.",
  `
<path fill="#fae7ce" d="M330 160Q410 93 486 171L502 261L594 354L571 377L457 288Q411 304 356 280Z"/>
<path fill="url(#skin)" d="M185 190Q195 75 100 92Q17 102 48 202Q78 280 92 325Q116 379 152 343Q174 325 159 275Q161 236 206 239L358 268L373 178L210 190Z"/>
<path d="M82 199C45 99 160 93 160 162Q165 189 131 202Q95 219 125 250Q155 273 125 307M102 151Q133 146 126 176L105 188"/>
<path d="M146 226Q209 196 261 211L350 198L357 244L257 229Q206 220 158 243" fill="#fffdf5"/>
<path d="M337 183L362 261" stroke="#467ca0" stroke-width="10"/>
<path d="M354 228L366 174Q348 144 376 142Q403 147 382 174L365 231Z" fill="url(#bone)"/>
<path d="M388 157Q404 134 429 153L438 197L453 202L445 213L419 205L410 175L388 179Z" fill="url(#bone)"/>
<path d="M446 205Q457 187 480 192L480 218Q455 220 446 205Z M457 205L474 199V212Z" fill="url(#bone)" fill-rule="evenodd"/>
<path d="M482 190V219" stroke="#126a7b" stroke-width="6"/>
<path d="M623 209Q682 180 791 175L789 205Q704 202 628 252" fill="#f3bc5b"/>
<path d="M652 219Q723 188 782 190" stroke="#915828"/>
<path d="M486 177Q517 155 543 202C568 136 688 146 699 232C711 326 572 363 532 274Q520 246 489 233Z" fill="url(#blue)"/>
<path d="M531 212C545 337 683 311 676 228C670 166 575 167 567 232C563 290 651 287 650 237C649 201 601 197 595 233Q590 259 623 246" stroke="#137678" stroke-width="9"/>
<path d="M423 275Q456 252 482 280L579 366" stroke="#a76a4e" stroke-width="7"/>
`,
  [
    ["Pinna", 90, 53, 90, 108],
    ["Malleus", 319, 56, 372, 158],
    ["Incus", 413, 56, 412, 161],
    ["Stapes", 490, 91, 462, 196],
    ["Auditory nerve", 716, 73, 735, 193],
    ["Ear canal", 217, 406, 246, 218],
    ["Eardrum", 340, 406, 353, 237],
    ["Middle ear", 454, 406, 420, 244],
    ["Cochlea", 677, 406, 635, 286],
  ],
);
draw(
  "cochlea",
  "A section through one cochlear turn",
  "The cochlear duct lies between the scala vestibuli and scala tympani. The organ of Corti sits on the basilar membrane.",
  `
<path d="M210 236C134 149 255 83 435 85C619 85 696 170 636 263Q556 396 318 361Q164 335 210 236Z" fill="url(#bone)"/>
<path d="M234 228C178 143 289 109 436 109Q638 108 617 227L545 265L309 261Z" fill="#bde4f6"/>
<path d="M313 261L522 119Q617 136 613 248L559 273Z" fill="url(#blue)"/>
<path d="M230 252L315 261L566 273Q487 374 300 329Q210 319 230 252Z" fill="#bde4f6"/>
<path d="M310 260L523 118" stroke="#116f76" stroke-width="4"/>
<path d="M304 261L566 273" stroke="#684185" stroke-width="8"/>
<path d="M363 261L386 218L416 259L440 221L470 269Z" fill="#ed9d7b"/>
<path d="M344 203Q410 191 490 217L478 230L384 214Z" fill="#f9da97"/>
<path d="M389 225L386 211M440 224L441 217M453 241L457 220" stroke="#7e4232" stroke-width="4"/>
<path d="M381 254Q338 243 261 246L136 263" stroke="#d18a28" stroke-width="8"/>
`,
  [
    ["Scala vestibuli", 198, 47, 316, 178],
    ["Vestibular membrane", 444, 45, 463, 159],
    ["Cochlear duct", 674, 62, 551, 206],
    ["Nerve fibres", 121, 375, 174, 258],
    ["Scala tympani", 321, 420, 347, 301],
    ["Basilar membrane", 590, 416, 528, 271],
    ["Organ of Corti", 724, 336, 438, 244],
  ],
);
draw(
  "balance",
  "Vestibular labyrinth",
  "Three semicircular canals meet the vestibular region beside the cochlea. The utricle and saccule are the otolith organs.",
  `
<g stroke="#196e7e" stroke-width="29">
<path d="M364 248C178 72 430 15 409 214"/>
<path d="M305 235C124 379 111 69 321 145L375 240"/>
<path d="M340 223C580 100 570 292 357 264"/>
</g>
<g stroke="#9de2d8" stroke-width="18">
<path d="M364 248C178 72 430 15 409 214"/>
<path d="M305 235C124 379 111 69 321 145L375 240"/>
<path d="M340 223C580 100 570 292 357 264"/>
</g>
<path d="M339 237Q380 199 449 238L660 287L652 302L425 283Z" fill="#f5c36c"/>
<ellipse cx="364" cy="235" rx="63" ry="38" fill="url(#blue)"/>

<path d="M413 248C575 368 696 340 668 257C647 194 552 208 550 272C547 325 635 325 635 275Q630 234 592 262" stroke="#196e7e" stroke-width="29"/>
<path d="M413 248C575 368 696 340 668 257C647 194 552 208 550 272C547 325 635 325 635 275Q630 234 592 262" stroke="#9de2d8" stroke-width="21"/>
<ellipse cx="403" cy="288" rx="34" ry="32" fill="url(#blue)"/>
`,
  [
    ["Posterior canal", 134, 76, 192, 161],
    ["Anterior canal", 352, 37, 359, 86],
    ["Lateral canal", 583, 87, 486, 182],
    ["Utricle", 243, 388, 348, 238],
    ["Saccule", 415, 420, 403, 288],
    ["Cochlea", 646, 408, 643, 324],
  ],
);
