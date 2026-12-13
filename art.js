// Original vector artwork. All illustrations work offline.
window.LabArt = (() => {
  const ink = '#201e33', mint = '#77ebc1', orange = '#ff6b43', purple='#9271ff', sun='#ffca49', white='#fffdf1';
  const svg=(body,view='0 0 170 126')=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+view+'" fill="none" stroke="'+ink+'" stroke-width="3.3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+body+'</svg>';
  const star=(x,y,r,c=white)=>`<path transform="translate(${x} ${y})" fill="${c}" d="M0 -${r} Q1 -1 ${r} 0 Q1 1 0 ${r} Q-1 1 -${r} 0 Q-1 -1 0 -${r}Z"/>`;
  const face=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-9 -6v6m18 -6v6" stroke-width="5"/><path d="M-6 6 Q0 14 7 6"/></g>`;
  const vinyl=`<circle r="76" fill="${ink}"/>${[44,50,56,62,68,73].map(r=>`<circle r="${r}" stroke="#514c66" stroke-width="1.5"/>`).join('')}
    <path d="M-61 -18a64 64 0 0 1 41 -43M-53 -16a55 55 0 0 1 24 -31M58 23a64 64 0 0 1 -38 37M49 19a54 54 0 0 1 -21 27" stroke="${white}" stroke-width="3"/>
    <circle r="39" fill="${mint}"/><circle r="33" stroke-width="1.3"/>`;
  const dj=svg(`
    <ellipse cx="150" cy="264" rx="94" ry="7" fill="${ink}"/>
    <g stroke-width="10"><path d="M120 178 Q133 219 101 242M172 178 Q171 212 214 211"/></g>
    <g fill="${white}">
    <path d="M96 228l20 9 -6 19q-2 6 -13 6H38q-8 -35 41 -30l11 4Z"/>
    <path d="M39 253h72m-34 -20 -4 9m15 -6 -4 7"/>
    <path d="M201 211l14 -14 10 5q6 -31 31 -23 12 5 8 17l-30 51q-4 8 -14 -1l-20 -18Z"/>
    <path d="M219 245l38 -65m-31 23 8 4m-13 2 8 5"/>
    </g>
    <path d="M83 119Q25 114 35 69M221 110q52 11 39 61" stroke-width="9"/>
    <g fill="${white}"><path d="M25 77 Q0 57 13 50L5 34q-3 -11 7 -10l16 17 -2 -24q0 -12 10 -9 5 2 8 27 17 -9 18 4l-4 13q8 10 -8 23Z"/>
    <path d="M44 35q-20 7 -13 15l10 1q-10 4 -7 12M17 46l6 9"/>
    <rect x="19" y="70" width="35" height="12" rx="6" transform="rotate(10 34 76)"/>
    <path d="M247 166q-19 8 -10 23l10 -6q0 29 13 20l4 -6q18 6 16 -17l-9 -17Z"/>
    <rect x="242" y="157" width="35" height="11" rx="5" transform="rotate(9 259 163)"/></g>
    <g transform="translate(145 115) rotate(-14)">
    <path d="M-86 9v-14a86 86 0 0 1 172 0v14" stroke-width="18"/><path d="M-86 9v-14a86 86 0 0 1 172 0v14" stroke="${purple}" stroke-width="10"/>
    ${vinyl}<g fill="${ink}"><ellipse cx="-11" cy="-6" rx="3" ry="8"/><ellipse cx="10" cy="-6" rx="3" ry="8"/><path d="M-15 7q14 6 30 -1Q0 34 -15 7"/></g>
    <path d="M-4 15q3 -4 8 -2" stroke="${orange}"/>
    <g fill="${orange}"><rect x="-97" y="-20" width="28" height="59" rx="13"/><rect x="69" y="-20" width="28" height="59" rx="13"/></g>
    <path d="M-88 -8v24M88 -8v24" stroke="${white}" stroke-width="4"/></g>
    ${star(31,172,17)}${star(242,36,15,mint)}${star(191,231,10)}
    <g fill="${ink}" transform="translate(269 80) rotate(12)"><path d="M-5 0v-24l18 -6v24h-4v-17l-10 3V0Z"/><ellipse cx="-10" cy="1" rx="6" ry="4"/><ellipse cx="5" cy="-5" rx="6" ry="4"/></g>
    <path d="M73 19 66 6m20 7L84 4M279 125l12 -5m-16 -9 9 -9" stroke-width="4"/>
  `,'0 0 300 278');
  const frame=`<rect x="30" y="26" width="112" height="80" rx="9" fill="${ink}"/><rect x="26" y="21" width="112" height="80" rx="9" fill="${white}"/><path d="M26 41h112M39 31h1m8 0h1m8 0h1"/>`;
  const grid=`<path d="M28 61h110M28 80h110M62 43v57M99 43v57"/>`;
  const art=[
    frame+`<path d="M65 56 48 70l17 13m35 -27 17 14 -17 13M89 51 76 89" stroke="${purple}" stroke-width="7"/><path fill="${sun}" d="M112 77l43 19 -17 5 -6 18Z"/>`,
    `<rect x="37" y="20" width="96" height="94" rx="14" fill="${ink}"/><rect x="33" y="16" width="96" height="94" rx="14" fill="${white}"/><rect x="64" y="9" width="32" height="17" rx="5" fill="${orange}"/><circle cx="81" cy="61" r="24" fill="${sun}"/>${face(81,60)}<path d="M63 96h36"/>`,
    `<path fill="${mint}" d="M24 57h46v20h28v35H24Z"/><path fill="${orange}" d="M74 23h34v18h34v34H74Z"/><path fill="${white}" d="M107 84h35v28h-35Z"/>${face(49,83)}<path d="M90 49h35M90 60h15"/>`,
    frame+`<rect x="36" y="50" width="92" height="13" rx="3" fill="${purple}"/><rect x="36" y="71" width="27" height="21" rx="3" fill="${sun}"/><path d="M75 75h47M75 86h30"/>`,
    `<g transform="translate(82 64) scale(.64)">${vinyl}${face(0,0)}</g><path d="M119 80 137 39l15 4 -13 29" fill="${orange}"/>`,
    `<g stroke-width="4"><rect x="22" y="40" width="75" height="41" rx="20" fill="${sun}"/><rect x="41" y="54" width="40" height="13" rx="6" fill="${white}"/><rect x="76" y="40" width="75" height="41" rx="20" fill="${purple}"/><path d="M62 61h48" stroke="${ink}" stroke-width="8"/></g>`,
    `<rect x="23" y="36" width="120" height="69" rx="10" fill="${white}"/><path d="M42 36V24h19v12M73 36l7 -13h25l7 13"/><circle cx="84" cy="71" r="28" fill="${purple}"/><circle cx="84" cy="71" r="16" fill="${ink}"/><circle cx="77" cy="64" r="6" fill="${white}"/><path d="M35 49h12"/>`,
    `<path d="M30 80V62a53 53 0 0 1 106 0v18" stroke-width="11"/><rect x="19" y="62" width="33" height="46" rx="13" fill="${orange}"/><rect x="113" y="62" width="33" height="46" rx="13" fill="${orange}"/><path d="M80 86V45l21 7 -1 11 -15 -5v28" fill="${ink}"/><ellipse cx="73" cy="87" rx="12" ry="9" fill="${ink}"/>`,
    `<rect x="39" y="15" width="89" height="96" rx="9" fill="${white}"/>${[38,62,86].map(y=>`<path d="M51 ${y}l6 6 9 -12" stroke="#148361" stroke-width="5"/><path d="M78 ${y}h32"/>`).join('')}`,
    frame+grid+`<path d="M68 70h24" stroke="${purple}" stroke-width="8"/><path d="M105 89h22" stroke="${orange}" stroke-width="8"/>`,
    frame+`<rect x="39" y="50" width="85" height="16" rx="4" fill="${mint}"/><rect x="39" y="74" width="56" height="16" rx="4" fill="${purple}"/><path d="M109 75l40 17 -17 5 -7 17Z" fill="${sun}"/>`,
    `<rect x="22" y="24" width="120" height="81" rx="14" fill="${white}"/><rect x="41" y="37" width="79" height="22" rx="11" fill="${mint}"/><circle cx="108" cy="48" r="8" fill="${ink}"/><rect x="41" y="70" width="79" height="22" rx="11" fill="${sun}"/><circle cx="54" cy="81" r="8" fill="${ink}"/>`
  ];
  const cover=i=>svg(`<g transform="rotate(${i%2?8:-7} 85 63)">${art[i]}</g>${star(24,23,11)}${star(145,91,13)}`);
  return {dj,cover};
})();
