// lp-src/app.js が元。docs/lp/ のほうは build.py が書き出すので、直すのはこちら
{
const $=id=>document.getElementById(id), L=window.LP;
// 色はアプリの Models.swift と同じ値
const THEMES=[
 {"id": "pastelMix", "accent": "#409eeb", "btn": "#1a6bb8", "btnInk": "#ffffff", "second": "#d9c9f7", "page": "#F1ECFB", "night": "#2A2838"},
 {"id": "strawberryMilk", "accent": "#f073a1", "btn": "#cc4078", "btnInk": "#ffffff", "second": "#fcb8cf", "page": "#FFC9DB", "night": "#43222F"},
 {"id": "honeyPeach", "accent": "#f28f61", "btn": "#c75729", "btnInk": "#ffffff", "second": "#fcd18f", "page": "#FFD3B3", "night": "#452A1D"},
 {"id": "lemonSorbet", "accent": "#f0c747", "btn": "#f0c747", "btnInk": "#29241a", "second": "#fce894", "page": "#FFEB9C", "night": "#3E3415"},
 {"id": "matchaLatte", "accent": "#8fad61", "btn": "#4f7d33", "btnInk": "#ffffff", "second": "#cce3ad", "page": "#CFE0AE", "night": "#29361C"},
 {"id": "mintSoda", "accent": "#40bda3", "btn": "#1c806e", "btnInk": "#ffffff", "second": "#94def5", "page": "#A9E8DA", "night": "#153A35"},
 {"id": "sodaSky", "accent": "#54abf0", "btn": "#1f70bf", "btnInk": "#ffffff", "second": "#a8dbfc", "page": "#B2DDFB", "night": "#193349"},
 {"id": "lavenderMist", "accent": "#997ae8", "btn": "#7052c2", "btnInk": "#ffffff", "second": "#d1bdfa", "page": "#D7C7FA", "night": "#302650"},
 {"id": "milkTea", "accent": "#b08f6e", "btn": "#876345", "btnInk": "#ffffff", "second": "#e3cfb8", "page": "#E3CDB4", "night": "#3A2C20"},
 {"id": "monoPearl", "accent": "#78808f", "btn": "#596170", "btnInk": "#ffffff", "second": "#c7ccd9", "page": "#D3D7DF", "night": "#262A31"}];
// 名前の | は、幅が足りないときに折り返してよい場所
THEMES.forEach(t=>{const n=L.names[t.id];t.name=n.replace("|","");t.label=n.replace("|","<wbr>")});const LINES=L.lines;
/* 飲みものとお菓子。光は左上から */
let uid=0;
const TUM="M54 66 63 266q1 14 15 14h44q14 0 15-14l9-200z", GOB="M44 84c0 66 20 98 48 102v66c-20 3-34 9-36 18-1 6 3 10 10 10h68c7 0 11-4 10-10-2-9-16-15-36-18v-66c28-4 48-36 48-102z", BOWL="M44 84c0 66 20 98 56 102 36-4 56-36 56-102z", PAR="M50 62c4 70 18 128 38 160v30c-16 3-28 9-30 18-1 6 3 10 9 10h66c6 0 10-4 9-10-2-9-14-15-30-18v-30c20-32 34-90 38-160z", PARB="M50 62c4 70 18 128 38 162h24c20-34 34-92 38-162z";
const straw=(c,x=112,r=12)=>`<g transform="rotate(${r} ${x} 200)"><rect x="${x-6}" y="8" width="12" height="190" rx="5" fill="#fff"/>${[0,1,2,3,4,5,6].map(i=>`<path d="M${x-6} ${24+i*26}l12-9v11l-12 9z" fill="${c}"/>`).join("")}</g>`;
const ice=(x,y,r)=>`<rect x="${x}" y="${y}" width="32" height="32" rx="8" fill="#fff" fill-opacity=".45" stroke="#fff" stroke-opacity=".75" stroke-width="2.500" transform="rotate(${r} ${x+16} ${y+16})"/>`;
const scoop=(x,y,r,c,d)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x+r*.2} ${y-r*.98}a${r} ${r} 0 0 1 ${r*.3} ${r*1.900}a${r*1.300} ${r*1.300} 0 0 0-${r*.3}-${r*1.900}z" fill="${d}"/><path d="M${x-r*.62} ${y-r*.3}a${r*.7} ${r*.7} 0 0 1 ${r*.42}-${r*.42}" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>`;
const leaf=(x,y,r,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0c-14-10-15-30 0-42 15 12 14 32 0 42z" fill="#4db87f"/><path d="M0 0c15-10 14-30 0-42z" fill="#36a06a"/><path d="M0-3v-32" stroke="#c9f0d6" stroke-width="2"/></g>`;
const cherry=(x,y)=>`<path d="M${x} ${y-8}q6-26 24-34" stroke="#7c4a34" stroke-width="3" fill="none"/><circle cx="${x}" cy="${y}" r="13" fill="#e5445f"/><path d="M${x+3} ${y-12.500}a13 13 0 0 1 0 25 20 20 0 0 0 0-25z" fill="#c22c49"/><circle cx="${x-5}" cy="${y-4}" r="3" fill="#fff"/>`;
const steam=`<g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"><path d="M78 92c-12-16 10-24 0-42"/><path d="M106 88c-12-18 11-28 0-48"/></g>`;
const glass=(shape,inner,o={})=>{const i="g"+uid++,b=o.body||shape;return`<clipPath id="${i}"><path d="${b}"/></clipPath><path d="${shape}" fill="#fff" fill-opacity=".5"/><g clip-path="url(#${i})">${inner}<path d="M118 40h60v260h-74c18-60 20-160 14-260z" fill="#3b1530" fill-opacity=".09"/><path d="M66 84c1 50 4 90 9 140" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none" opacity=".75"/></g><path d="${shape}" fill="none" stroke="#fff" stroke-width="4.500" stroke-linejoin="round"/>`};
const cup=(liq,art,c,cd)=>`<ellipse cx="100" cy="268" rx="92" ry="14" fill="${cd}"/><ellipse cx="100" cy="263" rx="92" ry="13" fill="${c}"/><ellipse cx="100" cy="262" rx="52" ry="7" fill="${cd}"/><path d="M150 164c44-10 46 54-10 50" fill="none" stroke="${c}" stroke-width="13"/><path d="M34 146h132c0 66-22 112-50 114H84c-28-2-50-48-50-114z" fill="${c}"/><path d="M118 146h48c0 66-22 112-50 114h-14c18-22 22-70 16-114z" fill="${cd}"/><ellipse cx="100" cy="146" rx="66" ry="17" fill="#fff"/><ellipse cx="100" cy="148" rx="58" ry="13" fill="${liq}"/>${art}<path d="M50 178c2 24 9 44 18 58" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>`;
const wave=(y,c,h=300)=>`<path d="M0 ${y}q25-13 50 0t50 0 50 0 50 0v${h}H0z" fill="${c}"/>`;
const DRINK={
 pastelMix:()=>`<g transform="rotate(16 140 60)"><rect x="126" y="0" width="20" height="96" rx="5" fill="#dca66c"/><path d="M126 14h20M126 32h20M126 50h20" stroke="#b97f45" stroke-width="3"/></g>`+scoop(78,52,30,"#ffd0df","#f5aac3")+scoop(118,48,30,"#fff3cf","#f3dc9c")+glass(PAR,wave(60,"#fff")+wave(82,"#f994bd")+wave(108,"#fcb380")+wave(133,"#fade75")+wave(158,"#70d6c2")+wave(182,"#7ac2fa")+wave(205,"#b899f5"),{body:PARB})+cherry(98,16),
 strawberryMilk:()=>straw("#f073a1",106,11)+glass(TUM,wave(92,"#fff3f6")+wave(140,"#ffd3e0")+wave(186,"#fba9c2")+wave(226,"#e8557f")+`<circle cx="86" cy="244" r="9" fill="#c93763"/><circle cx="114" cy="252" r="10" fill="#c93763"/>`)+`<g transform="rotate(-18 56 60)"><path d="M56 92C34 78 26 56 36 44c10-10 32-10 41 0 9 12 1 34-21 48z" fill="#ee4468"/><path d="M62 88c18-14 22-34 14-45 12 10 8 32-14 45z" fill="#c92b50"/><g fill="#ffe27a"><circle cx="46" cy="56" r="2"/><circle cx="58" cy="54" r="2"/><circle cx="68" cy="58" r="2"/><circle cx="52" cy="68" r="2"/><circle cx="62" cy="70" r="2"/></g><path d="M36 42l12-2 8-10 8 10 13 2-11 8H47z" fill="#4db87f"/></g>`,
 honeyPeach:()=>straw("#f09061",112,14)+glass(GOB,wave(100,"#ffe4bd")+wave(124,"#ffc48b")+wave(152,"#f99a63")+ice(66,96,-12)+ice(102,104,14),{body:BOWL})+`<g transform="rotate(-24 52 78)"><circle cx="52" cy="66" r="33" fill="#ffb27d"/><path d="M60 34a33 33 0 0 1 2 64 40 40 0 0 0-2-64z" fill="#ef7f5b"/><circle cx="50" cy="66" r="24" fill="#ffe0b0"/><circle cx="50" cy="66" r="9" fill="#d9705a"/></g>`,
 lemonSorbet:()=>`<g transform="rotate(20 146 90)"><circle cx="146" cy="76" r="32" fill="#f6c935"/><circle cx="146" cy="76" r="26" fill="#fffbe0"/><g stroke="#f6c935" stroke-width="4">${[0,30,60,90,120,150].map(a=>`<path d="M146 52v48" transform="rotate(${a} 146 76)"/>`).join("")}</g></g>`+scoop(72,96,31,"#fff0a0","#f0d565")+scoop(122,98,31,"#ffe777","#eac845")+scoop(98,62,32,"#fff6c2","#f3dd80")+leaf(100,38,28,.8)+leaf(96,38,-36,.7)+glass(GOB.replaceAll("84c0 66 20 98 48 102","110c4 50 24 74 48 78").replace("c28-4 48-36 48-102z","c24-4 44-28 48-78z"),`<rect y="90" width="200" height="110" fill="#ffe777"/>`+wave(150,"#f5d045"),{body:"M44 110c4 50 24 74 56 78 32-4 52-28 56-78z"}),
 matchaLatte:()=>steam+cup("#8fb562",`<path d="M100 158c-20-3-22-14-9-16 4-1 8 1 9 4 1-3 5-5 9-4 13 2 11 13-9 16z" fill="#f4f8e4"/>`,"#fdfaf0","#dfe3c6"),
 mintSoda:()=>straw("#40bda3",114,12)+glass(TUM,wave(88,"#d5fbf0")+wave(150,"#97ead6")+wave(212,"#4fcdb4")+ice(70,100,-10)+ice(100,122,16)+ice(72,150,8)+`<g fill="#fff" fill-opacity=".8"><circle cx="92" cy="202" r="4"/><circle cx="112" cy="222" r="5"/><circle cx="84" cy="236" r="3.500"/><circle cx="118" cy="186" r="3"/><circle cx="100" cy="252" r="4"/></g>`)+leaf(82,78,-30)+leaf(90,74,12,1.100)+leaf(74,82,-70,.8),
 sodaSky:()=>straw("#54abf0",128,16)+scoop(94,64,40,"#fffdf4","#e9e3d2")+glass(GOB,wave(92,"#d3f0ff")+wave(122,"#83ccfb")+wave(154,"#3f9fec")+ice(62,100,-14)+ice(104,108,12)+`<g fill="#fff" fill-opacity=".85"><circle cx="90" cy="150" r="4"/><circle cx="108" cy="164" r="3.500"/></g>`,{body:BOWL})+cherry(92,22),
 lavenderMist:()=>steam+cup("#b79df0",`<ellipse cx="86" cy="146" rx="18" ry="4" fill="#d9caff"/>`,"#fbf8ff","#dcd0f5")+`<g transform="rotate(38 150 236)"><path d="M150 276v-92" stroke="#6fae7d" stroke-width="4"/>${[0,1,2,3,4].map(i=>`<ellipse cx="${143-i*.3}" cy="${222-i*14}" rx="7" ry="9" fill="#8a69df"/><ellipse cx="${157+i*.3}" cy="${218-i*14}" rx="7" ry="9" fill="#a88af0"/>`).join("")}<ellipse cx="150" cy="148" rx="7" ry="10" fill="#8a69df"/></g>`,
 milkTea:()=>steam+cup("#d7a877",`<path d="M66 148q18-9 34 0t34 0" stroke="#fff3e2" stroke-width="5" stroke-linecap="round" fill="none"/>`,"#fffaf3","#e6d3be")+`<g transform="rotate(-9 40 252)"><rect x="8" y="238" width="52" height="24" rx="6" fill="#d99b57"/><path d="M44 238h10q6 0 6 6v12q0 6-6 6H44z" fill="#bf8142"/><g fill="#a86b30"><circle cx="20" cy="246" r="2"/><circle cx="32" cy="246" r="2"/><circle cx="20" cy="255" r="2"/><circle cx="32" cy="255" r="2"/></g></g>`,
 monoPearl:()=>`<g transform="rotate(10 104 200)"><rect x="94" y="4" width="20" height="200" rx="6" fill="#59606e"/><rect x="94" y="4" width="8" height="200" rx="4" fill="#7b8392"/></g>`+glass(TUM,wave(88,"#fbfbfd")+wave(130,"#e4e7ee")+wave(176,"#c3c8d4")+[[78,266],[98,268],[119,264],[88,248],[109,247],[127,246],[76,240],[98,229],[118,228]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="11" fill="#353a46"/><circle cx="${x-3}" cy="${y-4}" r="3" fill="#aab1c0"/>`).join(""))+`<path d="M46 66h108" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`,
};
const draw=id=>`<svg viewBox="0 0 200 292" aria-hidden="true"><ellipse cx="108" cy="280" rx="80" ry="9" fill="#2a1018" fill-opacity=".2"/>${DRINK[id]()}</svg>`;
let cur=1,nite=false;
function fade(src,alt){const v=$("view"),im=new Image;im.src=src;im.alt=alt;im.style.opacity=0;v.append(im);const go=()=>requestAnimationFrame(()=>{im.style.opacity=1;setTimeout(()=>{while(v.firstElementChild!==im&&v.contains(im))v.firstElementChild.remove()},600)});im.complete?go():im.onload=go}
function set(i,first){cur=i;const t=THEMES[i],r=document.documentElement.style;
 for(const[k,v]of Object.entries({page:nite?t.night:t.page,accent:t.accent,btn:t.btn,btnInk:t.btnInk,second:t.second}))$("shop").style.setProperty("--"+k,v);
 for(const[k,v]of Object.entries({page:t.page,night:t.night,accent:t.accent,btn:t.btn,btnInk:t.btnInk,second:t.second}))r.setProperty("--"+k,v);
 $("shop").classList.toggle("nite",nite);$("lamp").setAttribute("aria-pressed",nite);$("lampt").textContent=nite?L.toDay:L.toNight;
 $("nn").textContent=t.name;$("nt").textContent=LINES[t.id];if(!first)fade(`${L.img}${nite?"d":"t"}-${t.id}.webp`,L.alt.replace("%",t.name));
 if(!first){$("dimg").src=`${L.img}t-${t.id}.webp`;$("nimg").src=`${L.img}d-${t.id}.webp`}
 document.querySelectorAll("[data-t]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.t===i))}
$("cups").innerHTML=THEMES.map((t,i)=>`<button data-t="${i}">${draw(t.id)}<span>${t.label}</span></button>`).join("");
$("rail").innerHTML=THEMES.map((t,i)=>`<button class="slip" data-t="${i}" style="--c:${i?t.accent:"#b899f5"};--d:${t.btn}"><b>${t.name}</b><span>${LINES[t.id]}</span></button>`).join("");
document.addEventListener("click",e=>{const b=e.target.closest("[data-t]");b&&set(+b.dataset.t)});
$("lamp").onclick=()=>{nite=!nite;set(cur)};
let dnx=50;const dn=v=>{dnx=v;$("dn").style.setProperty("--x",v+"%");const a=$("dimg").getBoundingClientRect(),w=$("dn").getBoundingClientRect(),x=w.left+w.width*v/100;$("dimg").style.clipPath=`inset(0 ${Math.max(0,Math.min(100,(a.right-x)/a.width*100))}% 0 0)`};
$("rg").oninput=e=>dn(+e.target.value);addEventListener("resize",()=>dn(dnx));
// iPhone の入力欄は、つまみそのものに触れないと動かない。指とマウスの動きはこちらで受けて、入力欄はキーボードと読み上げのために残す
{const s=$("dn"),rg=$("rg");let hold=null;
const slide=e=>{const w=s.getBoundingClientRect(),v=Math.max(0,Math.min(100,(e.clientX-w.left)/w.width*100));rg.value=v;dn(v)};
// 見えている丸（style.css の .line::after、高さ56%）の上か。指は少し外れても受ける
const knob=e=>{const w=s.getBoundingClientRect();return Math.hypot(e.clientX-w.left-w.width*rg.value/100,e.clientY-w.top-w.height*.56)<44};
s.onpointerdown=e=>{if(!e.isPrimary||e.button)return;const mouse=e.pointerType==="mouse";hold={x:e.clientX,y:e.clientY,on:mouse||knob(e)};s.setPointerCapture(e.pointerId);if(mouse){e.preventDefault();rg.focus({preventScroll:true});slide(e)}};
// 丸の外をなぞった指は、横に動いたと分かった時点で線を動かす。縦のままならページのスクロールが始まり、pointercancel で離れる
s.onpointermove=e=>{if(!hold||!e.isPrimary)return;if(!hold.on){const x=Math.abs(e.clientX-hold.x),y=Math.abs(e.clientY-hold.y);if(Math.max(x,y)<4||y>x*1.5)return;hold.on=true}slide(e)};
s.onpointerup=e=>{if(!hold||!e.isPrimary)return;if(hold.on||Math.hypot(e.clientX-hold.x,e.clientY-hold.y)<10)slide(e);hold=null};
s.onpointercancel=e=>{if(e.isPrimary)hold=null};
// 線を動かしている間は、指が上下にずれてもスクロールに切り替えさせない（切り替わると、そこで線が止まる）
for(const t of["touchstart","touchmove"])s.addEventListener(t,e=>{if(hold&&hold.on&&e.touches.length===1&&e.cancelable)e.preventDefault()},{passive:false})}
set(1,true);dn(50);
$("lang").onchange=e=>{location.href=e.target.value};
/* 1日いくら？ 硬貨は1枚に満たない分を、切り分けたケーキの形で見せる */
if(L.day){const D=L.day,R=66,sector=f=>{const a=-Math.PI/2,b=a+f*2*Math.PI;return`M0 0L0 ${-R}A${R} ${R} 0 ${f>.5?1:0} 1 ${(R*Math.cos(b)).toFixed(1)} ${(R*Math.sin(b)).toFixed(1)}Z`};
 const face=`<circle r="${R}" fill="${D.rim}"/><circle r="${R-5}" fill="${D.face}"/><path d="M-46-34A57 57 0 0 1 12-56" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".75"/><circle r="${R-17}" fill="none" stroke="${D.rim}" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/><text y="${D.num.length>1?20:24}" font-size="${D.num.length>1?58:70}" fill="${D.ink}">${D.num}</text>`;
 const pay=(i,drop)=>{$("coins").classList.toggle("drop",!!drop);const v=D.coins[i],n=Math.floor(v),f=v-n,c=[];for(let k=0;k<n;k++)c.push(`<g>${face}</g>`);c.push(`<clipPath id="cut"><path d="${sector(f)}"/></clipPath><path d="${sector(f)}" fill="#0004" transform="translate(3 7)"/><g clip-path="url(#cut)">${face}</g><path d="${sector(f)}" fill="none" stroke="${D.rim}" stroke-width="4" stroke-linejoin="round"/>`);
  const at={1:[[260,196]],2:[[190,178],[334,204]],3:[[150,184],[276,212],[386,216]]}[c.length];
  $("coins").innerHTML=c.map((g,k)=>`<g transform="translate(${at[k][0]} ${at[k][1]}) rotate(${k<n?[-12,9][k]:0})"><g class="coin" style="--i:${k}">${k<n?`<circle r="${R}" fill="#0004" cx="3" cy="8"/>`:""}${g}</g></g>`).join("");
  $("per").textContent=D.per[i];$("say").textContent=D.say[i];document.querySelectorAll("[data-y]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.y===i))};
 document.querySelectorAll("[data-y]").forEach(b=>b.onclick=()=>pay(+b.dataset.y,true));pay(0)}
}
