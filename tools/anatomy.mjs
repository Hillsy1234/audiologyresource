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
draw(
  "tube",
  "Middle ear ventilation",
  "The tube slopes from the middle ear towards the nasopharynx.",
  `<path fill="url(#skin)" d="M80 113H245Q348 64 355 191L590 311V175Q645 115 730 155V227H656V398H586V363L312 231Q276 261 236 226H80Z"/>
<path fill="url(#blue)" d="M80 140H250Q323 94 325 200L608 337L596 347L294 212Q268 228 240 200H80"/>
<path d="M250 140L240 200M617 390V207Q617 171 730 188" stroke-width="8"/>`,
  [
    ["Ear canal", 124, 60, 146, 170],
    ["Middle ear", 302, 48, 284, 166],
    ["Drum", 177, 337, 245, 172],
    ["Auditory tube", 479, 117, 474, 280],
    ["Upper throat", 718, 397, 619, 336],
  ],
);
draw(
  "chain",
  "Ossicular chain",
  "The malleus, incus and stapes transmit vibration.",
  `<path fill="url(#skin)" d="M151 96Q221 180 180 360Q255 270 151 96"/>
<path fill="url(#bone)" d="M202 295L229 176C172 110 277 73 310 131L292 171L257 184L218 304Z"/>
<path fill="url(#bone)" d="M310 131Q342 90 393 146L444 141L389 174L425 261H451V277L404 281L346 183L292 171Z"/>
<path fill="url(#blue)" d="M598 115Q735 157 691 334L598 361Z"/>
<path fill="url(#bone)" fill-rule="evenodd" d="M449 256Q514 186 585 194V344Q510 350 449 283ZM478 269Q521 222 568 218V320Q516 312 478 269Z"/>
<ellipse cx="596" cy="269" rx="13" ry="91" fill="url(#skin)"/>`,
  [
    ["Eardrum", 98, 390, 193, 268],
    ["Malleus", 212, 54, 257, 142],
    ["Incus", 385, 54, 349, 149],
    ["Stapes", 486, 416, 511, 318],
    ["Footplate", 666, 75, 596, 236],
  ],
);
draw(
  "place",
  "Frequency map",
  "An unrolled basilar membrane from base to apex.",
  `<path d="M95 208Q462 205 724 118V342Q462 255 95 252Z" fill="url(#blue)"/>
<path d="M95 230H724" stroke-dasharray="5 8"/>
${[175, 382, 616].map((x, i) => '<path d="M' + (x - 66) + ' 230q30 0 42 -25t24 -48q10 0 22 48t44 25" stroke="' + ["#994720", "#135371", "#176853"][i] + '" stroke-width="6"/>').join("")}`,
  [
    ["Base", 94, 369, 98, 247],
    ["High frequency", 173, 72, 175, 157],
    ["Mid frequency", 382, 72, 382, 157],
    ["Low frequency", 616, 72, 616, 157],
    ["Apex", 719, 402, 720, 321],
    ["Basilar membrane", 395, 373, 392, 263],
  ],
);
draw(
  "bundle",
  "Inner hair cell",
  "Stereocilia at the top of a hair cell and a synapse at the base.",
  `<path d="M313 157H503Q520 222 477 294C428 377 268 314 313 157Z" fill="url(#skin)"/>
${[0, 1, 2, 3, 4, 5, 6].map((i) => '<path stroke-width="13" stroke="#18746f" d="M' + (335 + 23 * i) + " 151l22 -" + (29 + 10 * i) + '"/>').join("")}
<ellipse cx="393" cy="228" rx="39" ry="32" fill="url(#bone)"/>
<path fill="url(#blue)" d="M354 334Q405 358 453 328Q460 364 419 379L430 437H391L382 377Q349 368 354 334Z"/>
<path d="M385 314h37M392 329h1m11 3h1m9 -3h1" stroke-width="7"/>`,
  [
    ["Stereocilia", 182, 74, 383, 121],
    ["Inner hair cell", 641, 144, 469, 198],
    ["Nucleus", 187, 246, 386, 227],
    ["Synapse", 207, 389, 393, 329],
    ["Nerve fibre", 618, 407, 409, 397],
  ],
);
draw(
  "relay",
  "Auditory projections",
  "Both sides of the brain receive signals from each ear.",
  `<path fill="url(#skin)" d="M410 147C92 235 147 -18 306 37Q390 8 410 58Q443 10 530 39C708 1 713 224 410 147Z"/>
<path d="M410 58V145"/><rect x="306" y="214" width="208" height="115" rx="47" fill="url(#blue)"/>
${[0, 1].map((i) => '<g transform="' + (i ? "translate(820 0) scale(-1 1)" : "translate(0 0)") + '"><path d="M157 337C92 270 221 241 220 319C218 401 83 387 99 298C118 197 265 252 256 311L345 282L295 115M345 282L525 115" stroke="' + (i ? "#135371" : "#984421") + '" stroke-width="7"/><circle cx="345" cy="282" r="12" fill="#fff"/></g>').join("")}`,
  [
    ["Cortex", 79, 91, 292, 115],
    ["Brainstem", 412, 403, 399, 298],
    ["Cochlea", 130, 433, 161, 368],
    ["Auditory nerve", 660, 427, 538, 303],
  ],
);
