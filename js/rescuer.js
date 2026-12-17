// 과학 구조대 대원 그리기 (태블릿·칠판 공용). 저장소 접근 코드는 없어요.
const INK='#26283b';
const BODY=[['sky','하늘','#7cc8ff'],['mint','민트','#6fe0c3'],['yellow','노랑','#ffd84d'],['orange','주황','#ff9f4a'],['pink','분홍','#ff8fb5'],['purple','보라','#b59cff'],['red','빨강','#ff6b6b'],['lime','연두','#a8e06a'],['white','하양','#f4f4f8'],['brown','갈색','#c99a6b']];
const SCARF=[['red','빨강','#ff4757'],['orange','주황','#ff8a00'],['yellow','노랑','#ffd000'],['green','초록','#2ecc71'],['blue','파랑','#2f80ff'],['purple','보라','#8e5cff'],['black','검정','#2b2d42'],['white','하양','#ffffff']];
const EYES=[['round','동글동글'],['sparkle','반짝반짝'],['happy','싱글벙글'],['focus','진지한']];
const HATS=[['none','없음'],['helmet','구조 헬멧'],['cap','대원 모자'],['goggles','실험 고글'],['antenna','더듬이'],['sprout','새싹'],['propeller','프로펠러 모자'],['atom','원자'],['headlamp','헤드랜턴'],['flask','플라스크'],['gradcap','학사모'],['bow','리본'],['magnet','자석'],['santa','산타 모자'],['tree','트리 모자'],['antlers','루돌프 뿔'],['snowman','눈사람 모자']];
const FX=[['none','없음'],['sparkle','반짝이'],['bubbles','거품'],['orbit','전자 궤도'],['bolt','번개'],['aura','오라'],['hearts','하트'],['leaves','나뭇잎'],['snow','눈송이'],['lights','트리 전구'],['gifts','선물 상자']];
const GEST=[
 ['observe','관찰하는','돋보기로 자세히 살펴봐요'],
 ['question','질문하는','손 들고 “왜?”라고 물어요'],
 ['think','고민하는','턱을 괴고 곰곰이 생각해요'],
 ['experiment','실험하는','플라스크로 직접 해 봐요'],
 ['record','기록하는','본 것을 꼼꼼히 적어요'],
 ['measure','측정하는','자로 정확하게 재요'],
 ['eureka','발견하는','“알았다!” 아이디어 번쩍'],
 ['salute','출동하는','경례! 구조 준비 완료']
];
const col=(list,k)=>(list.find(x=>x[0]===k)||list[0])[2];

const arm=(d,h,c)=>`<path d="${d}" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/><circle cx="${h[0]}" cy="${h[1]}" r="8" fill="${c}" stroke="${INK}" stroke-width="3.5"/>`;
const hipL=c=>arm('M60,142 Q40,152 56,164',[56,164],c);
const downL=c=>arm('M60,142 Q46,160 50,176',[50,176],c);

const POSE={
 observe:c=>({arms:downL(c)+arm('M140,142 Q164,146 158,128',[158,128],c),
   front:`<line x1="141" y1="114" x2="156" y2="128" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><circle cx="124" cy="99" r="21" fill="#bfe9ff" fill-opacity=".45" stroke="${INK}" stroke-width="5"/><path d="M112,90 Q116,84 123,83" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`,mouth:'smile'}),
 question:c=>({arms:hipL(c)+arm('M140,140 Q160,112 158,70',[158,70],c),
   back:`<g class="wig"><circle cx="40" cy="46" r="23" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M50,64 L58,76 L42,67" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><text x="40" y="57" text-anchor="middle" font-family="Jua,sans-serif" font-size="32" fill="#1d2340">?</text></g>`,mouth:'o'}),
 think:c=>({arms:downL(c)+arm('M140,144 Q152,152 116,134',[114,132],c),
   back:`<g><circle class="blink" cx="146" cy="56" r="5" fill="#fff" stroke="${INK}" stroke-width="3"/><circle class="blink" cx="158" cy="40" r="8" fill="#fff" stroke="${INK}" stroke-width="3"/><g class="blink"><ellipse cx="178" cy="20" rx="17" ry="13" fill="#fff" stroke="${INK}" stroke-width="3"/><text x="178" y="26" text-anchor="middle" font-family="Jua,sans-serif" font-size="16" fill="${INK}">…</text></g></g>`,mouth:'flat',look:'up'}),
 experiment:c=>({arms:downL(c),
   front:`<path d="M163,86 h14 v14 l14,25 q3,7 -5,7 h-32 q-8,0 -5,-7 l14,-25 z" fill="#fff" fill-opacity=".85" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M157,116 h26 l7,13 q1,3 -3,3 h-34 q-4,0 -3,-3 z" fill="#7cf29a"/><circle class="rise" cx="168" cy="82" r="3.5" fill="#7cf29a"/><circle class="rise" cx="174" cy="80" r="2.6" fill="#7cf29a"/><circle class="rise" cx="171" cy="84" r="3" fill="#7cf29a"/>`+arm('M140,142 Q162,152 162,118',[161,117],c),mouth:'smile'}),
 record:c=>({arms:arm('M60,142 Q60,172 80,170',[80,170],c),
   front:`<rect x="76" y="134" width="46" height="54" rx="5" fill="#e9b872" stroke="${INK}" stroke-width="4"/><rect x="82" y="142" width="34" height="40" fill="#fff"/><path d="M87,152 h24 M87,160 h24 M87,168 h16" stroke="#9aa3c7" stroke-width="3"/><rect x="91" y="130" width="16" height="9" rx="2" fill="${INK}"/><line x1="128" y1="146" x2="112" y2="166" stroke="#ffb02e" stroke-width="7" stroke-linecap="round"/><line x1="112" y1="166" x2="109" y2="170" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`+arm('M140,142 Q148,152 128,148',[128,148],c),mouth:'smile'}),
 measure:c=>({arms:hipL(c),
   back:`<rect x="160" y="64" width="18" height="122" rx="3" fill="#ffd84d" stroke="${INK}" stroke-width="4"/><path d="M160,76 h7 M160,88 h10 M160,100 h7 M160,112 h10 M160,124 h7 M160,136 h10 M160,148 h7 M160,160 h10 M160,172 h7" stroke="${INK}" stroke-width="2.5"/>`,
   front:arm('M140,144 Q160,150 166,124',[166,124],c),mouth:'smile'}),
 eureka:c=>({arms:arm('M60,138 Q42,112 40,88',[40,88],c)+arm('M140,138 Q158,112 160,88',[160,88],c),
   back:`<g class="glow"><path d="M160,28 v-10 M138,38 l-8,-6 M182,38 l8,-6 M134,58 h-10 M186,58 h10" stroke="#ffb02e" stroke-width="4" stroke-linecap="round"/></g><circle cx="160" cy="58" r="17" fill="#fff36b" stroke="${INK}" stroke-width="4"/><rect x="152" y="72" width="16" height="12" rx="3" fill="#b9c0d6" stroke="${INK}" stroke-width="3.5"/>`,mouth:'big'}),
 salute:c=>({arms:hipL(c)+arm('M140,142 Q166,120 134,80',[134,80],c),
   back:`<path class="glow" d="M30,70 l4,9 l9,4 l-9,4 l-4,9 l-4,-9 l-9,-4 l9,-4 z" fill="#fff36b" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`,mouth:'smile'})
};

function eyes(k,look){
  const dy=look==='up'?-3:0,P=[[84,100+dy],[116,100+dy]];
  if(k==='happy')return P.map(([x,y])=>`<path d="M${x-8},${y+3} Q${x},${y-7} ${x+8},${y+3}" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`).join('');
  if(k==='sparkle')return P.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9.5" fill="${INK}"/><circle cx="${x-3}" cy="${y-3}" r="3.6" fill="#fff"/><circle cx="${x+3}" cy="${y+3}" r="1.7" fill="#fff"/>`).join('');
  if(k==='focus')return P.map(([x,y],i)=>`<circle cx="${x}" cy="${y+1}" r="6.5" fill="${INK}"/><circle cx="${x-2}" cy="${y-1}" r="2" fill="#fff"/><path d="M${x-9},${y-8+(i?2:-1)} L${x+9},${y-8+(i?-1:2)}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`).join('');
  return P.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7.5" fill="${INK}"/><circle cx="${x-2.5}" cy="${y-2.5}" r="2.6" fill="#fff"/>`).join('');
}
const MOUTH={smile:`<path d="M93,116 Q100,123 107,116" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
 o:`<ellipse cx="100" cy="119" rx="4.5" ry="5.5" fill="${INK}"/>`,
 flat:`<path d="M93,119 Q97,116 100,119 Q103,122 107,119" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`,
 big:`<path d="M90,114 Q100,130 110,114 Z" fill="${INK}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M95,121 Q100,125 105,121" fill="#ff8fa3"/>`};

function hat(k,s){
  if(k==='helmet')return `<path d="M49,88 C47,36 153,36 151,88 Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M50,80 H150" stroke="${s}" stroke-width="8"/><path d="M50,80 H150" stroke="${INK}" stroke-width="0"/><rect x="92" y="30" width="16" height="12" rx="4" fill="#ff5a5f" stroke="${INK}" stroke-width="3.5"/><circle cx="100" cy="61" r="11" fill="#fff" stroke="${INK}" stroke-width="3.5"/><text x="100" y="68" text-anchor="middle" font-family="Jua,sans-serif" font-size="19" fill="#1d2340">?</text>`;
  if(k==='cap')return `<path d="M56,80 C56,40 144,40 144,80 Z" fill="${s}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M118,78 Q150,72 168,82 Q150,90 118,84 Z" fill="${s}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><circle cx="100" cy="44" r="4" fill="${INK}"/><circle cx="88" cy="64" r="9" fill="#fff" stroke="${INK}" stroke-width="3"/><text x="88" y="70" text-anchor="middle" font-family="Jua,sans-serif" font-size="16" fill="#1d2340">?</text>`;
  if(k==='goggles')return `<path d="M54,72 H146" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><circle cx="84" cy="70" r="13" fill="#8fe3ff" stroke="${INK}" stroke-width="4"/><circle cx="116" cy="70" r="13" fill="#8fe3ff" stroke="${INK}" stroke-width="4"/><path d="M78,65 Q82,61 87,62 M110,65 Q114,61 119,62" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  if(k==='antenna')return `<path d="M86,56 Q80,40 72,30 M114,56 Q120,40 128,30" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="72" cy="28" r="7" fill="${s}" stroke="${INK}" stroke-width="3.5"/><circle cx="128" cy="28" r="7" fill="${s}" stroke="${INK}" stroke-width="3.5"/>`;
  if(k==='sprout')return `<g class="wig"><path d="M100,52 Q99,40 100,32" fill="none" stroke="#3aa655" stroke-width="5" stroke-linecap="round"/><path d="M100,36 Q86,22 74,30 Q86,42 100,36 Z" fill="#6fd36b" stroke="${INK}" stroke-width="3.5"/><path d="M100,34 Q112,18 126,24 Q116,38 100,34 Z" fill="#6fd36b" stroke="${INK}" stroke-width="3.5"/></g>`;
  if(k==='propeller')return `<path d="M60,74 C60,42 140,42 140,74 Z" fill="${s}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M100,46 V30" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><g class="spin"><ellipse cx="86" cy="28" rx="15" ry="5" fill="#ffd84d" stroke="${INK}" stroke-width="3"/><ellipse cx="114" cy="28" rx="15" ry="5" fill="#2f80ff" stroke="${INK}" stroke-width="3"/></g><circle cx="100" cy="28" r="4" fill="${INK}"/>`;
  if(k==='atom')return `<g class="turn"><ellipse cx="100" cy="28" rx="24" ry="8" fill="none" stroke="${INK}" stroke-width="3"/><ellipse cx="100" cy="28" rx="24" ry="8" fill="none" stroke="${INK}" stroke-width="3" transform="rotate(60 100 28)"/><ellipse cx="100" cy="28" rx="24" ry="8" fill="none" stroke="${INK}" stroke-width="3" transform="rotate(120 100 28)"/></g><circle cx="100" cy="28" r="6" fill="${s}" stroke="${INK}" stroke-width="3"/>`;
  if(k==='headlamp')return `<path class="glow" d="M112,66 L192,40 L192,100 L112,80 Z" fill="#fff36b" fill-opacity=".45"/><path d="M54,76 H146" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><rect x="86" y="62" width="28" height="20" rx="6" fill="#ffd84d" stroke="${INK}" stroke-width="4"/><circle cx="100" cy="72" r="5" fill="#fff"/>`;
  if(k==='flask')return `<path d="M95,12 h10 v12 l12,22 q2,5 -4,5 h-26 q-6,0 -4,-5 l12,-22 z" fill="#fff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M89,38 h22 l5,9 q1,3 -3,3 h-26 q-4,0 -3,-3 z" fill="#c38bff"/><circle class="rise" cx="100" cy="8" r="3" fill="#c38bff"/><circle class="rise" cx="104" cy="10" r="2.2" fill="#c38bff" style="animation-delay:.7s"/>`;
  if(k==='gradcap')return `<path d="M74,58 V70 Q100,80 126,70 V58" fill="${INK}"/><path d="M56,50 L100,34 L144,50 L100,66 Z" fill="${INK}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M100,50 L138,56 V74" stroke="#ffd000" stroke-width="3" fill="none"/><circle cx="138" cy="77" r="4" fill="#ffd000"/><circle cx="100" cy="50" r="3" fill="#ffd000"/>`;
  if(k==='bow')return `<path d="M128,56 L110,42 Q106,56 110,70 Z" fill="${s}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><path d="M128,56 L146,42 Q150,56 146,70 Z" fill="${s}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="128" cy="56" r="6" fill="${s}" stroke="${INK}" stroke-width="3.5"/>`;
  if(k==='magnet')return `<path d="M84,22 V38 A16,16 0 0 0 116,38 V22" fill="none" stroke="${INK}" stroke-width="16"/><path d="M84,28 V38 A16,16 0 0 0 116,38 V28" fill="none" stroke="#ff4757" stroke-width="9"/><path d="M84,20 V28 M116,20 V28" stroke="#cfd5e6" stroke-width="9"/><path class="glow" d="M72,14 l-6,-6 M128,14 l6,-6 M100,10 v-6" stroke="#2f80ff" stroke-width="3" stroke-linecap="round"/>`;
  if(k==='santa')return `<path d="M58,70 Q68,28 112,30 Q150,36 166,76 L154,80 Q144,58 128,52 Q138,62 142,70 Z" fill="#e63946" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><rect x="50" y="62" width="100" height="18" rx="9" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="160" cy="84" r="10" fill="#fff" stroke="${INK}" stroke-width="4"/>`;
  if(k==='tree')return `<path d="M100,10 L128,40 L118,40 L134,58 L124,58 L140,74 L60,74 L76,58 L66,58 L82,40 L72,40 Z" fill="#2f9e44" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M72,64 Q100,72 126,60 M80,48 Q100,54 118,46" stroke="#ffd000" stroke-width="3" fill="none"/><circle class="blink" cx="88" cy="62" r="4" fill="#ff4757"/><circle class="blink" style="animation-delay:.4s" cx="112" cy="50" r="4" fill="#2f80ff"/><circle class="blink" style="animation-delay:.8s" cx="118" cy="66" r="4" fill="#ffd000"/><path class="glow" d="M100,0 l3,6 l7,1 l-5,5 l1,7 l-6,-3 l-6,3 l1,-7 l-5,-5 l7,-1 z" fill="#ffd000" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
  if(k==='antlers'){const a='M80,60 Q70,42 64,24 M68,36 L52,30 M65,28 L72,14';const m='M120,60 Q130,42 136,24 M132,36 L148,30 M135,28 L128,14';
    return `<path d="M56,74 Q100,40 144,74" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="${a} ${m}" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/><path d="${a} ${m}" fill="none" stroke="#b06a32" stroke-width="5" stroke-linecap="round"/><ellipse cx="62" cy="66" rx="10" ry="6" fill="#b06a32" stroke="${INK}" stroke-width="3" transform="rotate(-30 62 66)"/><ellipse cx="138" cy="66" rx="10" ry="6" fill="#b06a32" stroke="${INK}" stroke-width="3" transform="rotate(30 138 66)"/>`;}
  if(k==='snowman')return `<circle cx="100" cy="40" r="15" fill="#fff" stroke="${INK}" stroke-width="3.5"/><circle cx="100" cy="20" r="11" fill="#fff" stroke="${INK}" stroke-width="3.5"/><path d="M90,29 Q100,34 110,29" stroke="#ff4757" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="96" cy="18" r="1.8" fill="${INK}"/><circle cx="104" cy="18" r="1.8" fill="${INK}"/><path d="M100,21 l8,2 l-8,1 z" fill="#ff8a00"/><rect x="93" y="0" width="14" height="9" fill="${INK}"/><path d="M88,10 H112" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><circle cx="100" cy="38" r="1.8" fill="${INK}"/><circle cx="100" cy="45" r="1.8" fill="${INK}"/>`;
  return '';
}

/* 주변 효과: back은 캐릭터 뒤, front는 앞 */
let fxId=0;
function fx(k,s){
  const st=(d)=>`style="animation-delay:${d}s"`;
  const star=(x,y,r,d)=>`<path class="tw" ${st(d)} d="M${x},${y-r} Q${x},${y} ${x+r},${y} Q${x},${y} ${x},${y+r} Q${x},${y} ${x-r},${y} Q${x},${y} ${x},${y-r} Z" fill="#fff36b" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
  const heart=(x,y,d)=>`<path class="rise" ${st(d)} d="M${x},${y+8} C${x-12},${y} ${x-8},${y-9} ${x},${y-3} C${x+8},${y-9} ${x+12},${y} ${x},${y+8} Z" fill="#ff6b8a" stroke="${INK}" stroke-width="2"/>`;
  const leaf=(x,y,d)=>`<path class="fall" ${st(d)} d="M${x},${y} q10,-10 18,-2 q-8,10 -18,2 z" fill="#6fd36b" stroke="${INK}" stroke-width="2"/>`;
  if(k==='sparkle')return {front:star(26,70,10,0)+star(176,38,8,.4)+star(182,150,11,.8)+star(20,160,7,1.2)};
  if(k==='bubbles')return {front:[[24,150,7,0],[34,110,5,.5],[176,140,8,.9],[168,100,5,1.3],[184,180,6,.3]].map(([x,y,r,d])=>`<circle class="rise" ${st(d)} cx="${x}" cy="${y}" r="${r}" fill="#bfe9ff" fill-opacity=".6" stroke="#5aaee0" stroke-width="2"/>`).join('')};
  if(k==='orbit'){const path='M8,125 A92,26 -12 1 0 192,105 A92,26 -12 1 0 8,125',id='oc'+(++fxId);
    const e=[0,1.5].map(b=>`<circle r="6.5" stroke="${INK}" stroke-width="2.5"><animate attributeName="fill" values="#ff4757;#ffd000;#2ecc71;#2f80ff;#b59cff;#ff4757" dur="2.4s" begin="-${b}s" repeatCount="indefinite"/><animateMotion dur="3s" begin="-${b}s" repeatCount="indefinite" path="${path}"/></circle>`).join('');
    const ring=`<path d="${path}" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="5 6" opacity=".5"/>`;
    return {back:ring+e,front:`<clipPath id="${id}"><polygon points="0,125.9 200,104.1 200,210 0,210"/></clipPath><g clip-path="url(#${id})">${ring}${e}</g>`};}
  if(k==='bolt'){const b=(x,y,d)=>`<path class="flash" ${st(d)} d="M${x},${y} l-12,20 h10 l-6,18 l18,-24 h-10 l8,-14 z" fill="#ffd000" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
    return {front:b(30,60,0)+b(178,120,.5)+b(186,30,1)};}
  if(k==='aura')return {back:`<ellipse class="pulse" cx="100" cy="122" rx="78" ry="92" fill="${s}" fill-opacity=".28"/><ellipse class="pulse" style="animation-delay:.6s" cx="100" cy="122" rx="92" ry="104" fill="none" stroke="${s}" stroke-width="3" stroke-opacity=".5"/>`};
  if(k==='hearts')return {front:heart(28,120,0)+heart(176,90,.6)+heart(20,70,1.2)+heart(184,160,.9)};
  if(k==='leaves')return {front:leaf(16,30,0)+leaf(170,50,.8)+leaf(30,110,1.6)+leaf(176,130,2.2)};
  if(k==='snow')return {front:[[18,0,4,0],[46,10,3,.8],[168,4,5,.4],[186,40,3,1.4],[24,70,3,1.8],[178,90,4,1],[12,120,5,2.2],[150,0,3,2.6]].map(([x,y,r,d])=>`<circle class="snow" ${st(d)} cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#9fb4d8" stroke-width="1.5"/>`).join('')};
  if(k==='lights'){const C=['#ff4757','#ffd000','#2ecc71','#2f80ff','#ff8a00'];let b='';
    for(let i=0;i<=10;i++){const t=i/10,x=(1-t)**2*4+2*(1-t)*t*100+t*t*196,y=(1-t)**2*30+2*(1-t)*t*96+t*t*30;
      b+=`<circle class="blink" ${st((i%3)*.45)} cx="${x.toFixed(1)}" cy="${(y+5).toFixed(1)}" r="5" fill="${C[i%5]}" stroke="${INK}" stroke-width="1.5"/>`;}
    return {back:`<path d="M4,30 Q100,96 196,30" fill="none" stroke="#2f6b3a" stroke-width="3"/>`+b};}
  if(k==='gifts'){const g=(x,y,w,c,r,d)=>`<g class="hop" ${st(d)}><rect x="${x}" y="${y}" width="${w}" height="${w}" rx="3" fill="${c}" stroke="${INK}" stroke-width="3"/><path d="M${x+w/2},${y} v${w} M${x},${y+w/2} h${w}" stroke="${r}" stroke-width="4"/><path d="M${x+w/2},${y} q-9,-9 -12,0 z M${x+w/2},${y} q9,-9 12,0 z" fill="${r}" stroke="${INK}" stroke-width="2"/></g>`;
    return {front:g(6,170,26,'#ff4757','#ffd000',0)+g(166,166,28,'#2ecc71','#ff4757',.5)+g(172,140,18,'#2f80ff','#fff',1)};}
  return {};
}

/* 캐릭터 한 명을 SVG로 그림 (칠판 화면에서도 같은 함수를 씀) */
function drawRescuer(o,cls=''){
  const b=col(BODY,o.b),s=col(SCARF,o.s),p=(POSE[o.g]||POSE.salute)(b),f=fx(o.x,s);
  return `<svg class="rc ${cls}" viewBox="0 0 200 210" role="img" aria-label="과학 구조대 대원">${f.back||''}<g class="bob">
  ${p.back||''}
  <ellipse cx="82" cy="193" rx="15" ry="9" fill="${INK}"/><ellipse cx="118" cy="193" rx="15" ry="9" fill="${INK}"/>
  <rect x="55" y="50" width="90" height="140" rx="45" fill="${b}" stroke="${INK}" stroke-width="4.5"/>
  <ellipse cx="100" cy="168" rx="28" ry="18" fill="#fff" fill-opacity=".35"/>
  <ellipse cx="72" cy="113" rx="7.5" ry="4.5" fill="#ff7a9a" fill-opacity=".45"/><ellipse cx="128" cy="113" rx="7.5" ry="4.5" fill="#ff7a9a" fill-opacity=".45"/>
  ${eyes(o.e,p.look)}${MOUTH[p.mouth]}
  <path d="M57,130 Q100,148 143,130 L143,144 Q100,162 57,144 Z" fill="${s}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M114,150 L126,174 L112,170 L106,152 Z" fill="${s}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
  <circle cx="86" cy="158" r="8" fill="#fff" stroke="${INK}" stroke-width="3"/><text x="86" y="164" text-anchor="middle" font-family="Jua,sans-serif" font-size="15" fill="#1d2340">?</text>
  ${hat(o.h,s)}
  ${p.arms}${p.front||''}
  </g>${f.front||''}</svg>`;
}

export {INK,BODY,SCARF,EYES,HATS,FX,GEST,col,eyes,hat,fx,drawRescuer};
