
"use strict";
const VERSION = "1.0.0";
const KEY = "leflow-data-v2";
/* Flag de entrada separada do estado/backup: quem já entrou
   (por enquanto, só como visitante) não vê a tela de login. */
const LOGIN_KEY = "leflow-entrou-v1";

const ICONS = {
  'home':'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  'list':'<path d="M3 5h.01"/><path d="M3 12h.01"/><path d="M3 19h.01"/><path d="M8 5h13"/><path d="M8 12h13"/><path d="M8 19h13"/>',
  'sliders-horizontal':'<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>',
  'chart-column':'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  'trending-up':'<path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/>',
  'activity':'<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
  'eye':'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  'eye-off':'<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
  'sun':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  'moon':'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',
  'search':'<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
  'check':'<path d="M20 6 9 17l-5-5"/>',
  'x':'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  'chevron-left':'<path d="m15 18-6-6 6-6"/>',
  'chevron-right':'<path d="m9 18 6-6-6-6"/>',
  'trash-2':'<path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  'grip-vertical':'<circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/>',
  'utensils':'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7"/>',
  'car':'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  'heart-pulse':'<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/><path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
  'cup-soda':'<path d="m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8"/><path d="M5 8h14"/><path d="M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0"/><path d="m12 8 1-6h2"/>',
  'zap':'<path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"/>',
  'shopping-bag':'<path d="M16 10a4 4 0 0 1-8 0"/><path d="M3.103 6.034h17.794"/><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"/>',
  'piggy-bank':'<path d="M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z"/><path d="M16 10h.01"/><path d="M2 8v1a2 2 0 0 0 2 2h1"/>',
  'book-open':'<path d="M12 5v16"/><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"/>',
  'dumbbell':'<path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"/><path d="m2.5 21.5 1.4-1.4"/><path d="m20.1 3.9 1.4-1.4"/><path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"/><path d="m9.6 14.4 4.8-4.8"/>',
  'music':'<path d="M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19"/><circle cx="18" cy="16" r="3"/><circle cx="6" cy="19" r="3"/>',
  'shirt':'<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23"/>',
  'clock':'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  'arrow-up-down':'<path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/>',
  'tag':'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
  'triangle-alert':'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  'arrow-left-right':'<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',
  'bell':'<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
  'settings':'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  'wallet':'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  'list-filter':'<path d="M2 5h20"/><path d="M6 12h12"/><path d="M9 19h6"/>',
  'arrow-right':'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  'arrow-up':'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
  'arrow-down':'<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
  'arrow-down-left':'<path d="m17 7-10 10"/><path d="M17 17H7V7"/>',
  'arrow-up-right':'<path d="M7 7h10v10"/><path d="m7 17 10-10"/>',
  'circle-dashed':'<path d="M10.1 2.182a10 10 0 0 1 3.8 0"/><path d="M13.9 21.818a10 10 0 0 1-3.8 0"/><path d="M17.609 3.721a10 10 0 0 1 2.69 2.7"/><path d="M2.182 13.9a10 10 0 0 1 0-3.8"/><path d="M20.279 17.609a10 10 0 0 1-2.7 2.69"/><path d="M21.818 10.1a10 10 0 0 1 0 3.8"/><path d="M3.721 6.391a10 10 0 0 1 2.7-2.69"/><path d="M6.391 20.279a10 10 0 0 1-2.69-2.7"/>',
  'chart-pie':'<path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"/><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/>',
  'landmark':'<path d="M10 18v-7"/><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/>',
  'calendar':'<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/>',
  'plus':'<path d="M5 12h14"/><path d="M12 5v14"/>',
  'pencil':'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
  'crop':'<path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/>',
  'camera':'<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/>',
  'image':'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  'file-text':'<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  'info':'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  'database':'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
  'log-out':'<path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>',
  'banknote':'<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
  'align-left':'<path d="M21 5H3"/><path d="M15 12H3"/><path d="M17 19H3"/>',
  'calculator':'<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>',
  'repeat':'<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  'circle-check':'<circle cx="12" cy="12" r="10"/><path d="m16 9-5.5 5.5L8 12"/>',
  'chevron-down':'<path d="m6 9 6 6 6-6"/>',
  'chevron-up':'<path d="m18 15-6-6-6 6"/>',
  'minus':'<path d="M5 12h14"/>',
  'delete':'<path d="M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z"/><path d="m12 9 6 6"/><path d="m18 9-6 6"/>',
  'lock':'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  'rotate-cw':'<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>',
  'mail':'<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/>',
  'user':'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'
};

const CAT_ICONS=["home","utensils","car","heart-pulse","cup-soda","zap","shopping-bag","piggy-bank","book-open","dumbbell","music","shirt"];
const CAT_ICON_BY_ID={moradia:"home",alimentacao:"utensils",transporte:"car",saude:"heart-pulse",
  fastfood:"zap",lazer:"music","lazer-cat":"music",compras:"shopping-bag",reserva:"piggy-bank","reserva-cat":"piggy-bank",estudos:"book-open"};
function guessCatIcon(c){
  if(c.icon&&ICONS[c.icon]) return c.icon;
  if(CAT_ICON_BY_ID[c.id]) return CAT_ICON_BY_ID[c.id];
  const n=c.name.toLowerCase();
  if(/distribuidora|bebida|refri|energ/.test(n)) return "cup-soda";
  if(/academia|treino|gym/.test(n)) return "dumbbell";
  if(/pizza|lanche|comida|restaurante/.test(n)) return "utensils";
  if(/roupa|vest/.test(n)) return "shirt";
  if(/livro|curso|aula|estudo/.test(n)) return "book-open";
  return "tag";
}
const icon = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]||""}</svg>`;
/* Ação de seção (v0.41.1, ordem dele): setinha é o ícone Lucide
   arrow-right oficial, antes do rótulo — nunca o caractere →. */
const verMaisHTML = () => `${icon("arrow-right")}<span>Ver mais</span>`;
const $ = s => document.querySelector(s);
/* Movimento reduzido do sistema: saída de login/gate/onboarding/
   tutorial sem espera e rolagem do tutorial sem deslize. */
const semMotion = () => !!(window.matchMedia
  && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
const normText = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const nomeChave=s=>normText(String(s||"").trim());
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid = () => Math.random().toString(36).slice(2,9) + Date.now().toString(36);
const todayISO = () => { const d=new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
const thisMonth = () => todayISO().slice(0,7);
const inMonth = (date,m) => String(date).startsWith(m);
function monthLabel(m){ const [y,mo]=m.split("-").map(Number);
  return new Date(y,mo-1,1).toLocaleDateString("pt-BR",{month:"long",year:"numeric"}); }
function shiftMonth(m,delta){ const [y,mo]=m.split("-").map(Number); const d=new Date(y,mo-1+delta,1);
  return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0"); }
function addMonthsISO(date,delta){ const [y,mo,da]=date.split("-").map(Number);
  const last=new Date(y,mo-1+delta+1,0).getDate(); const d=new Date(y,mo-1+delta,Math.min(da,last));
  return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }
const fmtDate = iso => { const [y,m,d]=iso.split("-"); return `${d}/${m}`; };
/* Cabeçalho de dia do desenho dele (item 4): barra/pílula curta
   "10 · Domingo" — o mês já está no cabeçalho da tela, repetir
   "10 de dezembro" em todo dia era texto fuleiro. */
const fmtDayPill = iso => {
  const wd=new Date(iso+"T12:00:00")
    .toLocaleDateString("pt-BR",{weekday:"long"});
  return `${Number(iso.slice(8,10))} · ${wd.charAt(0).toUpperCase()+wd.slice(1)}`;
};

function seed(){
  const m=thisMonth(), d=day=>`${m}-${String(day).padStart(2,"0")}`;
  return {
    theme:"dark", hide:false, userName:"", username:"", photo:null,
    ultimasDespesasQtd:5,
    lastBackup:null, inboxBackupAnchor:null, notifications:[], legalAcceptance:null,
    initialBalance:0,
    defaultAccountId:"conta",
    onboarding:{seen:false}, tutorial:{seen:false}, notif:{due:true,budget:true,add:false,dueTime:"09:00",dueBefore:"dia",overdue:true,budgetPct:80,dailyTime:"20:00",receivable:true,receivableTime:"09:00",receivableBefore:"dia",projected:true,projectedTime:"09:00",backup:true,backupTime:"20:00",quiet:true},
    accounts:[{id:"conta",name:"Conta corrente"},{id:"reserva",name:"Reserva"},{id:"dinheiro",name:"Dinheiro"}],
    divisions:[
      {id:"essenciais",name:"Essenciais",percent:50,color:"#565de0"},
      {id:"lazer",name:"Lazer",percent:30,color:"#00916e"},
      {id:"futuro",name:"Futuro",percent:20}],
    categories:[
      {id:"moradia",name:"Moradia",divisionId:"essenciais",icon:"home",color:"#0b8fa3"},
      {id:"alimentacao",name:"Alimentação",divisionId:"essenciais",icon:"utensils",color:"#c96400"},
      {id:"transporte",name:"Transporte",divisionId:"essenciais",icon:"car",color:"#565de0"},
      {id:"saude",name:"Saúde",divisionId:"essenciais",icon:"heart-pulse",color:"#e23b4a"},
      {id:"fastfood",name:"Fast food",divisionId:"lazer",icon:"zap",color:"#d6336c"},
      {id:"lazer-cat",name:"Lazer",divisionId:"lazer",icon:"music",color:"#8b5cf6"},
      {id:"compras",name:"Compras",divisionId:"lazer",icon:"shopping-bag",color:"#00916e"},
      {id:"reserva-cat",name:"Reserva",divisionId:"futuro",icon:"piggy-bank",color:"#5c940d"},
      {id:"estudos",name:"Estudos",divisionId:"futuro",icon:"book-open",color:"#2563eb"}],
    movements:[],
    budgetTransfers:[]
  };
}
let state;
try{ state = JSON.parse(localStorage.getItem(KEY)) || seed(); }catch(e){ state = seed(); }
/* Compatibilidade: backup/dado antigo pode trazer campos mortos
   (notes, seedData) — somem na leitura, o resto fica intacto. */
/* v0.22.0: ícones com nomes oficiais Lucide; dado antigo com nome
   curto migra na leitura. Campos novos do Perfil são aditivos:
   backup antigo sem foto/username/último backup abre igual. */
const ICON_ALIAS={sliders:"sliders-horizontal",chart:"chart-column",eyeoff:"eye-off",
  chevl:"chevron-left",chevr:"chevron-right",trash:"trash-2",grip:"grip-vertical",
  heart:"heart-pulse",cup:"cup-soda",bag:"shopping-bag",pig:"piggy-bank",
  book:"book-open",sort:"arrow-up-down",alert:"triangle-alert",swap:"arrow-left-right",
  filter:"list-filter",arrowin:"arrow-up",arrowout:"arrow-down",dashed:"circle-dashed",
  pie:"chart-pie",bank:"landmark",cal:"calendar"};
function normalizeState(){
  /* estado local/backup malformado não bricka o boot: forma errada
     volta ao seed campo a campo, dado válido fica intacto */
  if(!state||typeof state!=="object"||Array.isArray(state)) state=seed();
  const obj=v=>v&&typeof v==="object"&&!Array.isArray(v);
  const lista=v=>Array.isArray(v)?v.filter(obj):[];
  /* tipos de campo coagidos: name numérico/objeto de backup
     editado à mão não pode quebrar render nem brickar o boot */
  const txt=v=>typeof v==="string"?v:(v==null?"":String(v));
  state.movements=lista(state.movements).map(m=>({...m,
    id:txt(m.id)||("m"+Math.random().toString(36).slice(2,9)),
    type:["despesa","receita","transferencia"].includes(m.type)?m.type:"despesa",
    desc:txt(m.desc), amount:isFinite(Number(m.amount))?Number(m.amount):0,
    date:(()=>{ const d=txt(m.date);
      if(!/^\d{4}-\d{2}-\d{2}$/.test(d)) return todayISO();
      const [a,me,di]=d.split("-").map(Number);
      const dt=new Date(a,me-1,di);
      return dt.getFullYear()===a&&dt.getMonth()===me-1
        &&dt.getDate()===di?d:todayISO(); })(),
    status:m.status==="pendente"?"pendente":"efetivada",
    accountId:txt(m.accountId), categoryId:txt(m.categoryId),
    divisionId:txt(m.divisionId),
    recurrence:m.recurrence==="mensal"?"mensal":"",
    recurrenceOf:txt(m.recurrenceOf)||undefined,
    toAccountId:txt(m.toAccountId)||undefined,
    sourceType:txt(m.sourceType)||undefined}));
  /* Conta duplicada por id (backup/import malformado): fica a
     primeira — sem dedupe, o saldo dela contava duas vezes na
     lista de contas e a soma passava do saldo total. Lançamento
     com esse id já aponta pra conta certa, nada remapeia. Nome
     repetido com id diferente é conta distinta (saldo próprio,
     soma fecha) e fica. */
  const contasVistas=new Set();
  state.accounts=lista(state.accounts)
    .map(a=>({...a,id:txt(a.id),name:txt(a.name)}))
    .filter(a=>a.id&&a.name&&!contasVistas.has(a.id)
      &&contasVistas.add(a.id));
  if(!state.accounts.length) state.accounts=seed().accounts;
  /* import antigo/sem id de conta: lançamento órfão cai na conta
     padrão (ou primeira) — soma das contas fecha com o saldo. */
  if(!state.accounts.some(a=>a.id===state.defaultAccountId))
    state.defaultAccountId=state.accounts[0].id;
  state.movements.forEach(m=>{
    if(!state.accounts.some(a=>a.id===m.accountId))
      m.accountId=state.defaultAccountId;
    if(m.type==="transferencia"
       &&!state.accounts.some(a=>a.id===m.toAccountId))
      m.toAccountId=state.defaultAccountId;
  });
  state.categories=lista(state.categories)
    .map(c=>({...c,id:txt(c.id),name:txt(c.name),
      divisionId:txt(c.divisionId),icon:txt(c.icon)||undefined,
      /* cor só hex, igual à divisão; sem cor, deriva estável do id */
      color:/^#[0-9a-f]{6}$/i.test(txt(c.color))?c.color:undefined}))
    .filter(c=>c.id&&c.name);
  state.divisions=lista(state.divisions)
    .map(d=>({...d,id:txt(d.id),name:txt(d.name),
      percent:Number(d.percent),
      /* cor só hex: backup editado não injeta atributo/style */
      color:/^#[0-9a-f]{6}$/i.test(txt(d.color))?d.color:undefined}))
    .filter(d=>d.id&&d.name&&isFinite(d.percent));
  if(!state.divisions.length) state.divisions=seed().divisions;
  if(typeof state.userName!=="string") state.userName=txt(state.userName);
  if(!isFinite(Number(state.initialBalance))) state.initialBalance=0;
  else state.initialBalance=Number(state.initialBalance);
  state.hide=!!state.hide;
  if(!["light","dark"].includes(state.theme)) state.theme="dark";
  state.budgetTransfers=lista(state.budgetTransfers);
  if(!obj(state.onboarding)) state.onboarding=null;
  /* tutorial: quem já usa (tem lançamento) não é surpreendido;
     só primeiro contato vê, uma vez. */
  if(!obj(state.tutorial)) state.tutorial={seen:state.movements.length>0};
  if(!obj(state.notif)) state.notif={};
  /* v0.45.0 (anotação dele): só Percentuais — método e valores
     fixos antigos somem na leitura/backup; divisões, categorias,
     percentuais do plano percentual e lançamentos ficam intactos.
     Quem estava no método antigo volta aos percentuais guardados. */
  delete state.method;
  (state.divisions||[]).forEach(d=>{ delete d.fixed; delete d.isReserve; });
  normalizeDivisionPercents();
  /* v0.34.0: preferência do config de Últimas despesas (aditiva;
     backup antigo sem o campo abre em 5). */
  if(![5,10,15,20].includes(state.ultimasDespesasQtd)) state.ultimasDespesasQtd=5;
  if(typeof state.username!=="string") state.username="";
  /* foto só data:image embutida: string crua não vira atributo */
  if(typeof state.photo!=="string"
     ||!/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(state.photo))
    state.photo=null;
  if(typeof state.lastBackup!=="string"||!state.lastBackup) state.lastBackup=null;
  /* v0.47.1 aceite legal versionado: só vale objeto íntegro
     {version, acceptedAt}; qualquer outra forma = não aceitou. */
  const la=state.legalAcceptance;
  state.legalAcceptance=(la&&typeof la.version==="string"&&la.version
    &&typeof la.acceptedAt==="string"&&!isNaN(new Date(la.acceptedAt)))
    ? {version:la.version,acceptedAt:la.acceptedAt} : null;
  /* v0.46.0 pacote de notificações: tipos novos (receita prevista,
     saldo projetado, backup, silêncio) nascem ligados; escolhas atuais
     ficam intactas, inclusive o diário desligado. Horário/antecedência
     da receita e do saldo herdam os do vencimento na primeira leitura. */
  state.notif=Object.assign({due:true,budget:true,add:false,dueTime:"09:00",
    dueBefore:"dia",overdue:true,budgetPct:80,dailyTime:"20:00",
    receivable:true,receivableTime:null,receivableBefore:null,
    projected:true,projectedTime:null,backup:true,backupTime:"20:00",
    quiet:true},state.notif||{});
  const n=state.notif, horaOk=v=>/^\d{1,2}:\d{2}$/.test(String(v||""));
  if(!horaOk(n.dueTime)) n.dueTime="09:00";
  if(!horaOk(n.dailyTime)) n.dailyTime="20:00";
  if(!horaOk(n.receivableTime)) n.receivableTime=n.dueTime;
  if(!horaOk(n.projectedTime)) n.projectedTime=n.dueTime;
  if(!horaOk(n.backupTime)) n.backupTime="20:00";
  if(!["dia","antes","ambos"].includes(n.dueBefore)) n.dueBefore="dia";
  if(!["dia","antes","ambos"].includes(n.receivableBefore))
    n.receivableBefore=n.dueBefore;
  n.budgetPct=Math.min(100,Math.max(50,Number(n.budgetPct)||80));
  /* v0.46.1 sino = caixa de exibição: histórico local do Cash,
     cap 50, dedupe por chave; backup antigo sem o campo abre vazio
     e os alertas atuais nascem no primeiro save/abertura. */
  if(!/^\d{4}-\d{2}-\d{2}$/.test(String(state.inboxBackupAnchor||"")))
    state.inboxBackupAnchor=null;
  state.notifications=window.LeFlowReminders
    ? window.LeFlowReminders.normalizeInbox(state.notifications)
    : (Array.isArray(state.notifications)?state.notifications.slice(0,50):[]);
  (state.categories||[]).forEach(c=>{ if(c.icon&&ICON_ALIAS[c.icon]) c.icon=ICON_ALIAS[c.icon]; });
}
normalizeState();
delete state.seedData;
(state.movements||[]).forEach(m=>delete m.notes);
if(!state.defaultAccountId||!(state.accounts||[]).some(a=>a.id===state.defaultAccountId))
  state.defaultAccountId=(state.accounts[0]||{}).id||"conta";
if(!state.onboarding)
  /* Quem já tem lançamentos é usuário antigo: não vê o fluxo. */
  state.onboarding={seen:state.movements.length>0};
/* Checklist Primeiros passos saiu (X dele no desenho): campos velhos
   das tarefas somem na leitura, dado/backup antigo segue válido. */
if(state.onboarding){ delete state.onboarding.divisions;
  delete state.onboarding.reminders; delete state.onboarding.backup;
  delete state.onboarding.legacy; }
const ui = { screen:"inicio", month:thisMonth(), query:"", extratoEscopo:null, calDay:null, formType:"despesa", editingId:null, catEditId:null, accReturnForm:false, accReturnField:"fAccount", sortExtrato:"data-desc", sortCompromissos:"data-asc", sortWhich:null, filters:{}, formDraft:null, catReturnForm:false, promptParsed:null, formDate:null, relTab:"saldo", relAnim:null, evoSaldoDia:null, evoRitmoDia:null, catSelDesp:null, catSelRec:null, planIdx:0, planDotsStart:0, planEditId:null, planAnnounce:"", planFocus:null, planSheetId:null, planNovaPendente:null,
  orcIdx:0, orcAnnounce:"", orcFocus:null, divisionId:null, campoFocusReturn:null, tickerVals:{},
  evoFaixa:null, evoDia:null };
let inboxSyncing=false;
function syncInbox(){
  if(inboxSyncing||!window.LeFlowReminders) return false;
  inboxSyncing=true;
  try{
    /* sem backup nenhum, a contagem dos 30 dias começa na primeira
       abertura conhecida — igual à âncora do push, sem badge no dia 1 */
    if(state.notif&&state.notif.backup!==false&&!state.lastBackup
       &&!state.inboxBackupAnchor)
      state.inboxBackupAnchor=todayISO();
    const antes=JSON.stringify(state.notifications||[]);
    state.notifications=window.LeFlowReminders.mergeInbox(
      state.notifications,
      window.LeFlowReminders.buildInboxAlerts(state,new Date()),
      new Date());
    return JSON.stringify(state.notifications)!==antes;
  }finally{ inboxSyncing=false; }
}
function save(opts){ syncInbox();
  try{ localStorage.setItem(KEY, JSON.stringify(state)); }
  catch(e){ /* storage cheio/bloqueado: não trava boot nem entrada;
       quem mostra o erro na própria tela pede semToast */
    if(!(opts&&opts.semToast)&&typeof toastWarn==="function")
      toastWarn("Não consegui salvar neste aparelho. Exporte um backup.");
    return false; }
  if(window.LeFlowPush) window.LeFlowPush.scheduleSync();
  return true; }
function money(cents, signed=false){
  if(state.hide) return "R$ ••••";
  const v = Math.abs(cents)/100;
  const s = v.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2});
  const sign = cents<0 ? "−" : (signed&&cents>0 ? "+" : ""); /* zero não tem sinal */
  return `${sign}R$ ${s}`;
}
/* Corpo do Extrato (protótipo aprovado v0.43.0): valor/saldo sem
   "R$" repetido em toda linha — exato com R$ segue no aria/title.
   Oculto mascara igual, mantendo o sinal. */
function moneySemRS(cents, signed=false){
  if(state.hide) return `${cents<0?"−":(signed&&cents>0?"+":"")}••••`;
  return money(cents,signed).replace("R$ ","");
}
function parseMoney(str){
  const clean = String(str).replace(/[^\d,.-]/g,"").replace(/\.(?=\d{3}(\D|$))/g,"").replace(",",".");
  const v = parseFloat(clean); return isNaN(v) ? 0 : Math.round(v*100);
}
const catName = id => (state.categories.find(c=>c.id===id)||{}).name || "Sem categoria";
const divName = id => (state.divisions.find(d=>d.id===id)||{}).name || "Sem divisão";
const initials = name => String(name||"").trim().split(/\s+/).filter(Boolean)
  .slice(0,2).map(p=>p[0].toUpperCase()).join("")||"H";
const isOverdue = m => m.status==="pendente"&&!m.noDue&&m.date<todayISO();
const accName = id => (state.accounts.find(a=>a.id===id)||{}).name || "Conta";
const monthMovs = () => state.movements.filter(m=>inMonth(m.date,ui.month));
const sum = (arr,f) => arr.reduce((a,m)=>a+f(m),0);

function totals(){
  const mm = monthMovs();
  const receitasPrev = sum(mm.filter(m=>m.type==="receita"),m=>m.amount);
  const receitasRec  = sum(mm.filter(m=>m.type==="receita"&&m.status==="efetivada"),m=>m.amount);
  const receitasPend = sum(mm.filter(m=>m.type==="receita"&&m.status==="pendente"),m=>m.amount);
  const despesasPrev = sum(mm.filter(m=>m.type==="despesa"),m=>m.amount);
  const despesasPagas= sum(mm.filter(m=>m.type==="despesa"&&m.status==="efetivada"),m=>m.amount);
  const despesasPend = sum(mm.filter(m=>m.type==="despesa"&&m.status==="pendente"),m=>m.amount);
  /* Divisão exata entre meses (relatório mês a mês, pedido dele):
     saldo do mês navegado M = sobra efetivada de todos os meses
     anteriores a M (saldo inicial do mês) + efetivado dentro de M,
     ou seja, efetivadas com data até o fim de M. Receita de janeiro
     não conta em dezembro/outubro; terminou dezembro com 100,
     janeiro começa com 100 e, recebendo 700, janeiro fecha 800 e
     dezembro segue 100. Efetivada com data futura DENTRO de M conta
     (janeiro 700: saldo 700, previsto 600). Previsto de M = saldo
     de M + pendentes até M (v0.48.0: atrasada anterior entra).
     Saldo por conta segue global (hoje),
     sem recorte de mês — pode divergir do cartão fora do mês atual. */
  const ateMes = m=>m.status==="efetivada"&&String(m.date).slice(0,7)<=ui.month;
  const saldoAtual = state.initialBalance
    + sum(state.movements.filter(m=>m.type==="receita"&&ateMes(m)),m=>m.amount)
    - sum(state.movements.filter(m=>m.type==="despesa"&&ateMes(m)),m=>m.amount);
  /* v0.48.0 (decisão dele): atrasada de mês anterior entra em tudo
     até efetivar/excluir — Previsto do cartão e saldo projetado
     somam os pendentes de receita/despesa com mês até o navegado
     (atrasadas anteriores + pendentes do mês, uma vez só). Mês
     passado não recebe pendente de mês seguinte (não vaza pra
     trás) e mês futuro carrega os pendentes até ele. As colunas
     Entrou/Saiu seguem contando só o mês navegado. */
  const pendAteMes = state.movements.filter(m=>m.status==="pendente"
    &&(m.type==="receita"||m.type==="despesa")
    &&String(m.date).slice(0,7)<=ui.month);
  const receitasPendAte = sum(pendAteMes.filter(m=>m.type==="receita"),m=>m.amount);
  const despesasPendAte = sum(pendAteMes.filter(m=>m.type==="despesa"),m=>m.amount);
  /* líquido das atrasadas de meses anteriores ao navegado: é a
     parcela do Previsto que as colunas do mês não explicam — o
     cartão nomeia ("atrasadas −650,00") pra conta fechar na tela */
  const atrasadasAnt = pendAteMes.filter(m=>String(m.date).slice(0,7)<ui.month);
  const atrasadasAnteriores = sum(atrasadasAnt,
    m=>m.type==="receita"?m.amount:-m.amount);
  return {receitasPrev,receitasRec,receitasPend,despesasPrev,despesasPagas,despesasPend,
          saldoAtual, pendentesQtd: pendAteMes.length,
          atrasadasAnteriores, atrasadasAnterioresQtd: atrasadasAnt.length,
          projetado: saldoAtual + receitasPendAte - despesasPendAte};
}
/* Limites percentuais pelo maior resto: a soma dos limites fecha
   exatamente nas receitas previstas (arredondar um a um somava
   R$ 1,04 sobre base de R$ 1,03). Só Percentuais (v0.45.0). */
function divisionLimits(base){
  const out={};
  const partes=state.divisions.map(d=>{
    const exato=base*(Number(d.percent)||0)/100;
    return {id:d.id,piso:Math.floor(exato),resto:exato-Math.floor(exato)};
  });
  let falta=Math.round(base)-partes.reduce((a,x)=>a+x.piso,0);
  partes.slice().sort((a,b)=>b.resto-a.resto).forEach(x=>{
    if(falta>0){ x.piso++; falta--; }
  });
  partes.forEach(x=>out[x.id]=x.piso);
  return out;
}
/* Paleta única de itens (v0.48.0, decisão dele): divisão, categoria
   e tipo de renda tiram a cor da MESMA fonte, uma cor por item em
   todo o app (Planejamento, Orçamentos, Relatório, filtros, Extrato
   e Selects) — antes eram três paletas e a categoria mudava de cor
   conforme a posição no ranking. Cor estável pela identidade:
   gravada no item novo, conhecida nos do seed, derivada do id no
   backup antigo sem cor. Restante, Sem categoria e Outras: neutra.
   Cor é decorativa: ponto/rosca passam de 3:1 sobre o fundo
   (pior 3,64:1 claro, 4,04:1 escuro) e o ícone sobre o próprio
   tingimento (cor 85% + texto) fica em 3,74:1 no pior tom do
   claro e 4,68:1 no escuro — por isso o nome sempre acompanha
   e a cor nunca é o único canal. */
const ITEM_COLORS=["#565de0","#00916e","#c96400","#e23b4a","#8b5cf6",
  "#0b8fa3","#d6336c","#5c940d","#b7791f","#2563eb"];
const COR_NEUTRA="#7d8590";
const COR_CONHECIDA={essenciais:"#565de0",lazer:"#00916e",
  moradia:"#0b8fa3",alimentacao:"#c96400",transporte:"#565de0",
  saude:"#e23b4a",fastfood:"#d6336c","lazer-cat":"#8b5cf6",
  compras:"#00916e","reserva-cat":"#5c940d",estudos:"#2563eb"};
const COR_TIPO_RENDA={fixa:"#00916e",variavel:"#565de0",extra:"#c96400"};
function corDerivada(id){
  let h=0; const s=String(id||"");
  for(let k=0;k<s.length;k++) h=(h*31+s.charCodeAt(k))>>>0;
  return ITEM_COLORS[h%ITEM_COLORS.length];
}
function divColor(d){
  if(!d) return COR_NEUTRA;
  const i=state.divisions.findIndex(x=>x.id===d.id);
  if(i===state.divisions.length-1&&state.divisions.length>1) return COR_NEUTRA;
  if(d.color) return d.color;
  return COR_CONHECIDA[d.id]||corDerivada(d.id);
}
function catColor(c){
  if(!c) return COR_NEUTRA;
  if(c.color) return c.color;
  return COR_CONHECIDA[c.id]||corDerivada(c.id);
}
const tipoRendaCor=t=>COR_TIPO_RENDA[t]||COR_TIPO_RENDA.variavel;
/* item novo grava a primeira cor livre da paleta (sem repetir a
   dos irmãos enquanto houver cor sobrando) */
function corLivre(usadas){
  return ITEM_COLORS.find(c=>!usadas.has(c))
    ||ITEM_COLORS[usadas.size%ITEM_COLORS.length];
}
function transferNet(id){
  return sum(state.budgetTransfers.filter(t=>t.month===ui.month&&t.toId===id),t=>t.amount)
    - sum(state.budgetTransfers.filter(t=>t.month===ui.month&&t.fromId===id),t=>t.amount);
}
function divisionCalc(div, base){
  const mm = monthMovs();
  /* D-02 (palavra dele, 2026-12-23): sem piso — 0% ou mês sem
     receita é R$ 0 de limite. */
  const limites=divisionLimits(base);
  let limit = div.id in limites ? limites[div.id]
    : Math.round(base*(Number(div.percent)||0)/100);
  const bt = state.budgetTransfers.filter(t=>t.month===ui.month);
  limit += sum(bt.filter(t=>t.toId===div.id),t=>t.amount) - sum(bt.filter(t=>t.fromId===div.id),t=>t.amount);
  const gasto = sum(mm.filter(m=>m.type==="despesa"&&m.status==="efetivada"&&m.divisionId===div.id),m=>m.amount);
  /* comprometido carrega a atrasada de mês anterior (mesma verdade
     do Previsto/consulta): pendente da divisão com mês até o
     navegado; gasto segue só do mês. Mês passado não recebe
     pendente de mês seguinte. */
  const comprometido = sum(state.movements.filter(m=>m.type==="despesa"
    &&m.status==="pendente"&&m.divisionId===div.id
    &&String(m.date).slice(0,7)<=ui.month),m=>m.amount);
  return {limit,gasto,comprometido,disponivel:limit-gasto-comprometido};
}
const contaInicialId=()=>
  (state.accounts.find(a=>a.id===state.defaultAccountId)
   ||state.accounts[0]||{}).id;
const contaEfetiva=id=>state.accounts.some(a=>a.id===id)
  ? id : contaInicialId();
function accountBalance(id){
  let bal = id===contaInicialId() ? state.initialBalance : 0;
  for(const m of state.movements){
    if(m.status!=="efetivada") continue;
    if(m.type==="receita"&&contaEfetiva(m.accountId)===id) bal+=m.amount;
    if(m.type==="despesa"&&contaEfetiva(m.accountId)===id) bal-=m.amount;
    if(m.type==="transferencia"&&contaEfetiva(m.accountId)===id) bal-=m.amount;
    if(m.type==="transferencia"&&contaEfetiva(m.toAccountId)===id) bal+=m.amount;
  }
  return bal;
}
const divMeta = d => `${d.percent}%`;
/* Excluir conta financeira (v0.48.0, decisão dele): os lançamentos
   movem pra conta destino — nenhum some, inclusive transferências
   de/para (entre a excluída e o destino, viram registro na conta
   destino, saldo neutro). Se era a padrão, o destino vira a padrão
   no mesmo passo e o saldo inicial segue com ele (accountBalance
   atribui o inicial à padrão). Última conta não exclui. Desfazer
   restaura conta, padrão e vínculos pelo snapshot. */
function movimentosDaConta(id){
  return state.movements.filter(m=>m.accountId===id||m.toAccountId===id);
}
function excluirConta(id,destinoId){
  if(state.accounts.length<=1) return null;
  if(!state.accounts.some(a=>a.id===id)) return null;
  const destino=state.accounts.find(a=>a.id===destinoId&&a.id!==id)
    ||state.accounts.find(a=>a.id!==id);
  if(!destino) return null;
  const snap=JSON.stringify({accounts:state.accounts,
    defaultAccountId:state.defaultAccountId,
    vinculos:state.movements.map(m=>[m.id,m.accountId,m.toAccountId||""])});
  state.movements.forEach(m=>{
    if(m.accountId===id) m.accountId=destino.id;
    if(m.toAccountId===id) m.toAccountId=destino.id;
  });
  state.accounts=state.accounts.filter(a=>a.id!==id);
  if(state.defaultAccountId===id) state.defaultAccountId=destino.id;
  if(ui.filters.conta&&ui.filters.conta.values.includes(id)){
    ui.filters.conta.values=ui.filters.conta.values.filter(v=>v!==id);
    if(!ui.filters.conta.values.length) delete ui.filters.conta;
  }
  if(ui.formDraft){
    if(ui.formDraft.accountId===id) ui.formDraft.accountId=destino.id;
    if(ui.formDraft.toAccountId===id) ui.formDraft.toAccountId=destino.id;
  }
  return {snap,destino};
}
function restaurarConta(snap){
  const s=JSON.parse(snap);
  state.accounts=s.accounts;
  state.defaultAccountId=s.defaultAccountId;
  const map=new Map(s.vinculos.map(v=>[v[0],v]));
  state.movements.forEach(m=>{ const v=map.get(m.id);
    if(v){ m.accountId=v[1]; m.toAccountId=v[2]; } });
}
/* Pilha de voltar (correção da revisão da v0.34.0): TODA camada
   aberta entra na pilha na ordem visual — modal/calculadora/picker/
   select/popover/menu sobre a folha, folha sobre a full page, full
   page sobre a aba — e cada camada nova empurra uma entrada no
   history. Voltar do Android (popstate) fecha só a camada de cima;
   fechar pela tela (toque fora, escolher, X, Esc, botão voltar da
   página) deixa a entrada velha no history, e o próximo voltar
   pula essa entrada sem sair do app nem fechar o que está embaixo
   (invariante: entradas acima da base = camadas abertas + velhas).
   Fechar pode vetar devolvendo false (Editar perfil pergunta
   "Descartar alterações?"; folha que troca de conteúdo ao voltar pra categoria/
   conta criada): a camada fica e a entrada é reposta. Toast não é
   camada de voltar. A decisão da pilha é pura e testável em node;
   history entra por injeção. */
function createBackStack(pushHistory,skipBack){
  const stack=[]; let stale=0, popping=null;
  const find=id=>stack.findIndex(l=>l.id===id);
  return {
    open(id,close){
      const i=find(id);
      if(i>=0){ stack[i].close=close; return false; } /* mesma camada, conteúdo trocou */
      stack.push({id,close}); pushHistory(id); return true;
    },
    has:id=>find(id)>=0,
    ids:()=>stack.map(l=>l.id),
    stale:()=>stale,
    /* Camada fechou pela tela: sai da pilha e a entrada dela vira
       velha (o próximo voltar pula). Durante o popstate da própria
       camada a entrada já foi consumida pelo navegador: sem velha. */
    forget(id){
      const i=find(id); if(i<0) return false;
      stack.splice(i,1);
      if(popping!==id) stale++;
      return true;
    },
    /* Fecha uma camada pela tela (Esc, botão voltar da página):
       roda o fechar dela; veto mantém a camada. Sem id, a de cima. */
    dismiss(id){
      const i=id?find(id):stack.length-1;
      if(i<0) return null;
      const layer=stack[i];
      if(layer.close()===false) return {action:"keep",id:layer.id};
      this.forget(layer.id);
      return {action:"close",id:layer.id};
    },
    /* Voltar do Android: fecha só a de cima. Sem camada aberta mas
       com entrada velha, pula a velha (continua voltando). Sem nada,
       não faz nada — o navegador já saiu da entrada do app. */
    pop(){
      if(stack.length){
        const layer=stack[stack.length-1];
        popping=layer.id;
        let veto=false;
        try{ veto=layer.close()===false; }finally{ popping=null; }
        if(veto){ pushHistory(layer.id); return {action:"keep",id:layer.id}; }
        const j=find(layer.id); if(j>=0) stack.splice(j,1);
        return {action:"close",id:layer.id};
      }
      if(stale>0){ stale--; skipBack(); return {action:"skip"}; }
      return {action:"exit"};
    },
    /* Troca de aba/origem velha: camadas de tela saem da pilha e as
       entradas viram velhas, pra voltar não cair numa página que o
       usuário já deixou pelas abas. */
    clearWhere(pred){
      let n=0;
      for(let i=stack.length-1;i>=0;i--)
        if(pred(stack[i].id)){ stack.splice(i,1); n++; }
      stale+=n; return n;
    }
  };
}
const backStack=createBackStack(
  ()=>{ try{ history.pushState({leflow:1},""); }catch(e){} },
  ()=>{ try{ history.back(); }catch(e){} });
const SCREEN_LAYERS=["campo","plano-campo","divisao","perfil","perfil-detalhe","notif-destino"];
function clearScreenLayers(){
  backStack.clearWhere(id=>SCREEN_LAYERS.includes(id));
  ui.planoFrom=null;
}
/* Camada ativa (v0.35.0, print anotado dele: o modal do Prompt Box
   não travava a tela atrás e o Tab ficava na tela de baixo). A pilha
   de voltar diz qual é a camada de cima; aqui ela vira modal de
   verdade: fundo inerte (sem clique/toque, sem foco, fora da árvore
   de acessibilidade), rolagem do fundo travada, foco inicial dentro
   dela, Tab/Shift+Tab circulando só nela e foco de volta a quem
   abriu ao fechar. Camada sobre camada: só a de cima interativa, a
   de baixo também inerte. Popover leve (info/config/dropdown/
   filtro) fecha ao tocar fora, mas enquanto aberto nada vaza pra
   baixo. Login/onboarding são camada base (não moram na pilha). */
const LAYER_ELS={
  modal:()=>$("#modal"), sheet:()=>$("#sheet"),
  select:()=>$("#selPop"), dropdown:()=>$("#dropdown"),
  filterPop:()=>$("#filterPop"), calc:()=>$("#calcBack"),
  picker:()=>$("#pickerBack"), fabDial:()=>$("#fabDial"),
  camMenu:()=>$("#camMenu"), descSug:()=>$("#descSug"),
  crop:()=>$("#cropScreen"), legal:()=>$("#legalPage"),
  legalAccept:()=>$("#legalAccept")};
function layerContainer(id,el){
  /* Sugestões moram com o input da Descrição (digitar filtra);
     menu da câmera mora com o botão que o abre/fecha. */
  if(id==="descSug") return (el.closest&&el.closest(".form-desc-wrap"))||el;
  if(id==="camMenu") return (el.closest&&el.closest(".cam-wrap"))||el;
  return el;
}
function topLayer(){
  const ids=backStack.ids();
  for(let i=ids.length-1;i>=0;i--){
    const f=LAYER_ELS[ids[i]]; if(!f) continue;
    const el=f(); if(el) return {id:ids[i],el:layerContainer(ids[i],el)};
  }
  const accept=$("#legalAccept");
  if(accept&&accept.parentElement) return {id:"legalAccept",el:accept};
  const login=$("#login");
  if(login&&login.parentElement) return {id:"login",el:login};
  const ob=$("#onboarding");
  if(ob&&ob.parentElement) return {id:"onboarding",el:ob};
  return null;
}
let layerAtual=null, inertMarcados=[];
const layerRetorno=new Map();
function aplicarInert(ativo){
  const novos=[];
  if(ativo&&ativo.parentElement){
    let node=ativo;
    while(node&&node!==document.body){
      const pai=node.parentElement; if(!pai) break;
      [...pai.children].forEach(filho=>{
        if(filho===node||filho.contains(ativo)) return;
        /* fundos clicáveis das próprias camadas seguem vivos:
           tocar fora fecha a folha/modal, sem ativar o de baixo.
           A pilha de toast também: o Desfazer é a rede de segurança
           do Efetivar direto e não pode morrer porque ele abriu
           outra camada dentro da janela do toast. */
        if(filho.id==="sheetBack"||filho.id==="modalBack"
           ||filho.id==="toastPilha") return;
        filho.inert=true; novos.push(filho);
      });
      node=pai;
    }
  }
  inertMarcados.forEach(el=>{ if(!novos.includes(el)) el.inert=false; });
  inertMarcados=novos;
}
const FOCUS_SEL='button:not([disabled]),input:not([disabled]):not([type="hidden"]),'
  +'textarea:not([disabled]),select:not([disabled]),a[href],'
  +'[tabindex]:not([tabindex="-1"])';
function focusaveis(root){
  if(!root||!root.querySelectorAll) return [];
  return [...root.querySelectorAll(FOCUS_SEL)].filter(el=>{
    if(el.hidden||el.getAttribute("aria-hidden")==="true") return false;
    return !el.getClientRects||el.getClientRects().length>0;
  });
}
/* Decisão pura do trap (testável em node): próximo índice do Tab. */
function proximoFoco(total,atual,shift){
  if(total<=0) return -1;
  if(atual<0) return shift?total-1:0;
  return (atual+(shift?-1:1)+total)%total;
}
/* Desfazer vivo entra no ciclo do Tab da camada aberta (toast só
   aviso, sem Desfazer, fica fora; toast saindo também). */
function toastUndoBotoes(){
  const pilha=$("#toastPilha"); if(!pilha||!pilha.children) return [];
  return [...pilha.children]
    .filter(el=>el._undo&&!(el.classList&&el.classList.contains("saindo")))
    .map(el=>el._undo);
}
function focoNoDesfazer(){
  return toastUndoBotoes().includes(document.activeElement);
}
/* Ciclo do trap: focáveis da camada + Desfazer vivo no fim. */
function cicloTrap(elsCamada,undos){
  return [...elsCamada,...undos.filter(b=>!elsCamada.includes(b))];
}
function focarPrimeiro(topo){
  const {id,el}=topo;
  const fino=window.matchMedia&&window.matchMedia("(pointer:fine)").matches;
  const pref={
    modal:".prompt-opt,.m-cancelar",
    select:'[role="option"][aria-selected="true"],[role="option"]',
    filterPop:fino?"#filterSearch":".f-item",
    calc:"#calcBig",
    picker:".p-day.sel,[data-pick-confirm]",
    fabDial:'[data-v="despesa"]',
    login:".login-btn.guest",
    legalAccept:".legal-gate-accept",
    onboarding:".onb-continuar",
    crop:"#cropZoom",
    descSug:"#fDesc"
  }[id];
  let alvo=pref?el.querySelector(pref):null;
  if(id==="sheet") alvo=el; /* container: não abre teclado no toque */
  if(!alvo) alvo=focusaveis(el)[0]||el;
  if(alvo===el&&el.setAttribute) el.setAttribute("tabindex","-1");
  if(alvo&&alvo.focus) alvo.focus({preventScroll:true});
}
function syncLayers(){
  const topo=topLayer(), novoId=topo?topo.id:null;
  if(novoId===layerAtual){
    aplicarInert(topo?topo.el:null);
    if(document.body) document.body.style.overflow=topo?"hidden":"";
    /* conteúdo trocou dentro da mesma camada (folha nova, repintura)
       e o foco caiu fora: traz de volta pra dentro — menos se o foco
       está no Desfazer vivo, que mora no ciclo do trap */
    if(topo&&document.activeElement&&!topo.el.contains(document.activeElement)
       &&document.activeElement!==document.body&&!focoNoDesfazer())
      focarPrimeiro(topo);
    return topo;
  }
  const anterior=layerAtual;
  if(topo&&document.activeElement&&document.activeElement!==document.body
     &&!topo.el.contains(document.activeElement))
    layerRetorno.set(novoId,document.activeElement);
  layerAtual=novoId;
  aplicarInert(topo?topo.el:null);
  if(document.body) document.body.style.overflow=topo?"hidden":"";
  if(topo){
    /* fechou a de cima: foco volta a quem abriu, se ele mora na
       camada que ficou (ex.: Select sobre a folha → campo) */
    const volta=anterior?layerRetorno.get(anterior):null;
    if(anterior) layerRetorno.delete(anterior);
    const toqueSemFoco=["login","legalAccept"].includes(topo.id)
      &&window.matchMedia&&window.matchMedia("(pointer:coarse)").matches;
    if(volta&&volta.isConnected&&topo.el.contains(volta)&&volta.focus)
      volta.focus({preventScroll:true});
    else if(!toqueSemFoco&&!topo.el.contains(document.activeElement)
      &&!focoNoDesfazer())
      focarPrimeiro(topo);
  }else if(anterior){
    const volta=layerRetorno.get(anterior);
    layerRetorno.delete(anterior);
    /* retorno pro Desfazer só se o toast ainda vive (não saindo) */
    const voltaMorta=volta&&volta._toast
      &&volta._toast.classList.contains("saindo");
    if(volta&&volta.isConnected&&volta.focus&&!voltaMorta)
      volta.focus({preventScroll:true});
  }
  return topo;
}
/* Toque fora de popover leve fecha só ele e NÃO ativa o que está
   embaixo (o clique seguinte é consumido). */
let layerSuppressClick=false;
const POPOVER_LAYERS=["dropdown","filterPop","select","camMenu","descSug","fabDial"];
function layerTrigger(id){
  if(id==="dropdown"){ const dd=$("#dropdown"); return dd&&dd._trigger; }
  if(id==="select") return typeof selOpen!=="undefined"&&selOpen?selOpen.trigger:null;
  return null;
}
function closePopoverLayer(id){
  if(id==="dropdown") closeDropdown();
  else if(id==="filterPop") closeFilterPop();
  else if(id==="select") closeSelect(true);
  else if(id==="camMenu") closeCamMenu();
  else if(id==="descSug") hideDescSug();
  else if(id==="fabDial") closeFabDial();
}
/* Toast da biblioteca Ui-Ux Elementos: pilha sobreposta (novo por cima,
   antigos espiando atrás), tocar na pilha espalha, tocar dispensa,
   saída só por esmaecimento. ~3s normal, ~5s com Desfazer. */
function toastProfundidade(){
  const pilha=$("#toastPilha"); if(!pilha) return;
  const filhos=[...pilha.children].filter(e=>!e.classList.contains("saindo"));
  filhos.forEach((e,i)=>e.style.setProperty("--prof",filhos.length-1-i));
  if(filhos.length<=1) pilha.classList.remove("expandida");
}
function toast(msg,opts={}){
  const pilha=$("#toastPilha"); if(!pilha) return;
  const el=document.createElement("div");
  el.className="toast";
  el.innerHTML=(opts.warn?`<span class="warn-i">${icon("triangle-alert")}</span>`
    :opts.info?`<span class="info-i">${icon("info")}</span>`
    :`<span class="ok">${icon("check")}</span>`)
    +`<span>${esc(msg)}</span>`
    +(opts.undo?`<button class="undo">Desfazer</button>`:"")
    +(opts.action?`<button class="undo toast-action">${esc(opts.actionLabel||"OK")}</button>`:"");
  pilha.appendChild(el); toastProfundidade();
  el._undo=(opts.undo||opts.action)?el.querySelector(".undo"):null;
  if(el._undo) el._undo._toast=el;
  requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add("dentro")));
  let timer=setTimeout(sair,opts.action?15000:opts.undo?5000:3200);
  function sair(){ clearTimeout(timer); el.classList.add("saindo");
    setTimeout(()=>{
      /* foco estava no Desfazer e o toast some: não fica preso em
         elemento removido — vai pra outro Desfazer vivo, senão pra
         camada aberta, senão pro body */
      const focoAqui=el._undo&&document.activeElement===el._undo;
      el.remove(); toastProfundidade();
      if(focoAqui){
        const outro=toastUndoBotoes().at(-1);
        const topo=topLayer();
        if(outro) outro.focus({preventScroll:true});
        else if(topo) focarPrimeiro(topo);
        else if(document.body&&document.body.focus)
          document.body.focus({preventScroll:true});
      }
    },460); }
  el.addEventListener("click",e=>{
    if(el.classList.contains("saindo")) return; /* sem Desfazer em dobro */
    if(e.target.closest(".undo")){ sair(); if(opts.undo) opts.undo(); if(opts.action) opts.action(); return; }
    const vivos=[...pilha.children].filter(x=>!x.classList.contains("saindo"));
    if(vivos.length>1&&!pilha.classList.contains("expandida")){
      pilha.classList.add("expandida"); return; }
    sair();
  });
}
function toastWarn(msg){ toast(msg,{warn:true}); }
/* Desfazer não sobrevive a Sair/Excluir/aceite: snapshot antigo
   ressuscitaria dados atrás do login ou depois da exclusão */
function limparToasts(){ const pilha=$("#toastPilha");
  if(pilha) [...pilha.children].forEach(el=>el.remove()); }
/* Empty State da biblioteca: ícone discreto, título curto, uma linha,
   botão quando existe próximo passo óbvio. */
function emptyState({icone,titulo,linha,verde=false,botao=null,botao2=null}){
  const btn=b=>b?`<button class="e-btn ${b.cinza?"cinza":""}" data-action="${b.acao}"${b.v?` data-v="${b.v}"`:""}>${b.texto}</button>`:"";
  return `<div class="empty-state">
    <div class="e-icone ${verde?"verde":""}">${icon(icone)}</div>
    <b>${titulo}</b><p>${linha}</p>
    ${btn(botao)}${btn(botao2)}
  </div>`;
}
/* Modal Confirmation da biblioteca: só ação irreversível/consequente;
   reversível mora no toast com Desfazer. */
let modalConfirmFn=null;
function confirmModal({titulo,texto,confirmar,cancelar="Cancelar",tipo="perigo",tipoIcone,icone="trash-2",onConfirm}){
  const back=$("#modalBack"), modal=$("#modal");
  /* tipo do ícone separado do botão (modelo: Descartar tem ícone
     neutro e confirmar perigo); sem tipoIcone, ícone segue o tipo */
  modal.innerHTML=`<div class="m-icone ${tipoIcone||tipo}">${icon(icone)}</div>
    <h2>${esc(titulo)}</h2><p>${esc(texto)}</p>
    <div class="m-acoes">
      <button class="m-cancelar" data-action="modal-cancel">${esc(cancelar)}</button>
      <button class="m-confirmar ${tipo}" data-action="modal-confirm">${esc(confirmar)}</button>
    </div>`;
  modalConfirmFn=onConfirm;
  back.classList.add("open");
  backStack.open("modal",closeModal);
  requestAnimationFrame(()=>modal.classList.add("open"));
  syncLayers();
}
function closeModal(){
  backStack.forget("modal");
  $("#modalBack").classList.remove("open");
  $("#modal").classList.remove("open");
  modalConfirmFn=null;
  ui.promptParsed=null;
  syncLayers();
}
/* Linha mínima C (escolha dele): 5 informações — ícone da categoria,
   título, meta, valor e Efetivar no pendente. Sem relógio, sem selo,
   sem divisão, sem menu ···; tocar na linha abre a edição, onde mora
   o excluir. Mesmo desenho em Início, Extrato e Últimas.
   v0.42.0 (folha dele item 5, defaults recomendados por Muse e
   aprovados por ele): toda linha de lançamento desliza — direita
   Efetivar (só pendente; efetivada tem resistência e fundo que não
   promete), esquerda Excluir direto com Desfazer. O fundo é
   aria-hidden: teclado/leitor segue pelo Efetivar visível e pelo
   Excluir da folha, swipe nunca é o único acesso.
   v0.43.0 (protótipo aprovado): gesto aprimorado — fundo sangra
   a linha inteira com o mesmo radius, círculo check/lixeira +
   EFETIVAR/EXCLUIR acompanhando a revelação, saturando/escalando
   no limiar; no corpo do Extrato (extrato=true) meta só
   categoria/tipo sem conta, valor sem R$ repetido e sem botão
   Efetivar visível (efetivar é swipe ou folha de edição). */
function rowHTML(m, showEfetivar=true, idx=0, extrato=false){
  const isR=m.type==="receita", isT=m.type==="transferencia";
  const cls=isR?"pos":(isT?"":"neg");
  const pend=m.status==="pendente";
  const atrasado=isOverdue(m);
  const catObj=state.categories.find(c=>c.id===m.categoryId);
  const cat=catName(m.categoryId);
  const status = atrasado ? `<b class="late">atrasado desde ${fmtDate(m.date)}</b>`
    : pend&&m.noDue ? "sem vencimento"
    : pend ? `vence ${fmtDate(m.date)}`
    : fmtDate(m.date)+(m.date.slice(0,7)!==ui.month
        ? ` · ${new Date(m.date+"T12:00:00").toLocaleDateString("pt-BR",{month:"short"}).replace(".","")}${m.date.slice(0,4)!==ui.month.slice(0,4)?"/"+m.date.slice(2,4):""}`
        : ""); /* D-01: atravessando meses, o mês vai junto da data */
  const base = isT ? `${esc(accName(m.accountId))} → ${esc(accName(m.toAccountId))}`
    : isR ? "Receita"
    : cat.toLowerCase()!==String(m.desc).trim().toLowerCase() ? esc(cat) : "";
  /* Extrato (v0.43.0, protótipo aprovado): meta só categoria ou
     tipo de renda, sem conta (transferência só "Transferência").
     v0.43.1 (sugestão Recomendada A+B aprovada por ele): pendente
     ganha chip de status na meta — Pendente laranja, Atrasado/a
     vermelho — e efetivado fica sem chip (ausência = feito).
     Chip é aria-hidden: o aria-label da linha já anuncia o
     status, ler duas vezes seria ruído. */
  const metaTxt = isT ? "Transferência"
    : isR ? `Receita ${(SOURCE_LABEL[m.sourceType]||"Variável").toLowerCase()}`
    : esc(cat);
  const chip = extrato&&pend
    ? `<span class="ext-chip ${atrasado?"atras":"pend"}" aria-hidden="true">${atrasado?(isR||isT?"Atrasada":"Atrasado"):"Pendente"}</span>`
    : "";
  const meta = extrato
    ? `<span class="meta-txt">${metaTxt}</span>${chip}`
    : (base ? `${base} · ${status}` : status);
  const cents = isT ? m.amount : (isR?m.amount:-m.amount);
  const valExato = isT ? money(m.amount) : money(cents,true);
  const val = extrato
    ? (Math.abs(cents)>=10000000
        ? moneyPlano(cents,10000000,1).replace("R$ ","")
          .replace(/^−/,"−").replace(/^(\d)/,isR?"+$1":"$1")
        : moneySemRS(cents,!isT))
    : valExato;
  const ico = isT ? "arrow-left-right" : isR ? "wallet" : (catObj?guessCatIcon(catObj):"tag");
  /* Círculo tingido pela cor do item (paleta única, mesma do
     Relatório/filtros/Selects) só no corpo do Extrato. */
  const corExtrato = isT ? COR_NEUTRA
    : isR ? tipoRendaCor(m.sourceType)
    : catColor(catObj);
  /* v0.43.1 Recomendada A+B: no Extrato, efetivado é círculo
     cheio tingido; pendente é contorno tracejado com ícone muted
     e mini relógio Lucide no canto (atrasada: contorno/relógio
     vermelhos). Forma + texto do chip, nunca só cor. */
  const circle = extrato
    ? `<div class="sign${pend?" ext-pend":""}${atrasado?" ext-atrasada":""}" style="--ext-cor:${corExtrato}" aria-hidden="true">${icon(ico)}${pend?`<span class="ext-mini">${icon("clock")}</span>`:""}</div>`
    : `<div class="sign${atrasado?" late":""}">${icon(ico)}</div>`;
  const valHTML = extrato
    ? `<div class="val ${cls}" title="${valExato}">${val}</div>`
    : `<div class="val ${cls}">${val}</div>`;
  const right = pend&&showEfetivar
    ? `<div class="right">${valHTML}
       <button class="efetivar ${isR?"rec":isT?"transf":"desp"}" data-action="pay" data-id="${m.id}">Efetivar</button></div>`
    : valHTML;
  /* J-08: ação principal (editar) e secundária (Efetivar) em
     elementos irmãos com semântica própria — nenhum interativo
     dentro de role=button. */
  const dicaSwipe=pend
    ? " Deslize para a direita para efetivar, para a esquerda para excluir."
    : " Deslize para a esquerda para excluir.";
  /* Aria do Extrato sem conta, mas com valor exato e status —
     a meta visual enxuta não pode custar a leitura completa.
     Teclado/leitor efetiva pela folha de edição (toque/Enter na
     linha abre; Efetivar mora lá), swipe nunca é o único acesso. */
  const ariaLinha = extrato
    ? `Editar ${esc(m.desc)}, ${metaTxt}, ${valExato}, ${atrasado?`atrasado desde ${fmtDate(m.date)}`:pend?(m.noDue?"pendente sem vencimento":`pendente, vence ${fmtDate(m.date)}`):`efetivado em ${fmtDate(m.date)}`}.${dicaSwipe}`
    : `Editar ${esc(m.desc)}.${dicaSwipe}`;
  return `<div class="swipe-row anim-in" style="--d:${Math.min(idx,10)*70}ms"
      data-swipe-id="${m.id}" data-swipe-status="${m.status}">
    ${pend?`<div class="swipe-bg swipe-bg-pay" aria-hidden="true"><span class="swipe-acao"><span class="swipe-circ">${icon("check")}</span>Efetivar</span></div>`:""}
    <div class="swipe-bg swipe-bg-del" aria-hidden="true"><span class="swipe-acao">Excluir<span class="swipe-circ">${icon("trash-2")}</span></span></div>
    <div class="row swipe-front">
    <button type="button" class="row-main" data-action="edit" data-id="${m.id}" aria-label="${ariaLinha}">
      ${circle}
      <span class="main"><span class="name"><span class="name-text">${esc(m.desc)}</span></span>
      <span class="meta">${meta}</span></span>
    </button>
    ${right}
    </div>
  </div>`;
}
/* Saldo corrido do Extrato (folha dele item 4, defaults
   recomendados por Muse e aprovados por ele): linha Saldo após
   cada efetivada, calculada CRONOLOGICAMENTE da sobra anterior
   do mês (inicial + efetivadas de meses anteriores) — a exibição
   mais recente primeiro não inverte a conta. Pendente mostra
   Saldo previsto = saldo efetivado do mês inteiro (mesma base
   do cartão da Início, efetivada futura dentro do mês incluída)
   + pendentes de meses anteriores (atrasadas, v0.48.0)
   + pendentes do mês em ordem cronológica até ele.
   Transferência no extrato geral é neutra e não ganha linha;
   com filtro de uma conta, o saldo é o da conta (transferência
   entra/sai dela). Função pura sobre state, testável sem DOM. */
function sinalMov(m,accountId){
  if(m.type==="receita")
    return !accountId||m.accountId===accountId?m.amount:0;
  if(m.type==="despesa")
    return !accountId||m.accountId===accountId?-m.amount:0;
  if(m.type==="transferencia"&&accountId)
    return (m.toAccountId===accountId?m.amount:0)
      -(m.accountId===accountId?m.amount:0);
  return 0;
}
function extratoSaldos(month=ui.month,accountId=null){
  const ordem=new Map(state.movements.map((m,i)=>[m.id,i]));
  const crono=(a,b)=>a.date.localeCompare(b.date)
    ||ordem.get(a.id)-ordem.get(b.id);
  const relevante=m=>accountId
    ? (m.accountId===accountId||m.toAccountId===accountId)
    : m.type!=="transferencia";
  let saldo=(accountId
      ? (accountId===contaInicialId()?state.initialBalance:0)
      : state.initialBalance)
    +sum(state.movements.filter(m=>m.status==="efetivada"
      &&String(m.date).slice(0,7)<month),m=>sinalMov(m,accountId));
  const out=new Map();
  state.movements
    .filter(m=>inMonth(m.date,month)&&m.status==="efetivada")
    .sort(crono)
    .forEach(m=>{ saldo+=sinalMov(m,accountId);
      if(relevante(m)) out.set(m.id,{rotulo:"Saldo",valor:saldo,previsto:false}); });
  /* v0.48.0: pendente de mês anterior (atrasada) entra na base do
     previsto — o último Saldo previsto fecha com o Previsto do
     cartão; com filtro de conta, sinalMov recorta pela conta. */
  let previsto=saldo
    +sum(state.movements.filter(m=>m.status==="pendente"
      &&String(m.date).slice(0,7)<month),m=>sinalMov(m,accountId));
  state.movements
    .filter(m=>inMonth(m.date,month)&&m.status==="pendente")
    .sort(crono)
    .forEach(m=>{ previsto+=sinalMov(m,accountId);
      if(relevante(m)) out.set(m.id,{rotulo:"Saldo previsto",valor:previsto,previsto:true}); });
  return out;
}
function saldoLinhaHTML(info){
  if(!info) return "";
  const exato=money(info.valor,true);
  /* Valor grande abrevia (≥ R$ 100 mil), exato no title/aria;
     oculto mascara os três via money(). */
  const visivel=Math.abs(info.valor)>=10000000
    ? moneyPlano(info.valor,10000000,1).replace("R$ ","")
    : moneySemRS(info.valor);
  return `<div class="saldo-linha${info.previsto?" previsto":""}"
      aria-label="${info.rotulo} ${exato}">
    <span class="saldo-dot" aria-hidden="true"><i></i></span>
    <span class="saldo-rotulo" aria-hidden="true">${info.rotulo}</span>
    <b aria-hidden="true" title="${exato}">${visivel}</b></div>`;
}
/* Decisão do swipe (pura, testável): limiar ~40% da largura
   (mínimo 72px) ou flick rápido a partir de 48px. Direita em
   já efetivada nunca decide; deslocamento dela é resistência
   elástica curta, sem fundo prometendo Efetivar. */
function swipeDecisao(dx,largura,velocidade,pendente){
  const limiar=Math.max(72,largura*0.4);
  if(dx>0&&pendente&&(dx>=limiar||(dx>=48&&velocidade>0.45)))
    return "efetivar";
  if(dx<0&&(dx<=-limiar||(dx<=-48&&velocidade<-0.45)))
    return "excluir";
  return null;
}
function swipeDeslocamento(dx,pendente){
  if(dx>0&&!pendente) return Math.min(dx*0.18,28);
  return dx;
}
const SORTS=[["data-desc","Data — mais recentes primeiro"],["data-asc","Data — mais antigas primeiro"],
  ["valor-desc","Valor — maior primeiro"],["valor-asc","Valor — menor primeiro"]];
/* Mesmo dia: o lançamento inserido por último vem primeiro em toda
   lista por data decrescente (lista curta, full pages, extrato) —
   sem o desempate pelo índice, a curta e a completa invertiam. */
function sortByDateDesc(list){
  return list.map((m,i)=>({m,i}))
    .sort((a,b)=>b.m.date.localeCompare(a.m.date)||b.i-a.i)
    .map(({m})=>m);
}
function sortMovs(list,sort){
  const arr=list.map((m,i)=>({m,i}));
  const byDateDesc=(a,b)=>b.m.date.localeCompare(a.m.date)||b.i-a.i;
  if(sort==="data-asc")
    arr.sort((a,b)=>a.m.date.localeCompare(b.m.date)||a.i-b.i);
  else if(sort==="valor-desc")
    arr.sort((a,b)=>b.m.amount-a.m.amount||byDateDesc(a,b));
  else if(sort==="valor-asc")
    arr.sort((a,b)=>a.m.amount-b.m.amount||byDateDesc(a,b));
  else arr.sort(byDateDesc);
  return arr.map(({m})=>m);
}
/* Dropdown Menu da biblioteca: nasce do botão, escala+fade 180ms,
   fecha fora, em item ou Esc. */
function openDropdown(trigger,itemsHTML){
  /* Abrir dropdown (Ordenar/período) fecha o popover de Filtros:
     o gatilho é sempre fora dele. */
  const fp=$("#filterPop");
  if(fp&&fp.classList.contains("open")) closeFilterPop();
  const dd=$("#dropdown");
  if(dd.classList.contains("open")&&dd._trigger===trigger){ closeDropdown(); return; }
  dd.inert=false; /* aberto: focável; fechado volta a inert abaixo */
  dd.innerHTML=itemsHTML; dd._trigger=trigger;
  backStack.open("dropdown",closeDropdown);
  const r=trigger.getBoundingClientRect();
  dd.style.visibility="hidden"; dd.classList.add("open");
  const w=dd.offsetWidth, hgt=dd.offsetHeight;
  const abaixo=r.bottom+8+hgt<=window.innerHeight-12;
  dd.style.top=(abaixo?r.bottom+8:Math.max(12,r.top-8-hgt))+"px";
  dd.style.left=Math.max(12,Math.min(r.right-w,window.innerWidth-w-12))+"px";
  dd.style.transformOrigin=abaixo?"top right":"bottom right";
  dd.style.visibility="";
  trigger.setAttribute("aria-expanded","true");
  syncLayers();
}
function closeDropdown(){
  backStack.forget("dropdown");
  const dd=$("#dropdown"); if(!dd) return;
  /* inert já no fechar: nem na janela do fade a opção oculta
     entra no Tab ou ativa (re-revisão v0.44.0) */
  dd.inert=true;
  dd.classList.remove("open");
  if(dd._trigger) dd._trigger.setAttribute("aria-expanded","false");
  dd._trigger=null;
  syncLayers();
}
function openSort(which,trigger){
  ui.sortWhich=which;
  const cur=which==="extrato"?ui.sortExtrato:ui.sortCompromissos;
  openDropdown(trigger,SORTS.map(([v,l])=>
    `<button class="d-item ${cur===v?"sel":""}" data-action="sort-pick" data-v="${v}">${l}<span class="d-check">${icon("check")}</span></button>`).join(""));
}
/* Mês mora no cabeçalho global (setas + DEZEMBRO/2026); aqui só o
   título da tela, quando ela tem um. */
const monthBar = title => title?`<div class="screen-head"><h1>${title}</h1></div>`:"";

/* A · Entrada e saída, aprovada por ele em 2026-12-23 a partir
   das referências de designers (inflow/outflow lado a lado com
   divisor reto), textos mínimos na tela — só Saldo atual,
   Previsto e número com ícone/sinal/cor, sem texto fuleiro.
   Cada coluna conta a história inteira sem expandir: efetivado,
   total previsto (sem a barra "/" — era ela que ele pediu pra
   tirar, não a de progresso, que voltou na v0.33.2), barrinha
   do % e, com relógio, o que falta.
   Alinhamento (pedido dele pelo print): as duas colunas sempre
   presentes e completas — valor, total, barrinha e relógio com
   o que falta; lado sem pendente mostra total igual ao efetivado
   e relógio R$ 0,00, lado sem movimento mostra tudo zerado.
   Nada some e desalinhada; a regra de não repetir número cede
   aqui. Previsto só aparece com pendente de receita/despesa
   (senão repete o atual). Tocar no Saldo atual abre o Extrato
   completo do mês navegado, sem filtro; Previsto e colunas
   seguem abrindo com os filtros deles. */
function heroVisao(t){
  const count=t.pendentesQtd!=null?t.pendentesQtd:monthMovs().filter(m=>m.status==="pendente"&&m.type!=="transferencia").length;
  const longo=(cents,signed)=>{ const n=money(cents,signed).length;
    return n>15?" muito-longo":n>12?" longo":""; };
  const col=(v,ic,cls,aria,feito,pend,total,keys,rotulo)=>{
    const pct=total>0?Math.round(feito/total*100):0;
    const w=state.hide||!(total>0)?0:Math.min(100,feito/total*100);
    const sinal=cls==="pos"?1:-1;
    return `
      <button class="flow-col" data-action="cell-extrato" data-v="${v}" aria-label="${aria}">
        <span class="flow-top"><span class="flow-ic ${cls}">${icon(ic)}</span><span class="flow-rotulo">${rotulo}</span></span>
        <span class="flow-val ${cls}${longo(sinal*feito,true)}" data-ticker="${keys[0]}" data-cents="${state.hide?0:sinal*feito}" data-signed="1">${money(sinal*feito,true)}</span>
        <span class="flow-sub">de <span data-ticker="${keys[1]}" data-cents="${state.hide?0:total}">${money(total)}</span></span>
        <span class="flow-bar" role="progressbar" aria-valuenow="${state.hide?0:pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${state.hide?"Valores ocultos":pct+"%"}"><i class="${cls}" data-w="${w.toFixed(1)}"></i></span>
        <span class="flow-falta ${cls}${longo(sinal*pend,true)}">${icon("clock")}<span data-ticker="${keys[2]}" data-cents="${state.hide?0:sinal*pend}" data-signed="1">${money(sinal*pend,true)}</span></span>
      </button>`; };
  const cols=[];
  cols.push(col("receita","arrow-down-left","pos",
    `Receitas: ${money(t.receitasRec,true)} recebidas de ${money(t.receitasPrev)} previstas, faltam ${money(t.receitasPend,true)} a receber. Abrir receitas do mês`,
    t.receitasRec,t.receitasPend,t.receitasPrev,["entrou","receitas-total","a-entrar"],"Entrou"));
  cols.push(col("despesa","arrow-up-right","neg",
    `Despesas: ${money(-t.despesasPagas,true)} pagas de ${money(t.despesasPrev)} previstas, faltam ${money(-t.despesasPend,true)} a pagar. Abrir despesas do mês`,
    t.despesasPagas,t.despesasPend,t.despesasPrev,["despesas-pagas","despesas-total","a-sair"],"Saiu"));
  return `<section class="hero slim" id="heroCard">
    <button class="hero-eye" data-action="toggle-hide" aria-label="${state.hide?"Mostrar valores":"Ocultar valores"}" data-tip="${state.hide?"Mostrar valores":"Ocultar valores"}">${icon(state.hide?"eye-off":"eye")}</button>
    <button class="hero-main" data-action="cell-extrato" data-v="completo" aria-label="Saldo atual ${money(t.saldoAtual)}. Abrir extrato completo">
      <span class="label">Saldo atual</span>
      <span class="balance${longo(t.saldoAtual,false)}" data-ticker="saldo" data-cents="${state.hide?0:t.saldoAtual}">${money(t.saldoAtual)}</span>
    </button>
    ${count?`<button class="previsto-line" data-action="cell-extrato" data-v="pendente" aria-label="Previsto ${money(t.projetado)}, ${count} lançamento${count===1?"":"s"} pendente${count===1?"":"s"}${t.atrasadasAnterioresQtd?`, atrasadas de meses anteriores ${money(t.atrasadasAnteriores,true)}`:""}. Abrir extrato dos lançamentos pendentes">
      <span class="label">Previsto</span>
      <b class="${t.projetado<0?"neg":""}${longo(t.projetado,false)}" data-ticker="previsto" data-cents="${state.hide?0:t.projetado}">${money(t.projetado)}</b>
      ${t.atrasadasAnterioresQtd?`<span class="p-atrasadas">atrasadas ${moneySemRS(t.atrasadasAnteriores,true)}</span>`:""}
      <span class="p-cue" aria-hidden="true">${icon("chevron-right")}</span>
    </button>`:""}
    <div class="flow-grid">${cols.join("")}
    </div>
  </section>`;
}

/* ===== Campos da Início (v0.34.0; cabeçalhos refeitos na
   v0.39.0 pela auditoria de seções): ordem cartão → Prompt Box →
   Orçamentos → Evolução de lançamentos → Próximos compromissos →
   Últimas despesas. v0.41.0 (folha desenhada dele, item 1): ação
   de navegação de cabeçalho de seção padronizada em "Ver mais"
   pra tudo, mesmo destino de antes; v0.41.1 a setinha vira o
   ícone Lucide arrow-right antes do rótulo (ordem dele). O aria nomeia o
   destino ("Ver mais: Orçamentos") sem mudar o texto visível.
   Criar não é ver ("+ Nova categoria", "+" da divisão ficam) e o info só
   sobrevive em Divisões, onde há regra invisível. Sem nenhuma
   despesa efetivada, Últimas despesas some da Início (cabeçalho
   junto). Quantidade de Últimas mora na full page. */
function campoHead(titulo,campo,opts={}){
  const contador=opts.contador!=null
    ?`<span class="sec-count" role="img" aria-label="${esc(opts.contadorLabel||String(opts.contador))}">${opts.contador}</span>`:"";
  return `<div class="sec-head"><h2 class="sec-title">${titulo}</h2>${contador}
    <button type="button" class="sec-action" data-action="campo-open" data-v="${campo}"
      aria-label="Ver mais: ${esc(titulo)}">${verMaisHTML()}</button></div>`;
}

/* Evolução de lançamentos: receitas × despesas do mês navegado,
   incluindo pendentes (o previsto do cartão: receitasPrev/
   despesasPrev), sem comparar com outro mês. Eixo por intervalos
   de dias — nunca "Semana N" (preferência dele: o intervalo diz
   onde ele está no mês). Fevereiro termina 28/29 conforme o ano. */
function faixasDoMes(month){
  const [y,mo]=month.split("-").map(Number);
  const ultimo=new Date(y,mo,0).getDate();
  return [[1,7],[8,14],[15,21],[22,28],[29,ultimo]].filter(f=>f[0]<=ultimo);
}
/* Base da Evolução da Início: saldo inicial + efetivadas e
   pendentes de meses anteriores (v0.48.0: atrasada anterior entra
   na base) — ponto final = Previsto do cartão (base + mês inteiro,
   sem contar o pendente do mês duas vezes). */
function baseEvolucao(month){
  return state.initialBalance
    +sum(state.movements.filter(m=>String(m.date).slice(0,7)<month),
      m=>m.type==="receita"?m.amount:(m.type==="despesa"?-m.amount:0));
}
function evolucaoFaixas(month=ui.month){
  const faixas=faixasDoMes(month), rec=faixas.map(()=>0), des=faixas.map(()=>0);
  state.movements.forEach(m=>{
    if(!inMonth(m.date,month)) return;
    const dia=Number(m.date.slice(8,10));
    const i=faixas.findIndex(f=>dia>=f[0]&&dia<=f[1]);
    if(i<0) return;
    if(m.type==="receita") rec[i]+=m.amount;
    else if(m.type==="despesa") des[i]+=m.amount;
  });
  let run=baseEvolucao(month);
  const saldo=faixas.map((f,i)=>run+=rec[i]-des[i]);
  return {faixas,rec,des,saldo};
}
function evolucaoDias(month=ui.month){
  const [y,mo]=month.split("-").map(Number);
  const dias=new Date(y,mo,0).getDate();
  const rec=Array(dias).fill(0), des=Array(dias).fill(0);
  state.movements.forEach(m=>{
    if(!inMonth(m.date,month)) return;
    const i=Number(m.date.slice(8,10))-1;
    if(m.type==="receita") rec[i]+=m.amount;
    else if(m.type==="despesa") des[i]+=m.amount;
  });
  let run=baseEvolucao(month);
  const saldo=rec.map((v,i)=>run+=v-des[i]);
  return {dias,rec,des,saldo};
}
function evoSelFaixa(faixas){
  if(ui.evoFaixa!=null) return Math.max(0,Math.min(faixas.length-1,ui.evoFaixa));
  if(ui.month===thisMonth()){
    const dia=Number(todayISO().slice(8,10));
    const i=faixas.findIndex(f=>dia>=f[0]&&dia<=f[1]);
    return i<0?faixas.length-1:i;
  }
  return ui.month<thisMonth()?faixas.length-1:0;
}
function evoSelDia(dias){
  if(ui.evoDia!=null) return Math.max(1,Math.min(dias,ui.evoDia));
  if(ui.month===thisMonth()) return Math.min(dias,Number(todayISO().slice(8,10)));
  return ui.month<thisMonth()?dias:1;
}
/* Rodapé do gráfico: centavos zerados saem ("+R$ 950") pra linha
   única respirar em 390px; com centavos eles voltam e a fonte
   encolhe um passo. Olho de ocultar mascara igual ao cartão. */
function moneyCurta(cents,sinal){
  const s=sinal||(cents<0?"−":cents>0?"+":"");
  if(state.hide) return `${s}R$ ••••`;
  const abs=Math.abs(cents);
  /* J-01: ≥ R$ 1.000 abrevia pra rodapé manter uma linha em 390px;
     o valor exato segue no aria-label e nos destinos. */
  if(abs>=100000){
    const [v,un]=abs>=100000000?[abs/100000000,"mi"]:[abs/100000,"mil"];
    const txt=v.toLocaleString("pt-BR",{minimumFractionDigits:0,maximumFractionDigits:1});
    return `${s}R$ ${txt} ${un}`;
  }
  const v=(abs/100)
    .toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2})
    .replace(/,00$/,"");
  return `${s}R$ ${v}`;
}
function evolucaoFootHTML(rotulo,rec,des,saldo,rotuloSaldo){
  const largura=rotulo.length+moneyCurta(rec,"+").length
    +moneyCurta(des,"−").length+rotuloSaldo.length+moneyCurta(saldo).length;
  /* oculto: sem denso — a classe derivava dos valores reais
     (centavos/largura) e vazava sinal com os números mascarados */
  const denso=!state.hide&&(largura>36
    ||[rec,des,saldo].some(v=>Math.abs(v)<100000&&Math.abs(v)%100!==0));
  const cls=saldo>0?"pos":saldo<0?"neg":"zero";
  return `<p${denso?' class="denso"':""} aria-label="${esc(rotulo)}: receitas ${money(rec)}, despesas ${money(des)}"><b aria-hidden="true">${esc(rotulo)}</b><span class="v-rec" aria-hidden="true">${moneyCurta(rec,"+")}</span> <span aria-hidden="true">·</span> <span class="v-des" aria-hidden="true">${moneyCurta(des,"−")}</span></p>
    <div class="chart-saldo" aria-label="${esc(rotuloSaldo)} ${money(saldo,true)}"><span aria-hidden="true">${rotuloSaldo}</span><b class="${cls}${denso?" denso":""}" aria-hidden="true">${moneyCurta(saldo)}</b></div>`;
}
function caminhoSuave(pts){
  if(pts.length<2) return "";
  /* J-10: interpolação monotônica — a curva nunca inventa valor:
     sem onda entre dias zerados e sem passar dos pontos. */
  const n=pts.length, dx=[], m=[];
  for(let i=0;i<n-1;i++){ dx.push(pts[i+1][0]-pts[i][0]);
    m.push(dx[i]?(pts[i+1][1]-pts[i][1])/dx[i]:0); }
  const t=[m[0]];
  for(let i=1;i<n-1;i++){
    if(m[i-1]*m[i]<=0) t.push(0);
    else{ const w1=2*dx[i]+dx[i-1], w2=dx[i]+2*dx[i-1];
      t.push((w1+w2)/(w1/m[i-1]+w2/m[i])); }
  }
  t.push(m[n-2]);
  let d=`M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for(let i=0;i<n-1;i++){
    const c1x=pts[i][0]+dx[i]/3, c1y=pts[i][1]+t[i]*dx[i]/3;
    const c2x=pts[i+1][0]-dx[i]/3, c2y=pts[i+1][1]-t[i+1]*dx[i]/3;
    d+=` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${pts[i+1][0].toFixed(1)} ${pts[i+1][1].toFixed(1)}`;
  }
  return d;
}
function escalaEvolucao(valores){
  /* J-01/J-10: passos "nice" (1/2,5/5 × 10^k) sem teto — no máximo
     5 intervalos (6 linhas) pra qualquer valor, de R$ 80 a
     R$ 100 milhões; mês pequeno ganha escala própria. */
  const m=Math.max(5000,...valores);
  let passo=1000;
  while(m/passo>5) passo*=String(passo)[0]==="1"?2.5:2;
  return {max:Math.ceil(m/passo)*passo,passo};
}
const rotuloEixo=cents=>{
  if(cents>=100000000)
    return (cents/100000000).toLocaleString("pt-BR",{maximumFractionDigits:1})+" mi";
  if(cents>=100000)
    return (cents/100000).toLocaleString("pt-BR",{maximumFractionDigits:1})+" mil";
  return String(Math.round(cents/100));
};
function evolucaoSVG({rotulos,rec,des,sel,W,H,esq,dir,topo,base,acao,aria}){
  /* Oculto: geometria neutra (linhas na base, escala mínima) — a
     forma da curva também é valor derivado e não fica no DOM. */
  if(state.hide){ rec=rec.map(()=>0); des=des.map(()=>0); }
  const {max,passo}=escalaEvolucao([...rec,...des]);
  if(!state.hide){
    let maior=0;
    for(let g=0;g<=max;g+=passo) maior=Math.max(maior,rotuloEixo(g).length);
    esq=Math.max(esq,Math.min(72,maior*7+14));
  }
  const plotW=W-esq-dir, plotH=base-topo, n=rec.length;
  const X=i=>esq+plotW*(n===1?0.5:i/(n-1));
  const Y=v=>base-plotH*v/max;
  const ptsRec=rec.map((v,i)=>[X(i),Y(v)]), ptsDes=des.map((v,i)=>[X(i),Y(v)]);
  const linhaRec=caminhoSuave(ptsRec), linhaDes=caminhoSuave(ptsDes);
  const area=l=>`${l} L${X(n-1).toFixed(1)} ${base} L${X(0).toFixed(1)} ${base} Z`;
  let grade="";
  for(let g=0;g<=max;g+=passo){
    grade+=`<line x1="${esq}" y1="${Y(g)}" x2="${W-dir+4}" y2="${Y(g)}" stroke="var(--ring)" stroke-width="1"/>`
      +(state.hide?"":`<text x="${esq-8}" y="${Y(g)+4}" text-anchor="end" font-size="12" font-weight="600" fill="var(--muted)">${rotuloEixo(g)}</text>`);
  }
  const rotulosHTML=rotulos.map((r,i)=>r==null?""
    :`<text x="${X(i)}" y="${base+24}" text-anchor="middle" font-size="12" font-weight="${i===sel?"800":"600"}" fill="${i===sel?"var(--text)":"var(--muted)"}">${esc(r)}</text>`).join("");
  /* J-10: forma além de cor — receita ponto cheio, despesa anel;
     sobreposto mostra as duas (anel duplo), nunca só vermelho. */
  const pontos=ptsRec.map((p,i)=>{
    if(n>10&&i!==sel) return "";
    const q=ptsDes[i], on=i===sel, r=on?6:4.5;
    const halo=on?`<circle cx="${p[0]}" cy="${p[1]}" r="11" fill="var(--pos)" opacity=".18" pointer-events="none"/>`
      +`<circle cx="${q[0]}" cy="${q[1]}" r="11" fill="var(--neg)" opacity=".18" pointer-events="none"/>`:"";
    if(Math.abs(p[1]-q[1])<2)
      return halo+`<circle cx="${p[0]}" cy="${p[1]}" r="${r+2.5}" fill="none" stroke="var(--neg)" stroke-width="2.5" pointer-events="none"/>`
        +`<circle cx="${p[0]}" cy="${p[1]}" r="${r-1.5}" fill="var(--pos)" stroke="var(--surface2)" stroke-width="1.5" pointer-events="none"/>`;
    return halo
      +`<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="var(--pos)" stroke="var(--surface2)" stroke-width="2" pointer-events="none"/>`
      +`<circle cx="${q[0]}" cy="${q[1]}" r="${r}" fill="var(--surface2)" stroke="var(--neg)" stroke-width="2.5" pointer-events="none"/>`;
  }).join("");
  /* J-09: roving tabindex — uma parada de Tab por gráfico (a
     selecionada); setas/Home/End andam dentro. */
  const hits=rec.map((v,i)=>{
    const x0=i===0?esq-8:(X(i-1)+X(i))/2, x1=i===n-1?W-4:(X(i)+X(i+1))/2;
    return `<rect x="${x0.toFixed(1)}" y="${topo-8}" width="${(x1-x0).toFixed(1)}" height="${base-topo+16}" fill="transparent" data-action="${acao}" data-v="${i}" tabindex="${i===sel?0:-1}" role="button" aria-label="${esc(aria(i))}" style="cursor:pointer"></rect>`;
  }).join("");
  return `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="${state.hide?"Gráfico de receitas e despesas, valores ocultos":"Gráfico de receitas e despesas"}">
    ${grade}
    <line x1="${X(sel)}" y1="${topo}" x2="${X(sel)}" y2="${base}" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 4" opacity=".5" pointer-events="none"/>
    <path d="${area(linhaRec)}" fill="var(--pos)" opacity=".07"/>
    <path d="${area(linhaDes)}" fill="var(--neg)" opacity=".08"/>
    <path d="${linhaRec}" fill="none" stroke="var(--pos)" stroke-width="3" stroke-linecap="round"/>
    <path d="${linhaDes}" fill="none" stroke="var(--neg)" stroke-width="3" stroke-linecap="round" stroke-dasharray="7 5"/>
    ${pontos}${hits}${rotulosHTML}</svg>`;
}
const chartLegend=`<div class="chart-legend" aria-hidden="true"><span><i class="lg-rec"></i>Receitas</span><span><i class="lg-des"></i>Despesas</span></div>`;
function evolucaoCardHTML(){
  const {faixas,rec,des,saldo}=evolucaoFaixas();
  const sel=evoSelFaixa(faixas);
  const rotulo=f=>`${f[0]}–${f[1]}`;
  return `<section class="card chart-card" aria-label="Gráfico de evolução de lançamentos">
    ${chartLegend}
    ${evolucaoSVG({rotulos:faixas.map(rotulo),rec,des,sel,W:340,H:232,esq:44,dir:30,topo:20,base:196,
      acao:"evo-faixa",
      aria:i=>`${rotulo(faixas[i])}: receitas ${money(rec[i])}, despesas ${money(des[i])}, saldo previsto até aqui ${money(saldo[i],true)}`})}
    <div class="chart-foot">${evolucaoFootHTML(rotulo(faixas[sel]),rec[sel],des[sel],saldo[sel],"Saldo previsto")}</div>
  </section>`;
}
/* Últimas despesas: efetivadas até hoje, atravessando meses, da
   mais recente pra mais antiga (pendente futura mora em Próximos
   compromissos e aparece na página completa). Quantidade do
   config (5/10/15/20), persistida no estado. */
function ultimasDespesas(qtd=state.ultimasDespesasQtd){
  const hoje=todayISO();
  return sortByDateDesc(state.movements
    .filter(m=>m.type==="despesa"&&m.status==="efetivada"&&m.date<=hoje))
    .slice(0,qtd);
}
function ultimasDespesasHTML(){
  const lista=ultimasDespesas();
  if(!lista.length) return ""; /* sem despesa, o campo some (v0.35.0) */
  return `<section class="card campo-lista" aria-label="Últimas despesas">
    ${lista.map((m,i)=>rowHTML(m,false,i)).join("")}
  </section>`;
}
const campoBackHead=(titulo,extra="")=>`<div class="campo-full-head">
    <button class="back-btn" data-action="campo-back" aria-label="Voltar">${icon("chevron-left")}</button>
    <h1>${titulo}</h1>${extra}</div>`;
function grupoMesDiaHTML(lista,totalFn){
  const meses={};
  lista.forEach(m=>{ const mk=m.date.slice(0,7);
    (meses[mk]=meses[mk]||[]).push(m); });
  return Object.keys(meses).sort().reverse().map(mk=>{
    const doMes=sortByDateDesc(meses[mk]);
    const dias={};
    doMes.forEach(m=>{(dias[m.date]=dias[m.date]||[]).push(m);});
    return `<div class="month-group">
      <div class="month-group-head"><h2>${esc(monthLabel(mk).replace(/^./,c=>c.toUpperCase()))}</h2>
      ${totalFn(doMes)}</div>
      ${Object.keys(dias).sort().reverse().map(day=>`
        <div class="day-head"><span class="day-pill">${esc(fmtDayPill(day))}</span></div>
        <section class="card campo-lista">${dias[day].map((m,i)=>rowHTML(m,true,i)).join("")}</section>`).join("")}
    </div>`;
  }).join("");
}
function screenCampoOrcamentos(){
  const t=totals();
  return `${campoBackHead("Orçamentos",
    `<button type="button" class="ghost-btn campo-planejar-head" data-action="go" data-screen="plano">Planejamento</button>`)}
  <div class="plan-expand-list">
  ${state.divisions.map((d,i)=>orcMiniHTML(d,i,t.receitasPrev)).join("")}
  </div>
  <div class="sr-only" aria-live="polite" id="orcLive"></div>`;
}
/* Conjunto único dos Próximos compromissos (prévia da Início e full
   page contam a mesma verdade): união dos atrasados (atravessam
   meses, mesma verdade do sino e do aviso) com os pendentes de mês
   até o navegado — inclui pendente anterior sem vencimento e
   transferência anterior, que não são "atrasados" mas seguem
   devendo. Sem isso a prévia dizia "Tudo em dia" com pendente
   antigo escondido. */
function compromissosPendentes(){
  const hoje=todayISO();
  const ateMes=state.movements.filter(m=>m.status==="pendente"
    &&String(m.date).slice(0,7)<=ui.month);
  const atrasados=state.movements.filter(m=>m.status==="pendente"&&!m.noDue&&m.date<hoje);
  return sortMovs([...new Map(
    [...atrasados,...ateMes].map(m=>[m.id,m])).values()],ui.sortCompromissos);
}
function screenCampoProximos(){
  const hoje=todayISO();
  const pendentes=compromissosPendentes();
  /* Full page agrupa por urgência (auditoria v0.39.0): é o que ela
     pode fazer que a prévia não faz. Ordenar segue valendo dentro
     de cada grupo. Contador no eyebrow: número que muda decisão. */
  const grupos=[
    ["Atrasados","atrasados",pendentes.filter(m=>!m.noDue&&m.date<hoje)],
    ["Hoje","hoje",pendentes.filter(m=>!m.noDue&&m.date===hoje)],
    ["Próximos","proximos",pendentes.filter(m=>m.noDue||m.date>hoje)]].filter(g=>g[2].length);
  return `${campoBackHead("Próximos compromissos",
    `<button class="sort-btn" data-action="sort-open" data-v="compromissos" aria-label="Ordenar compromissos" data-tip="Ordenar">${icon("arrow-up-down")}</button>`)}
  ${pendentes.length?grupos.map(([nome,slug,lista])=>`
    <h2 class="eyebrow grupo-eyebrow" data-grupo="${slug}">${nome} <span class="sec-count" role="img" aria-label="${lista.length} ${nome.toLowerCase()}">${lista.length}</span></h2>
    <section class="card campo-lista">${lista.map((m,i)=>rowHTML(m,true,i)).join("")}</section>`).join("")
    :`<section class="card campo-lista">${emptyState({icone:"check",verde:true,titulo:"Tudo em dia",
        linha:"Nada pendente por aqui."})}</section>`}`;
}
function screenCampoDespesas(){
  const todas=state.movements.filter(m=>m.type==="despesa");
  /* Quantidade da prévia mora aqui (auditoria v0.39.0): ajuste raro
     fica onde a lista completa está, não como engrenagem sem rótulo
     no cabeçalho da Início. Select ancorado da biblioteca. */
  selRegistry.ultimasQtd={label:"Mostrar",title:"Mostrar na Início",searchable:false,
    createLabel:"",createAction:"",change:"ultimas-qtd",popWidth:232,
    options:[5,10,15,20].map(n=>({value:String(n),label:`${n} lançamentos`,meta:""}))};
  return `${campoBackHead("Despesas",
    `<button type="button" class="ghost-btn campo-qtd" data-action="sel-open" data-id="ultimasQtd"
      aria-label="Mostrar na Início: ${state.ultimasDespesasQtd} lançamentos" aria-haspopup="listbox"
      aria-expanded="false">Mostrar ${state.ultimasDespesasQtd}</button>
     <input type="hidden" id="ultimasQtd" value="${state.ultimasDespesasQtd}">`)}
  ${todas.length?grupoMesDiaHTML(todas,lista=>{
      /* J-06: total declara o que soma — efetivadas e pendentes
         separados, nunca um número único misturando sem dizer. */
      const efet=sum(lista.filter(m=>m.status==="efetivada"),m=>m.amount);
      const pend=sum(lista.filter(m=>m.status!=="efetivada"),m=>m.amount);
      return `<b class="neg">${money(-efet,true)}</b>${pend?`<span class="month-group-pend">+${money(pend)} pendentes</span>`:""}`;
    })
    :`<section class="card campo-lista">${emptyState({icone:"wallet",titulo:"Nenhuma despesa ainda",
        linha:"Quando você registrar uma despesa, ela aparece aqui."})}</section>`}`;
}
function screenCampoEvolucao(){
  const {dias,rec,des,saldo}=evolucaoDias();
  const dia=evoSelDia(dias), sel=dia-1;
  const mesCurto=monthLabel(ui.month).split(" de ")[0].slice(0,3);
  const rotulos=rec.map((v,i)=>{
    const d=i+1;
    return (d===1||d%5===1||d===dias)?String(d).padStart(2,"0"):null;
  });
  return `<div class="land-wrap"><div class="land-inner">
    <div class="land-head">
      <button class="back-btn" data-action="campo-back" aria-label="Voltar">${icon("chevron-left")}</button>
      <div><h1>Evolução de lançamentos</h1>
      <span class="land-sub">${esc(monthLabel(ui.month).replace(/^./,c=>c.toUpperCase()))} · por dia</span></div>
      ${chartLegend}
      <span class="land-rotate">${icon("rotate-cw")}Vire o aparelho para ver maior</span>
      <button class="back-btn land-close" data-action="campo-back" aria-label="Fechar">${icon("x")}</button>
    </div>
    <div class="land-chart">${evolucaoSVG({rotulos,rec,des,sel,W:780,H:300,esq:52,dir:20,topo:18,base:262,
      acao:"evo-dia",
      aria:i=>`${i+1} de ${mesCurto}: receitas ${money(rec[i])}, despesas ${money(des[i])}, saldo previsto até aqui ${money(saldo[i],true)}`})}</div>
    <div class="chart-foot land-foot">${evolucaoFootHTML(`${dia} ${mesCurto}`,rec[sel],des[sel],saldo[sel],"Saldo previsto")}</div>
  </div></div>`;
}
const CAMPO_SCREENS=["campo-orcamentos","campo-evolucao","campo-despesas",
  "campo-proximos","plano-expand"];
let campoExitTimer=null;
function cancelCampoExit(){
  if(campoExitTimer){ clearTimeout(campoExitTimer); campoExitTimer=null; }
  const el=$("#screen");
  if(el){ el.classList.remove("fullpage-out"); el.inert=false; }
}
function openCampo(campo,origem="inicio"){
  cancelCampoExit();
  ui.campoOrigem=origem; /* voltar retorna pra tela que abriu (Início ou Relatório) */
  ui.campoScroll=window.scrollY||0; /* voltar restaura onde ele estava */
  /* voltar/Esc da full page devolve o foco à ação texto que abriu;
     tocar num cartão do expand troca o destino pra pilha (orc-pick) */
  ui.campoFocusReturn=`[data-action="campo-open"][data-v="${campo}"]`;
  ui.screen=campo;
  window.scrollTo(0,0); render();
  backStack.open("campo",closeCampo);
}
/* Restaura a rolagem da tela de origem ao voltar da full page;
   segundo passe no próximo frame porque foco/ancoragem do
   navegador pode mexer a posição logo depois do render. */
function restoreScroll(y){
  /* instant: o smooth do html animaria a volta inteira */
  window.scrollTo({top:y||0,behavior:"instant"});
  requestAnimationFrame(()=>window.scrollTo({top:y||0,behavior:"instant"}));
}
function closeCampo(){
  if(campoExitTimer) return; /* saída de 140ms já em curso: não empilha */
  const finish=()=>{
    campoExitTimer=null;
    const el=$("#screen");
    if(el){ el.classList.remove("fullpage-out"); el.inert=false; }
    if(!CAMPO_SCREENS.includes(ui.screen)) return;
    ui.screen=ui.campoOrigem||"inicio"; ui.campoOrigem=null;
    render();
    restoreScroll(ui.campoScroll||0);
    if(ui.campoFocusReturn){
      const sel=ui.campoFocusReturn; ui.campoFocusReturn=null;
      const el=document.querySelector(sel);
      if(el&&el.focus) el.focus({preventScroll:true});
    }
  };
  const el=$("#screen");
  const reduz=window.matchMedia
    &&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!CAMPO_SCREENS.includes(ui.screen)||!el||reduz){ finish(); return; }
  /* J-23: full page sai nos 140ms de folha/menu da biblioteca,
     sem deslocamento; inerte durante a saída pra toque/voltar
     repetido não agir numa tela que já está indo embora. A camada
     já saiu da pilha (dismiss/pop), então o próximo voltar segue
     a invariante das entradas velhas. */
  el.classList.remove("screen-in");
  el.classList.add("fullpage-out");
  el.inert=true;
  campoExitTimer=setTimeout(finish,140);
}
function campoBack(){
  if(!backStack.dismiss("campo")) closeCampo();
}
/* Rede de segurança: tela com origem mas sem camada na pilha
   (não deveria acontecer no fluxo normal) volta pra origem em vez
   de prender o usuário. */
function backFallbackScreen(){
  if(ui.screen==="plano-expand"){ ui.screen="plano"; render(); return true; }
  if(CAMPO_SCREENS.includes(ui.screen)){ closeCampo(); return true; }
  if(ui.screen==="perfil-detalhe"){ ui.screen="perfil"; render(); return true; }
  if(ui.screen==="perfil"){ ui.screen=ui.prevScreen||"inicio"; render(); return true; }
  if(ui.screen==="divisao"){ ui.screen="inicio"; render(); return true; }
  if(ui.screen==="plano"&&ui.planoFrom==="consulta"){
    ui.planoFrom=null; ui.screen="divisao"; render(); return true; }
  if(ui.screen==="plano"&&ui.planoFrom==="campo-orcamentos"){
    ui.planoFrom=null; ui.screen="campo-orcamentos"; render(); return true; }
  return false;
}

function screenInicio(){
  const t=totals();
  /* prévia = mesmo conjunto da full page (atrasados de qualquer mês
     + pendentes do mês): contador, lista e vazio não mentem */
  const pendentes=compromissosPendentes();
  const ultimasHTML=ultimasDespesasHTML();
  return `
  ${heroVisao(t)}
  <section class="prompt-box" aria-label="Prompt Box">
    <input id="quickInput" type="text" autocomplete="off" enterkeyhint="send"
      placeholder="${window.innerWidth<=340?"Descrição e valor":"Descrição e valor — ex.: pizza 50"}" aria-label="Descrição do lançamento">
    <button class="prompt-send" id="quickSend" data-action="prompt-send" aria-label="Confirmar">${icon("check")}</button>
  </section>
  ${campoHead("Orçamentos","campo-orcamentos")}
  ${orcStackHTML(t.receitasPrev)}
  ${campoHead("Evolução de lançamentos","campo-evolucao")}
  ${evolucaoCardHTML()}
  ${campoHead("Próximos compromissos","campo-proximos",
    pendentes.length?{contador:pendentes.length,
      contadorLabel:`${pendentes.length} pendente${pendentes.length>1?"s":""}`}:{})}
  <section class="card campo-lista">
    ${pendentes.length?pendentes.slice(0,5).map((m,i)=>rowHTML(m,true,i)).join("")
      :emptyState({icone:"check",verde:true,titulo:"Tudo em dia",
        linha:state.movements.length
          ?"Nada pendente por aqui."
          :"Comece registrando uma despesa ou receita no campo acima."})}
  </section>
  ${ultimasHTML?`${campoHead("Últimas despesas","campo-despesas")}
  ${ultimasHTML}`:""}`;
}
function openCatEdit(id){
  const c=id?state.categories.find(x=>x.id===id):null;
  if(id&&!c) return;
  ui.catEditId=id||null; ui.catIcon=c?guessCatIcon(c):"tag";
  const n=c?state.movements.filter(m=>m.categoryId===id).length:0;
  openSheet(`<h2>${c?"Editar categoria":"Nova categoria"}</h2>
    <div class="field"><label>Nome</label><input id="catName" value="${c?esc(c.name):""}" placeholder="Ex.: Distribuidora"></div>
    <div class="field"><label>Ícone</label>
      <div class="icon-grid">${CAT_ICONS.map(k=>
        `<button class="icon-pick ${k===ui.catIcon?"on":""}" data-action="cat-icon" data-id="${k}" aria-label="Ícone ${k}">${icon(k)}</button>`).join("")}</div></div>
    ${selField({icone:"chart-pie",label:"Desconta da divisão",id:"catDivision",variant:"field",
      options:state.divisions.map(d=>[d.id,d.name,divMeta(d),divColor(d)]),
      value:c?c.divisionId:(state.divisions[0]||{}).id})}
    ${c?`<div class="plan-cat-move"><span>Ordem na lista</span>
      <button type="button" class="plan-step" data-action="cat-move" data-id="${c.id}" data-delta="-1"
        aria-label="Mover ${esc(c.name)} para cima" ${state.categories[0]&&state.categories[0].id===c.id?"disabled":""}>${icon("chevron-up")}</button>
      <button type="button" class="plan-step" data-action="cat-move" data-id="${c.id}" data-delta="1"
        aria-label="Mover ${esc(c.name)} para baixo" ${state.categories[state.categories.length-1]&&state.categories[state.categories.length-1].id===c.id?"disabled":""}>${icon("chevron-down")}</button></div>`:""}
    <button class="primary" data-action="cat-save">${c?"Salvar":"Criar categoria"}</button>
    ${c?`<button class="danger-btn" data-action="cat-delete" style="width:100%;margin-top:8px">Excluir categoria</button>
    <p class="small center">${n?`${n} lançamento${n>1?"s":""} nesta categoria. Excluir não apaga o histórico: eles continuam no extrato como "Sem categoria".`:""}</p>`:""}`);
}

function screenExtrato(){
  /* Escopo da busca (v0.48.0, decisão dele): a busca segue no mês
     navegado; vazia, oferece ampliar pra todos os meses — aí o
     token removível "Todos os meses" mora junto dos filtros e os
     resultados agrupam por mês/ano. "ate-mes" é o destino do
     Previsto do cartão: pendentes até o mês navegado (atrasadas
     anteriores incluídas, mesma verdade do número). Limpar o
     token ou a busca volta pro mês navegado. */
  const escopo=ui.extratoEscopo;
  const base=escopo==="todos"?state.movements
    :escopo==="ate-mes"?state.movements.filter(m=>
      String(m.date).slice(0,7)<=ui.month)
    :monthMovs();
  let mm=sortMovs(base,ui.sortExtrato).filter(matchFilters);
  if(ui.query){ const q=normText(ui.query.trim());
    mm=mm.filter(m=>normText(m.desc+" "+catName(m.categoryId)+" "+divName(m.divisionId)).includes(q)); }
  const byValue=ui.sortExtrato.startsWith("valor");
  const hasFilter=Object.keys(ui.filters).length>0;
  /* Saldo corrido só sem filtro ou com filtro de UMA conta
     (default recomendado): categoria/divisão/tipo/status/data/
     busca, escopo ampliado e ordenação por valor escondem a linha
     — número filtrado ou fora de ordem fingiria saldo. */
  const fConta=ui.filters.conta;
  const contaId=fConta&&fConta.op==="is"&&fConta.values.length===1
    ? fConta.values[0] : null;
  const mostrarSaldo=!ui.query&&!byValue&&!escopo
    &&(!hasFilter||(contaId&&Object.keys(ui.filters).length===1));
  const saldos=mostrarSaldo?extratoSaldos(ui.month,contaId):null;
  const total=sum(mm,m=>m.type==="receita"?m.amount:(m.type==="despesa"?-m.amount:0));
  const vazio=ui.query&&escopo!=="todos"
    ? emptyState({icone:"search",titulo:"Nada por aqui",
        linha:`Nenhum lançamento com “${esc(ui.query)}” neste mês.`,
        botao:{texto:"Buscar em todos os meses",acao:"search-all"},
        botao2:{texto:"Limpar busca",acao:"search-clear",cinza:true}})
    : ui.query
    ? emptyState({icone:"search",titulo:"Nada por aqui",
        linha:`Nenhum lançamento com “${esc(ui.query)}” em nenhum mês. Confira a escrita ou limpe a busca.`,
        botao:{texto:"Limpar busca",acao:"search-clear",cinza:true}})
    : hasFilter
    ? emptyState({icone:"list",titulo:"Nada com esse filtro",
        linha:escopo?"Nenhum lançamento assim no escopo escolhido."
          :"Nenhum lançamento assim neste mês.",
        botao:{texto:"Limpar filtros",acao:"filter-clear",cinza:true}})
    : emptyState({icone:"list",titulo:"Nada neste mês",
        linha:"Nenhum lançamento por aqui ainda."});
  const diaHTML=(day,lista)=>{
    /* Total do dia declara o que soma (auditoria v0.39.0, copiando
       o cabeçalho de mês de Despesas): efetivado é o número,
       pendente vai separado — dia só de pendentes não mostra
       R$ 0,00 enganoso com linhas de valor embaixo. */
    const sinal=m=>m.type==="receita"?m.amount:(m.type==="despesa"?-m.amount:0);
    const dayTotal=sum(lista.filter(m=>m.status==="efetivada"),sinal);
    const dayPend=sum(lista.filter(m=>m.status!=="efetivada"),sinal);
    const dayPendQtd=lista.filter(m=>m.status!=="efetivada").length;
    const temEfet=lista.some(m=>m.status==="efetivada");
    /* v0.43.0 corpo reorganizado (protótipo aprovado): pílula
       larga do dia com total discreto sem R$ repetido (exato no
       title), timeline vertical ligando ícone circular e ponto
       do saldo. Sem cartão, sem resumo no topo — cabeçalho,
       mês, busca e filtros como estavam. */
    const totalHTML=(temEfet?`<span class="ext-dia-total" title="${money(dayTotal,true)}">${moneySemRS(dayTotal,true)}</span>`:"")
      +(dayPend?`<span class="ext-dia-pend" title="${money(dayPend,true)} pendente${dayPendQtd===1?"":"s"}">${moneySemRS(dayPend,true)} pendente${dayPendQtd===1?"":"s"}</span>`:"");
    const [dnum,wd]=fmtDayPill(day).split(" · ");
    return `<div class="ext-dia">
      <div class="ext-dia-pill"><b>${dnum}</b><span class="ext-dia-wd">· ${wd.charAt(0).toLowerCase()+wd.slice(1)}</span>${totalHTML?`<span class="ext-dia-tots">${totalHTML}</span>`:""}</div>
      <div class="ext-tl">${lista.map((m,i)=>
        `<div class="extrato-item">${rowHTML(m,false,i,true)}${saldos?saldoLinhaHTML(saldos.get(m.id)):""}</div>`).join("")}</div>
    </div>`;
  };
  const diasHTML=lista=>{
    const groups={}; lista.forEach(m=>{(groups[m.date]=groups[m.date]||[]).push(m);});
    const dayKeys=Object.keys(groups).sort();
    if(ui.sortExtrato==="data-desc") dayKeys.reverse();
    return dayKeys.map(day=>diaHTML(day,groups[day])).join("");
  };
  let corpo;
  if(!mm.length) corpo=vazio;
  else if(escopo){
    /* agrupado por mês/ano; dentro, dias (ou valor, se ordenado) */
    const meses={}; mm.forEach(m=>{const mk=m.date.slice(0,7);
      (meses[mk]=meses[mk]||[]).push(m);});
    const monthKeys=Object.keys(meses).sort();
    if(ui.sortExtrato!=="data-asc") monthKeys.reverse();
    corpo=monthKeys.map(mk=>`<div class="month-group">
      <div class="month-group-head"><h2>${esc(monthLabel(mk).replace(/^./,c=>c.toUpperCase()))}</h2></div>
      ${byValue?`<div class="ext-tl ext-tl-valor">${meses[mk].map((m,i)=>
        `<div class="extrato-item">${rowHTML(m,false,i,true)}</div>`).join("")}</div>`
        :diasHTML(meses[mk])}
    </div>`).join("");
  }
  else if(byValue)
    corpo=`<div class="ext-tl ext-tl-valor">${mm.map((m,i)=>
      `<div class="extrato-item">${rowHTML(m,false,i,true)}</div>`).join("")}</div>`;
  else corpo=diasHTML(mm);
  return `${monthBar("Extrato")}
  <div class="search-row">
    <div class="search">${icon("search")}<input id="searchInput" placeholder="${window.innerWidth<=340?"Buscar":escopo==="todos"?"Buscar em todos os meses":escopo==="ate-mes"?`Buscar até ${monthLabel(ui.month)}`:"Buscar neste mês"}"
      value="${esc(ui.query)}" autocomplete="off" enterkeyhint="search">
      <button class="search-clear ${ui.query?"visivel":""}" data-action="search-clear" aria-label="Limpar busca">${icon("x")}</button>
      <button class="filter-in-search ${hasFilter?"on":""}" data-action="filter-open" aria-haspopup="menu" aria-expanded="false" aria-label="Filtrar" data-tip="Filtrar">${icon("list-filter")}${hasFilter?`<span class="filter-count">${Object.keys(ui.filters).length}</span>`:""}</button></div>
    <button class="sort-pill" data-action="sort-open" data-v="extrato" aria-label="Ordenar" data-tip="Ordenar">${icon("arrow-up-down")}</button>
  </div>
  ${filterBarHTML()}
  ${(hasFilter||escopo)&&mm.length?`<div class="filter-summary"><span>${mm.length} lançamento${mm.length===1?"":"s"}</span><span>total ${hasFilter&&escopo==="ate-mes"?`do filtro até ${monthLabel(ui.month)}`:hasFilter&&escopo==="todos"?"do filtro em todos os meses":hasFilter?"do filtro":escopo==="todos"?"da busca":`até ${monthLabel(ui.month)}`} <b>${money(total,true)}</b></span></div>`:""}
  ${corpo}`;
}
/* Planejamento — pilha de cartões (desenho dele, 2026-12-23;
   mesa de mixagem e slider descartados por ele na mesma noite):
   uma divisão protagonista por vez, próximas espiando atrás,
   arraste na faixa direita com chevrons troca de divisão, expand
   lista todas; navegação da pilha e "+ Nova divisão" num painel
   horizontal único abaixo da pilha (v0.48.4, modelo 2 aprovado
   por ele; sem o texto "1 de n", retirado a pedido dele; o único
   + cobalto cheio é o FAB de lançamento).
   Só Percentuais
   (v0.45.0, anotação dele): sem info, sem método alternativo.
   Última divisão é a restante, fecha 100%; quem edita manda e
   as outras manuais cedem da última manual pra primeira. Sem
   Aplicar: edição vale na hora, com Desfazer. */
function normalizeDivisionPercents(){
  const divs = state.divisions;
  if(!Array.isArray(divs)||!divs.length) return false;
  const before = divs.map(d=>d.percent).join(",");
  if(divs.length===1){ divs[0].percent = 100; }
  else{
    const last = divs.length-1;
    for(let j=0;j<last;j++)
      divs[j].percent = Math.max(0,Math.min(100,Math.round(Number(divs[j].percent)||0)));
    let sum = 0;
    for(let j=0;j<last;j++) sum += divs[j].percent;
    if(sum>100){
      let excess = sum-100;
      for(let j=last-1;j>=0&&excess>0;j--){
        const take = Math.min(divs[j].percent,excess);
        divs[j].percent -= take; excess -= take;
      }
      sum = 100;
    }
    divs[last].percent = 100-sum;
  }
  return divs.map(d=>d.percent).join(",") !== before;
}
function setDivisionPercent(id, value){
  const divs = state.divisions, n = divs.length;
  const i = divs.findIndex(d=>d.id===id);
  if(i<0 || n<2 || i===n-1) return false; /* restante travada */
  divs[i].percent = Math.max(0,Math.min(100,Math.round(Number(value)||0)));
  let excess = 0;
  for(let j=0;j<n-1;j++) excess += divs[j].percent;
  excess -= 100;
  for(let j=n-2;j>=0&&excess>0;j--){
    if(j===i) continue;
    const take = Math.min(divs[j].percent,excess);
    divs[j].percent -= take; excess -= take;
  }
  let sum = 0;
  for(let j=0;j<n-1;j++) sum += divs[j].percent;
  divs[n-1].percent = 100-sum;
  save();
  return true;
}
/* Validação sem destruir o plano: texto inválido não vira clamp
   silencioso (antes "-20" virava 0 e jogava 50% pra restante). */
function validarPercentual(raw){
  const txt=String(raw??"").trim().replace(/%$/,"").trim().replace(",",".");
  if(!txt) return null;
  const v=Number(txt);
  if(!Number.isFinite(v)||v<0||v>100) return null;
  return Math.round(v);
}
/* Valor do cartão da pilha: acima de 5 dígitos abrevia (mil/mi)
   pra não invadir a faixa de arraste nem expulsar o +; exato segue
   no aria-label/title e na folha. Oculto mascara igual. */
function moneyPlano(cents, limiar=10000000, decMil=2){
  if(state.hide) return "R$ ••••";
  const abs=Math.abs(cents);
  if(abs<limiar){
    /* inteiro sem centavos: "R$ 500" cabe onde "R$ 500,00" truncava */
    if(cents%100===0)
      return `${cents<0?"−":""}R$ ${(abs/100).toLocaleString("pt-BR")}`;
    return money(cents);
  }
  const [v,un]=abs>=100000000?[abs/100000000,"mi"]:[abs/100000,"mil"];
  const txt=v.toLocaleString("pt-BR",{minimumFractionDigits:0,
    maximumFractionDigits:un==="mil"?decMil:2});
  return `${cents<0?"−":""}R$ ${txt} ${un}`;
}
/* Quem zera se esta divisão subir pro alvo: restante absorve
   primeiro, depois as manuais cedem em ordem reversa. */
function divisoesQueZeram(id, alvo){
  const divs=state.divisions, n=divs.length;
  const i=divs.findIndex(d=>d.id===id);
  if(i<0||i===n-1) return [];
  let falta=Math.max(0,Math.min(100,Math.round(alvo)))-divs[i].percent;
  if(falta<=0) return [];
  const zeradas=[];
  const restante=divs[n-1];
  if(falta>=restante.percent&&restante.percent>0) zeradas.push(restante.name);
  falta-=Math.min(falta,restante.percent);
  for(let j=n-2;j>=0&&falta>0;j--){
    if(j===i) continue;
    if(falta>=divs[j].percent&&divs[j].percent>0) zeradas.push(divs[j].name);
    falta-=Math.min(falta,divs[j].percent);
  }
  return zeradas;
}
/* Destino do arraste da pilha: limiar ou flick troca; nas pontas
   para (sem ciclo), pra restante ser o fim claro do plano. */
function pilhaDestino(atual, dy, vel, n){
  const passou=Math.abs(dy)>92||(Math.abs(vel)>0.45&&Math.abs(dy)>26);
  if(!passou) return atual;
  const alvo=dy<0?atual+1:atual-1;
  return Math.max(0,Math.min(n-1,alvo));
}
/* Excesso da transferência sobre o disponível da origem (V-04:
   antes R$ 99.999 viravam limite de −R$ 98.149 sem aviso). */
/* Motion dos atalhos anterior/próxima (pedido dele, print com os
   botões circulados): simula o arraste do dedo na faixa direita.
   O atalho anima um dy virtual de 0 a ∓240px — a mesma distância
   que leva o prog do arraste a ±1 — e cada frame pinta as cartas
   com pilhaPose, a mesma interpolação do gesto. Próxima: frente
   sobe girando leve e a espiada de baixo assume; anterior: frente
   desce e a anterior é revelada por cima, assumindo. */
const PLAN_TROCA_MS=300;
function pilhaEaseOut(t){
  /* cubic-bezier(.22,1,.36,1), o --ease-out do app, resolvido
     numericamente pra animação em JS seguir a mesma curva */
  if(t<=0) return 0;
  if(t>=1) return 1;
  let lo=0, hi=1, u=t;
  for(let i=0;i<24;i++){
    u=(lo+hi)/2;
    const x=3*(1-u)*(1-u)*u*0.22+3*(1-u)*u*u*0.36+u*u*u;
    if(x<t) lo=u; else hi=u;
  }
  return 3*(1-u)*u*u+u*u*u;
}
function pilhaTrocaDy(dir, t){
  /* dir +1 próxima: dy negativo (dedo sobe); -1 anterior: dy
     positivo (dedo desce). 240px = prog ±1 na pintura do gesto. */
  return -dir*240*pilhaEaseOut(t)+0;
}
function pilhaPose(delta, prog, eff){
  prog=Math.max(-1,Math.min(1,prog));
  const suave=x=>{ x=Math.max(0,Math.min(1,x)); return x*x*(3-2*x); };
  if(delta===0){
    const a=Math.abs(prog);
    return {transform:`translateY(${eff}px) rotate(${eff*0.012}deg) scale(${1-a*0.03})`,
      /* some só no finzinho da saída, pra troca assentar sem pop */
      opacity:a>0.82?1-(a-0.82)/0.18*0.85:1, inner:1, peek:0, z:30};
  }
  if(delta===1){
    if(prog>=0){
      const inner=suave((prog-0.30)/0.55);
      return {transform:`translateY(${28-28*prog}px) scale(${0.955+0.045*prog})`,
        opacity:0.85+0.15*prog, inner, peek:1-inner, z:20};
    }
    const q=-prog; /* anterior assumindo: esta recua pra atras-2 */
    return {transform:`translateY(${28+24*q}px) scale(${0.955-0.04*q})`,
      opacity:0.85-0.30*q, inner:0, peek:1, z:20};
  }
  if(delta===2){
    const p=Math.max(0,prog);
    return {transform:`translateY(${52-24*p}px) scale(${0.915+0.04*p})`,
      opacity:0.55+0.30*p, inner:0, peek:1, z:10};
  }
  if(delta===-1){
    const q=Math.max(0,-prog); /* revelada por cima ao descer */
    const inner=suave((q-0.25)/0.55);
    return {transform:`translateY(${-16+16*q}px) scale(${0.97+0.03*q})`,
      opacity:q, inner, peek:1-inner, z:25};
  }
  if(delta>=3)
    return {transform:"translateY(52px) scale(0.915)", opacity:0.55,
      inner:0, peek:1, z:10};
  return {transform:"translateY(-16px) scale(0.97)", opacity:0,
    inner:0, peek:1, z:5};
}
/* Pinta a pilha pra um dy de dedo (real ou virtual do atalho):
   resistência nas pontas, prog ±1 em 240px, conteúdo da carta que
   assume entra enquanto a espiada dela sai. */
function planPintarPilha(stack, atual, dy){
  const n=state.divisions.length;
  const ponta=(atual===0&&dy>0)||(atual===n-1&&dy<0);
  const eff=ponta?dy*0.32:dy;
  const prog=Math.max(-1,Math.min(1,-eff/240));
  [...stack.querySelectorAll("[data-plan-card]")].forEach((card,i)=>{
    const pose=pilhaPose(i-atual,prog,eff);
    card.style.transform=pose.transform;
    card.style.opacity=String(pose.opacity);
    card.style.zIndex=pose.z;
    const inner=card.querySelector(".plan-card-inner");
    if(inner){
      inner.style.visibility=pose.inner>0?"visible":"hidden";
      inner.style.opacity=String(pose.inner);
    }
    const peek=card.querySelector(".plan-peek");
    if(peek){
      peek.style.visibility=pose.peek>0?"visible":"hidden";
      peek.style.opacity=String(pose.peek);
    }
  });
  stack.classList.toggle("drag-up",dy<-8);
  stack.classList.toggle("drag-down",dy>8);
  return prog;
}
function planLimparPilha(stack){
  stack.querySelectorAll("[data-plan-card]").forEach(card=>{
    card.style.transform=""; card.style.opacity=""; card.style.zIndex="";
    const inner=card.querySelector(".plan-card-inner");
    if(inner){ inner.style.visibility=""; inner.style.opacity=""; }
    const peek=card.querySelector(".plan-peek");
    if(peek){ peek.style.visibility=""; peek.style.opacity=""; }
  });
  stack.classList.remove("dragging","animando-troca","drag-up","drag-down");
}
function transferenciaExcesso(fromId, amount, base){
  const div=state.divisions.find(d=>d.id===fromId);
  if(!div) return amount;
  const livre=divisionCalc(div,base).disponivel;
  return Math.max(0,amount-Math.max(0,livre));
}
/* Uma máquina de pilha, dois campos: Divisões do Planejamento e
   Orçamentos da Início (protótipo aprovado por ele, "Pode aplicar").
   Pose/motion/gesto/atalhos/teclado são os mesmos (pilhaPose,
   planPintarPilha, pilhaTrocaDy); cada contexto guarda índice,
   anúncio, foco, animação e fila próprios. Índices INDEPENDENTES:
   navegar numa pilha não move a outra — a sincronia com o
   Planejamento é o Planejar dentro da consulta do cartão
   (openConsulta/consultaPlanejar), que assenta a pilha de lá
   naquela divisão. */
const PILHA_PLANO={id:"plano",idxKey:"planIdx",announceKey:"planAnnounce",
  focusKey:"planFocus",stackId:"planStack",liveId:"planLive",
  screen:"plano",anim:null,fila:[]};
const PILHA_ORC={id:"orc",idxKey:"orcIdx",announceKey:"orcAnnounce",
  focusKey:"orcFocus",stackId:"orcStack",liveId:"orcLive",
  screen:"inicio",anim:null,fila:[]};
function pilhaIdxAtual(ctx){
  ui[ctx.idxKey]=Math.max(0,Math.min(state.divisions.length-1,ui[ctx.idxKey]||0));
  return ui[ctx.idxKey];
}
function planIdxAtual(){ return pilhaIdxAtual(PILHA_PLANO); }
function orcIdxAtual(){ return pilhaIdxAtual(PILHA_ORC); }
function planAnuncio(d, base){
  const i=state.divisions.findIndex(x=>x.id===d.id);
  const c=divisionCalc(d,base);
  let msg=`${d.name}, ${i+1} de ${state.divisions.length}, ${d.percent}%`;
  if(!state.hide)
    msg+=`, limite ${money(c.limit)}, gasto ${money(c.gasto)}, comprometido ${money(c.comprometido)}, `
      +(c.disponivel>=0?`disponível pra gastar ${money(c.disponivel)}`:`passou ${money(-c.disponivel)}`);
  return msg;
}
function anunciarPilha(ctx,msg){ ui[ctx.announceKey]=msg; }
function anunciarPlano(msg){ anunciarPilha(PILHA_PLANO,msg); }
function anunciarOrc(msg){ anunciarPilha(PILHA_ORC,msg); }
function planMeterHTML(d, base){
  const c=divisionCalc(d,base);
  let spentW=0, commW=0;
  if(state.hide){ /* proporção derivada também mascara */ }
  else if(c.limit>0){
    spentW=Math.min(100,c.gasto/c.limit*100);
    commW=Math.min(100-spentW,c.comprometido/c.limit*100);
  }else if(c.gasto>0) spentW=100;
  /* distinção por cores (pedido dele, print anotado): gasto
     vermelho sólido, comprometido hachurado laranja — a cor
     diz o estado, o ponto ao lado do nome diz a divisão */
  const uso=c.limit>0?(c.gasto+c.comprometido)/c.limit
    :(c.gasto+c.comprometido>0?2:0);
  /* Oculto: nem a classe de estado entra no DOM (atencao/estouro
     contam o uso mesmo com largura zero e valor mascarado). */
  const estado=state.hide?"":c.disponivel<0?" estouro":uso>=0.8?" atencao":" ok";
  return `<div class="plan-meter${estado}" aria-hidden="true"><i class="sp" style="width:${spentW}%"></i><i class="cm" style="width:${commW}%"></i></div>`;
}
function planValuesHTML(d, base, cls=""){
  const c=divisionCalc(d,base);
  const celula=v=>moneyPlano(v);
  /* Oculto: "Passou" e o dessaturado de zero também são estado
     derivado — rótulo neutro Disponível e nenhuma classe zero. */
  const zero=v=>!state.hide&&v===0?" zero":"";
  const disp=c.disponivel<0&&!state.hide
    ? `<div class="plan-cell v-passou"><small>${icon("triangle-alert")}<span>Passou</span></small><b title="${money(-c.disponivel)}">${celula(-c.disponivel)}</b></div>`
    : `<div class="plan-cell v-disponivel${zero(c.disponivel)}"><small>Disponível</small><b title="${money(c.disponivel)}">${celula(c.disponivel)}</b></div>`;
  const limite=`<div class="plan-cell v-limite${zero(c.limit)}"><small>Limite</small><b title="${money(c.limit)}">${moneyPlano(c.limit)}</b></div>`;
  return `<div class="plan-values ${cls}">
    ${limite}
    <div class="plan-cell v-gasto${zero(c.gasto)}"><small>Gasto</small><b title="${money(c.gasto)}">${celula(c.gasto)}</b></div>
    <div class="plan-cell v-comprometido${zero(c.comprometido)}"><small>Comprometido</small><b title="${money(c.comprometido)}">${celula(c.comprometido)}</b></div>
    ${disp}</div>`;
}
function planTransferChipHTML(d){
  const net=transferNet(d.id);
  if(!net) return "";
  return `<button type="button" class="plan-transfer-chip" data-action="plan-transfer-remove" data-id="${d.id}"
    aria-label="Transferência de orçamento ${net>0?"recebida":"enviada"} ${money(Math.abs(net))} neste mês. Toque para remover a última transferência">
    ${icon("arrow-left-right")}Transferência ${net>0?"+":"−"}${moneyPlano(Math.abs(net))}${icon("x")}</button>`;
}
function planCardHTML(d, i, base){
  const atual=planIdxAtual(), delta=i-atual;
  const restante=i===state.divisions.length-1;
  const c=divisionCalc(d,base);
  const frente=delta===0;
  const editando=frente&&ui.planEditId===d.id;
  let ajuste;
  if(restante)
    ajuste=`<div class="plan-pct-row"><span class="plan-pct-big" aria-hidden="true">${d.percent}<small>%</small></span></div>`;
  else if(editando)
    ajuste=`<div class="plan-pct-row"><input class="plan-pct-input" id="planValueInput" inputmode="numeric"
      aria-label="Percentual de ${esc(d.name)}" value="${d.percent}"></div>`;
  else
    ajuste=`<div class="plan-pct-row">
      <button type="button" class="plan-step" data-action="plan-step" data-id="${d.id}" data-delta="-1"
        aria-label="Diminuir ${esc(d.name)} em 1%" ${d.percent<=0?"disabled":""} tabindex="${frente?0:-1}">${icon("minus")}</button>
      <button type="button" class="plan-pct-big" data-action="plan-value-edit" data-id="${d.id}"
        aria-label="${esc(d.name)}, ${d.percent} por cento. Toque para digitar outro percentual"
        tabindex="${frente?0:-1}">${d.percent}<small>%</small></button>
      <button type="button" class="plan-step" data-action="plan-step" data-id="${d.id}" data-delta="1"
        aria-label="Aumentar ${esc(d.name)} em 1%" ${d.percent>=100?"disabled":""} tabindex="${frente?0:-1}">${icon("plus")}</button></div>`;
  const pos=delta===0?"frente":delta===1?"atras-1":delta>=2?"atras-2":"antes";
  return `<article class="plan-card ${pos}${restante?" restante":""}${!state.hide&&c.disponivel<0&&base>0?" over":""}"
      data-plan-card="${d.id}" aria-hidden="${frente?"false":"true"}">
    <div class="plan-card-inner">
      <div class="plan-name-row"><span class="plan-dot" style="background:${divColor(d)}"></span>
        <button type="button" class="plan-name plan-name-edit" data-action="plan-sheet" data-id="${d.id}"
          aria-label="Editar divisão ${esc(d.name)}" tabindex="${frente?0:-1}"><span class="plan-name-text">${esc(d.name)}</span>${restante?`<span class="plan-lock-tag">${icon("lock")}restante</span>`:""}<span class="plan-edit-hint" aria-hidden="true">${icon("chevron-right")}</span></button></div>
      ${ajuste}
      ${planMeterHTML(d,base)}
      ${planValuesHTML(d,base)}
      ${frente?planTransferChipHTML(d):""}
    </div>
    <div class="plan-peek" aria-hidden="true"><span class="plan-dot" style="background:${divColor(d)}"></span>
      <span class="plan-peek-name">${esc(d.name)}</span>
      <span class="plan-peek-pct">${d.percent+"%"}</span></div>
    ${frente?`<div class="plan-drag-strip" data-plan-strip="${d.id}" aria-hidden="true">
      <span class="plan-chev up">${icon("chevron-up")}${icon("chevron-up")}</span>
      <span class="plan-grip"><i></i><i></i><i></i></span>
      <span class="plan-chev down">${icon("chevron-down")}${icon("chevron-down")}</span></div>`:""}
  </article>`;
}
/* Pontinhos do painel em janela deslizante (rodada de correções
   da v0.48.4): no máximo 5 visíveis, e menos quando a largura não
   comporta respiro de 10 nas pontas sem sobreposição — sem teto
   de criação, sem encolher seta/pontinho/gap/fonte, sem scroll,
   quebra, corte ou texto de posição. Capacidade calibrada por
   medição real no Chromium (Nova divisão a 14px mede 143,3 com
   padding 14, 131,3 com padding 8 até 360 e 115,3 com padding 0
   até 340): cabe o maior k≤5 com 44+gapNav+(15k−7)+gapNav+44
   +gapPainel+NovaDivisão ≤ largura do painel menos o padding
   concêntrico de 10+10 (app: padding 20+20, teto 480). Medido:
   3 em 320 e em 361–363, 5 em 390. A janela é contígua, o ativo
   fica sempre visível e ela desliza só o mínimo necessário —
   ativo já visível não recentra; criar/excluir segue o índice
   ativo atual (o início guardado só anda pra incluí-lo). Oculto
   não renderiza; o anúncio "n de m" do aria-live não muda. */
function planDotsCapacidade(largura){
  const vw=largura||window.innerWidth||390;
  const conteudo=Math.min(vw,480)-40-20;
  const gapNav=vw<=360?6:10, gapPainel=vw<=340?6:8;
  const nova=vw<=340?115.3:vw<=360?131.3:143.3;
  let cap=1;
  while(cap<5&&88+2*gapNav+(15*(cap+1)-7)+gapPainel+nova<=conteudo) cap++;
  return cap;
}
function planDotsHTML(atual){
  const n=state.divisions.length;
  const cap=Math.min(n,planDotsCapacidade());
  let inicio=Math.max(0,Math.min(n-cap,ui.planDotsStart||0));
  if(atual<inicio) inicio=atual;
  else if(atual>=inicio+cap) inicio=atual-cap+1;
  ui.planDotsStart=inicio;
  return Array.from({length:cap},(_,j)=>{
    const i=inicio+j;
    return `<i data-plan-dot="${i}" class="${i===atual?"on":""}"></i>`;
  }).join("");
}
function screenPlano(){
  if(normalizeDivisionPercents()) save();
  const t=totals(), base=t.receitasPrev;
  const atual=planIdxAtual();
  const opcoesDiv=state.divisions.map(d=>[d.id,d.name,divMeta(d),divColor(d)]);
  const comChip=!!transferNet((state.divisions[atual]||{}).id);
  return `<div class="screen-head plan-head"><h1>Planejamento</h1></div>
  <div class="sec-head"><h2 class="sec-title">Divisões</h2>
    <button type="button" class="sec-action" data-action="plan-expand" aria-label="Ver mais: Divisões">${verMaisHTML()}</button>
  </div>
  <div class="plan-stack-wrap">
    <div class="plan-stack${atual===0?" at-start":""}${atual===state.divisions.length-1?" at-end":""}${comChip?" com-chip":""}"
      id="planStack" tabindex="0" role="group"
      aria-label="Pilha de divisões. Arraste a faixa direita do cartão, use as setas do teclado ou os botões abaixo para trocar de divisão.">
      ${state.divisions.map((d,i)=>planCardHTML(d,i,base)).join("")}
    </div>
    <div class="plan-panel">
      <div class="plan-panel-nav">
        <button type="button" class="plan-panel-btn" data-action="plan-prev" aria-label="Divisão anterior" ${atual===0?'aria-disabled="true"':""}>${icon("chevron-down")}</button>
        <span class="plan-dots" aria-hidden="true">${planDotsHTML(atual)}</span>
        <button type="button" class="plan-panel-btn" data-action="plan-next" aria-label="Próxima divisão" ${atual===state.divisions.length-1?'aria-disabled="true"':""}>${icon("chevron-up")}</button>
      </div>
      <button type="button" class="plan-add" data-action="plan-add">${icon("plus")}<span>Nova divisão</span></button>
    </div>
  </div>
  <div class="sr-only" aria-live="polite" id="planLive"></div>
  <section class="plan-sec"><h2>Transferir orçamento</h2>
    <div class="plan-two">
      ${selField({icone:"chart-pie",label:"De",id:"btFrom",variant:"field",
        options:opcoesDiv,value:(state.divisions[atual]||state.divisions[0]||{}).id})}
      ${selField({icone:"chart-pie",label:"Para",id:"btTo",variant:"field",
        options:opcoesDiv,
        value:(state.divisions[atual+1]||state.divisions.find((d,i)=>i!==atual)||state.divisions[0]||{}).id})}
    </div>
    <div class="field"><label for="btAmount">Valor</label><input id="btAmount" inputmode="decimal" placeholder="0,00"></div>
    <button class="ghost-btn" data-action="budget-transfer" style="width:100%;min-height:52px">Transferir</button></section>
  <section class="plan-sec"><div class="sec-head plan-sec-head"><h2 class="sec-title">Categorias</h2>
    <button type="button" class="sec-action" data-action="cat-new" aria-label="Nova categoria">+ Nova categoria</button></div>
    <div class="mt" id="catList">${state.categories.map(c=>`<div class="cat-row" data-cat-id="${c.id}">
      <span class="drag-handle" data-drag="${c.id}" aria-label="Arrastar ${esc(c.name)}">${icon("grip-vertical")}</span>
      <button class="cat-main" data-action="cat-edit" data-id="${c.id}">
        <span class="cat-ico" style="--cat-cor:${catColor(c)}">${icon(guessCatIcon(c))}</span>
        <span class="cat-name">${esc(c.name)}</span>
        <span class="cat-chip"><span class="sel-dot" style="background:${divColor(state.divisions.find(d=>d.id===c.divisionId)||{id:c.divisionId})}"></span><span class="cat-chip-name">${esc(divName(c.divisionId))}</span></span>
        <span class="chev">${icon("chevron-right")}</span></button></div>`).join("")}</div>
    </section>`;
}
function screenPlanoExpand(){
  if(normalizeDivisionPercents()) save();
  const t=totals(), base=t.receitasPrev, atual=planIdxAtual();
  return `<div class="campo-full-head">
      <button class="back-btn" data-action="plan-expand-back" aria-label="Voltar">${icon("chevron-left")}</button>
      <h1>Divisões</h1></div>
    <div class="plan-expand-list">
    ${state.divisions.map((d,i)=>{
      const c=divisionCalc(d,base);
      const restante=i===state.divisions.length-1;
      return `<article class="plan-mini${i===atual?" current":""}${!state.hide&&c.disponivel<0&&base>0?" over":""}"
        style="--d:${i*45}ms">
        <button type="button" class="plan-mini-main" data-action="plan-pick" data-id="${d.id}"
          aria-label="${esc(planAnuncio(d,base))}${i===atual?", divisão atual":""}. Toque para voltar para a pilha nesta divisão">
          <span class="plan-mini-top"><span class="plan-dot" style="background:${divColor(d)}"></span>
            <span class="plan-mini-name">${esc(d.name)}</span>
            ${restante?`<span class="plan-lock-tag">${icon("lock")}restante</span>`:""}
            <span class="plan-mini-pct">${d.percent}<small>%</small></span></span>
          ${planMeterHTML(d,base)}
          ${planValuesHTML(d,base)}
        </button>
        <button type="button" class="plan-mini-edit" data-action="plan-sheet" data-from="expand" data-id="${d.id}"
          aria-label="Editar divisão ${esc(d.name)}">${icon("pencil")}</button>
      </article>`;}).join("")}
    </div>
    <div class="sr-only" aria-live="polite" id="planLive"></div>`;
}
/* Orçamentos da Início em pilha (protótipo aprovado): cartão de
   LEITURA 228px — sem −/+, sem lápis, sem + de nova divisão;
   ajustar/criar mora no Planejamento. % protagonista é a fatia
   da divisão (o usado segue no medidor e nos valores). Chip de
   transferência NÃO mora aqui: o
   limite já reflete o líquido (divisionCalc) e remover rastro é
   ação do Planejamento — nenhum rastro curto na leitura. */
function orcCardHTML(d, i, base){
  const atual=orcIdxAtual(), delta=i-atual;
  const restante=i===state.divisions.length-1;
  const c=divisionCalc(d,base);
  const frente=delta===0;
  const protagonista=`<span class="plan-pct-big" aria-hidden="true">${d.percent}<small>%</small></span>`;
  const pos=delta===0?"frente":delta===1?"atras-1":delta>=2?"atras-2":"antes";
  return `<article class="plan-card orc-card ${pos}${restante?" restante":""}${!state.hide&&c.disponivel<0&&base>0?" over":""}"
      data-plan-card="${d.id}" aria-hidden="${frente?"false":"true"}">
    <div class="plan-card-inner">
      <div class="plan-name-row"><span class="plan-dot" style="background:${divColor(d)}"></span>
        <button type="button" class="plan-name orc-name" data-action="orc-consulta" data-id="${d.id}"
          aria-label="Abrir consulta de ${esc(d.name)}: pendentes e já pagos" tabindex="${frente?0:-1}"><span class="plan-name-text">${esc(d.name)}</span></button>
        ${restante?`<span class="plan-lock-tag">${icon("lock")}restante</span>`:""}</div>
      <div class="plan-pct-row">${protagonista}</div>
      ${planMeterHTML(d,base)}
      ${planValuesHTML(d,base)}
      <div class="orc-hint" aria-hidden="true">Pendentes e já pagos ${icon("chevron-right")}</div>
    </div>
    <div class="plan-peek" aria-hidden="true"><span class="plan-dot" style="background:${divColor(d)}"></span>
      <span class="plan-peek-name">${esc(d.name)}</span>
      <span class="plan-peek-pct">${d.percent+"%"}</span></div>
    ${frente?`<div class="plan-drag-strip orc-strip" data-plan-strip="${d.id}" aria-hidden="true">
      <span class="plan-chev up">${icon("chevron-up")}${icon("chevron-up")}</span>
      <span class="plan-grip"><i></i><i></i><i></i></span>
      <span class="plan-chev down">${icon("chevron-down")}${icon("chevron-down")}</span></div>`:""}
  </article>`;
}
function orcStackHTML(base){
  const atual=orcIdxAtual();
  return `<div class="plan-stack-wrap orc-stack-wrap">
    <div class="plan-stack orc-stack${atual===0?" at-start":""}${atual===state.divisions.length-1?" at-end":""}"
      id="orcStack" tabindex="0" role="group"
      aria-label="Pilha de orçamentos. Arraste a faixa direita do cartão, use as setas do teclado ou os botões abaixo para trocar de orçamento. Tocar no cartão abre a consulta da divisão, com pendentes e já pagos.">
      ${state.divisions.map((d,i)=>orcCardHTML(d,i,base)).join("")}
    </div>
    <div class="plan-stack-nav">
      <button type="button" class="plan-nav-btn" data-action="orc-prev" aria-label="Orçamento anterior" ${atual===0?'aria-disabled="true"':""}>${icon("chevron-down")}</button>
      <div class="plan-pos"><span class="plan-dots" aria-hidden="true">${state.divisions.map((d,i)=>`<i class="${i===atual?"on":""}"></i>`).join("")}</span>
      <span class="plan-pos-label">${atual+1} de ${state.divisions.length}</span></div>
      <button type="button" class="plan-nav-btn" data-action="orc-next" aria-label="Próximo orçamento" ${atual===state.divisions.length-1?'aria-disabled="true"':""}>${icon("chevron-up")}</button>
    </div>
  </div>
  <div class="sr-only" aria-live="polite" id="orcLive"></div>`;
}
/* Expand dos Orçamentos: mesma lista do expand das Divisões, sem
   lápis (leitura) — tocar volta pra pilha da Início naquela divisão. */
function orcMiniHTML(d, i, base){
  const atual=orcIdxAtual();
  const c=divisionCalc(d,base);
  const restante=i===state.divisions.length-1;
  return `<article class="plan-mini orc-mini${i===atual?" current":""}${!state.hide&&c.disponivel<0&&base>0?" over":""}"
      style="--d:${i*45}ms">
      <button type="button" class="plan-mini-main" data-action="orc-pick" data-id="${d.id}"
        aria-label="${esc(planAnuncio(d,base))}${i===atual?", orçamento atual":""}. Toque para voltar para a pilha neste orçamento">
        <span class="plan-mini-top"><span class="plan-dot" style="background:${divColor(d)}"></span>
          <span class="plan-mini-name">${esc(d.name)}</span>
          ${restante?`<span class="plan-lock-tag">${icon("lock")}restante</span>`:""}
          <span class="plan-mini-pct">${d.percent}<small>%</small></span></span>
        ${planMeterHTML(d,base)}
        ${planValuesHTML(d,base)}
      </button>
    </article>`;
}
/* Tocar no cartão dos Orçamentos abre a CONSULTA em full page
   (comportamento de antes da pilha, restaurado a pedido dele:
   "a consulta faz falta... clique no cartão de orçamento, abre a
   consulta em full page"). A v0.38.0 levava direto ao
   Planejamento e a lista pendentes/já pagos por divisão tinha
   saído com a lista antiga; aqui ela volta adaptada à identidade
   atual, sem ressuscitar arco/lista. Edição não volta a ficar
   oculta: Planejar visível no cabeçalho da consulta leva ao
   Planejamento assentado na divisão, e voltar de lá retorna à
   consulta (camadas divisao < plano-campo na pilha de voltar);
   voltar da consulta retorna à Início na mesma rolagem, pilha na
   mesma divisão, foco no cartão. */
function openConsulta(id){
  const i=state.divisions.findIndex(d=>d.id===id);
  if(i<0) return;
  ui.orcIdx=i; ui.divisionId=id;
  const y=window.scrollY||0;
  ui.screen="divisao"; window.scrollTo(0,0); render();
  const back=document.querySelector('[data-action="div-back"]');
  if(back) back.focus({preventScroll:true});
  backStack.open("divisao",()=>{
    ui.screen="inicio";
    ui.orcFocus="#orcStack .plan-card.frente .orc-name";
    render(); restoreScroll(y);
  });
}
function consultaPlanejar(){
  const i=state.divisions.findIndex(d=>d.id===ui.divisionId);
  if(i<0) return;
  ui.orcIdx=i; ui.planIdx=i; ui.planEditId=null;
  const y=window.scrollY||0;
  ui.planoFrom="consulta";
  ui.screen="plano"; window.scrollTo(0,0);
  anunciarPlano(planAnuncio(state.divisions[i],totals().receitasPrev));
  ui.planFocus="#planStack";
  render();
  backStack.open("plano-campo",()=>{
    ui.planoFrom=null; ui.screen="divisao";
    render(); restoreScroll(y);
    const b=document.querySelector('[data-action="consulta-planejar"]');
    if(b) b.focus({preventScroll:true});
  });
}
/* Consulta da divisão no mês navegado, como a tela antiga
   (screenDivisao da v0.37.2): só despesas da divisão no mês —
   transferência não entra (não é gasto da divisão; o líquido de
   transferência de orçamento já mora no limite via divisionCalc)
   e categoria sem divisão não entra. Pendentes por vencimento
   crescente com total a pagar, Efetivar direto com Desfazer e
   tocar na linha abre a edição (rowHTML de sempre); já pagos por
   data decrescente, tocar abre a edição. Resumo compacto reusando
   medidor/valores da pilha: % da fatia de protagonista, sem
   repetir número. Oculto mascara valores,
   total e títulos via money(); sem renda/limite zero a consulta
   lista os lançamentos do mesmo jeito. */
function screenDivisao(){
  const div=state.divisions.find(d=>d.id===ui.divisionId)
    ||state.divisions[orcIdxAtual()]||state.divisions[0];
  if(!div) return screenInicio();
  const i=state.divisions.findIndex(d=>d.id===div.id);
  const restante=i===state.divisions.length-1;
  const t=totals(), base=t.receitasPrev, c=divisionCalc(div,base);
  const movs=sortByDateDesc(monthMovs()
    .filter(m=>m.type==="despesa"&&m.divisionId===div.id));
  /* Pendentes = mesmo conjunto do comprometido: despesa pendente
     da divisão com mês até o navegado, atrasada primeiro (data
     crescente), total incluindo a atrasada. Já pagos seguem do mês. */
  const pendentes=state.movements
    .filter(m=>m.type==="despesa"&&m.divisionId===div.id
      &&m.status==="pendente"&&String(m.date).slice(0,7)<=ui.month)
    .map((m,idx)=>({m,idx}))
    .sort((a,b)=>a.m.date.localeCompare(b.m.date)||a.idx-b.idx)
    .map(({m})=>m);
  const pagas=movs.filter(m=>m.status==="efetivada");
  const aPagar=sum(pendentes,m=>m.amount);
  const protagonista=`<span class="plan-pct-big" aria-hidden="true">${div.percent}<small>%</small></span>`;
  return `<div class="campo-full-head consulta-head">
      <button class="back-btn" data-action="div-back" aria-label="Voltar">${icon("chevron-left")}</button>
      <h1><span class="plan-dot" style="background:${divColor(div)}"></span><span class="consulta-titulo"><span class="consulta-nome">${esc(div.name)}</span>${
        restante?`<span class="plan-lock-tag">${icon("lock")}restante</span>`:""}</span></h1>
      <button type="button" class="ghost-btn consulta-planejar" data-action="consulta-planejar">Planejamento</button>
    </div>
  <section class="card consulta-resumo" aria-label="Resumo de ${esc(div.name)}">
    <div class="plan-pct-row">${protagonista}</div>
    ${planMeterHTML(div,base)}
    ${planValuesHTML(div,base)}
  </section>
  <section class="card consulta-sec"><h2>Pendentes${pendentes.length?` · ${money(aPagar)}`:""}</h2>
    <div class="mt">${pendentes.length?pendentes.map((m,idx)=>rowHTML(m,true,idx)).join("")
      :emptyState({icone:"check",verde:true,titulo:"Tudo em dia",
        linha:`Nada pendente em ${esc(div.name)}.`})}</div>
  </section>
  <section class="card consulta-sec"><h2>Já pagos</h2>
    ${pagas.length?pagas.map((m,idx)=>rowHTML(m,false,idx)).join("")
      :emptyState({icone:"wallet",titulo:"Nada pago ainda",
        linha:"Nenhum pagamento nesta divisão neste mês."})}
  </section>`;
}

/* ===== Aba Relatório (v0.40.0 nasceu Evolução do protótipo das
   4 perguntas; v0.41.0 folha desenhada dele itens 2–3: nome vira
   Relatório, só texto, ícone mantido) =====
   Tabs underline com ícone da biblioteca (Tabs/prototipo-underline:
   trilho com borda inferior, indicador 2px deslizando, ícone +
   rótulo nowrap, conteúdo com fade): v0.41.1 Categorias é a tab
   principal (abre nela; Despesas por categoria e Receitas por
   tipo de renda, rosca + lista), depois Saldo projetado e Ritmo
   de gasto; abaixo das tabs só Vencimentos do mês, sempre
   visível. A cascata antiga foi eliminada inteira. Dados só
   dos lançamentos existentes; transferência fora dos gráficos.
   A seção Evolução de lançamentos da Início é outro componente.
   Agregação pura em evolucaoAbaDados (testável sem DOM). */
function evolucaoAbaDados(month=ui.month, hoje=todayISO()){
  const [y,mo]=month.split("-").map(Number);
  const days=new Date(y,mo,0).getDate();
  const prev=shiftMonth(month,-1);
  const prevDays=new Date(Number(prev.slice(0,4)),Number(prev.slice(5,7)),0).getDate();
  const rel=month<hoje.slice(0,7)?-1:month>hoje.slice(0,7)?1:0;
  /* corte = último dia realizado: hoje no mês atual, mês inteiro no
     passado, nenhum dia no futuro (sem marcador falso de hoje). */
  const corte=rel<0?days:rel>0?0:Number(hoje.slice(8,10));
  const doMes=m=>inMonth(m.date,month)&&(m.type==="receita"||m.type==="despesa");
  const movs=state.movements.filter(doMes);
  const prevMovs=state.movements.filter(m=>inMonth(m.date,prev)
    &&(m.type==="receita"||m.type==="despesa"));
  /* Ponto de partida: sobra anterior ao mês navegado — saldo inicial
     + efetivados de todos os meses anteriores (mesma base do saldo
     do mês). Pendente de mês anterior entra na projeção (v0.48.0:
     atrasada entra em tudo), não no realizado. */
  const inicial=state.initialBalance
    +sum(state.movements.filter(m=>m.status==="efetivada"&&m.date<month+"-01"),
      m=>m.type==="receita"?m.amount:(m.type==="despesa"?-m.amount:0));
  const efNet=Array(days+1).fill(0), pendNet=Array(days+1).fill(0);
  const gastoEfDia=Array(days+1).fill(0), gastoTotDia=Array(days+1).fill(0);
  const pendDia=Array(days+1).fill(false);
  movs.forEach(m=>{
    const d=Number(m.date.slice(8,10));
    const sinal=m.type==="receita"?m.amount:-m.amount;
    if(m.status==="efetivada") efNet[d]+=sinal; else { pendNet[d]+=sinal; pendDia[d]=true; }
    if(m.type==="despesa"){
      gastoTotDia[d]+=m.amount;
      if(m.status==="efetivada") gastoEfDia[d]+=m.amount;
    }
  });
  /* Curva do saldo: realizado (efetivados) até o corte; depois dele,
     projetado soma efetivados futuros do mês + pendentes nas datas
     deles. Pendente já vencido (atrasado dentro do mês) entra no
     primeiro passo da projeção — ele já devia ter saído. No mês
     passado a curva é toda realizada e o fechamento com pendentes
     daquele mês é número à parte (fechamento). */
  const pendAtrasado=sum(pendNet.slice(1,corte+1),v=>v);
  /* atrasadas de meses anteriores: mesma verdade do Previsto do
     cartão — entram no primeiro passo da projeção (ou no
     fechamento, no mês passado / último dia) até efetivar/excluir */
  const pendAnteriorNet=sum(state.movements.filter(m=>
      m.status==="pendente"&&m.date<month+"-01"
      &&(m.type==="receita"||m.type==="despesa")),
    m=>m.type==="receita"?m.amount:-m.amount);
  const bal=[inicial];
  for(let d=1;d<=days;d++){
    if(d<=corte) bal.push(bal[d-1]+efNet[d]);
    else bal.push(bal[d-1]+efNet[d]+pendNet[d]
      +(d===corte+1?pendAtrasado+pendAnteriorNet:0));
  }
  const fechamento=bal[days]
    +(rel<0?sum(pendNet,v=>v)+pendAnteriorNet
      :corte===days?pendAtrasado+pendAnteriorNet:0);
  const gastoEfCum=[0], gastoTotCum=[0];
  for(let d=1;d<=days;d++){
    gastoEfCum.push(gastoEfCum[d-1]+gastoEfDia[d]);
    gastoTotCum.push(gastoTotCum[d-1]+gastoTotDia[d]);
  }
  const prevGastoDia=Array(prevDays+1).fill(0);
  prevMovs.filter(m=>m.type==="despesa").forEach(m=>{
    prevGastoDia[Number(m.date.slice(8,10))]+=m.amount; });
  const prevCum=[0];
  for(let d=1;d<=days;d++)
    prevCum.push(prevCum[d-1]+(d<=prevDays?prevGastoDia[d]:0));
  const gastoPrevTotal=gastoTotCum[days];
  const gastoEfAteCorte=gastoEfCum[corte];
  const prevTotal=prevCum[days];
  const prevAteCorte=prevCum[Math.min(corte,days)];
  /* Ritmo: denominador é o total previsto de despesas do mês
     (efetivadas + pendentes), como no protótipo. O veredito NÃO
     compara só com a fração do mês: conta grande no dia 1 (aluguel)
     jogaria a curva para cima e acusaria "acima" todo mês. Quem
     calibra é o mês anterior — esperado é a fração que ele já tinha
     gasto no mesmo dia; sem mês anterior, esperado é a fração do
     mês. Tolerância de ±3 pontos percentuais (protótipo). */
  const pctGasto=gastoPrevTotal?gastoEfAteCorte/gastoPrevTotal*100:0;
  const pctMes=days?corte/days*100:0;
  const pctAnt=prevTotal?prevAteCorte/prevTotal*100:null;
  let veredito=null;
  if(gastoPrevTotal>0&&rel===0){
    const diff=pctGasto-(pctAnt===null?pctMes:pctAnt);
    veredito=diff>3?{texto:"Acima do ritmo",classe:"warn"}
      :diff<-3?{texto:"Abaixo do ritmo",classe:"pos"}
      :{texto:"No ritmo",classe:"pos"};
  }else if(gastoPrevTotal>0&&rel<0){
    if(!prevTotal) veredito={texto:"Sem base anterior",classe:"neutro"};
    else{
      const diff=Math.round((gastoPrevTotal-prevTotal)/prevTotal*100);
      veredito=diff>3?{texto:`+${diff}% vs ${evo2MesCurto(prev)}`,classe:"warn"}
        :diff<-3?{texto:`−${Math.abs(diff)}% vs ${evo2MesCurto(prev)}`,classe:"pos"}
        :{texto:`Igual a ${evo2MesCurto(prev)}`,classe:"neutro"};
    }
  }else if(gastoPrevTotal>0&&rel>0){
    veredito={texto:"Mês futuro",classe:"neutro"};
  }
  /* Categorias (v0.41.0, folha dele item 3): subseção Despesas
     por categoria e subseção Receitas por tipo de renda (receita
     não tem categoria), efetivadas + pendentes do mês navegado,
     transferência fora. Sem categoria é grupo próprio; despesas
     top 6 + Outras categorias agregando o resto. Percentual
     inteiro pelo maior resto: a soma fecha 100 exato. Totais
     são do mês navegado; o fechamento do Saldo projetado soma ainda
     os pendentes de meses anteriores (v0.48.0).
     A cascata antiga foi eliminada inteira nesta versão. */
  const pctMaiorResto=(lista,total)=>{
    const partes=lista.map((c,i)=>{
      const exato=total?c.total/total*100:0;
      return {i,piso:Math.floor(exato),resto:exato-Math.floor(exato)};
    });
    let falta=100-sum(partes,x=>x.piso);
    partes.sort((a,b)=>b.resto-a.resto||lista[b.i].total-lista[a.i].total);
    partes.forEach(x=>{ lista[x.i].pct=x.piso+(falta>0?(falta--,1):0); });
    return lista;
  };
  const despMap=new Map();
  movs.filter(m=>m.type==="despesa").forEach(m=>{
    const cat=state.categories.find(c=>c.id===m.categoryId);
    const id=cat?cat.id:"__sem";
    if(!despMap.has(id)) despMap.set(id,{id,nome:cat?cat.name:"Sem categoria",total:0});
    despMap.get(id).total+=m.amount;
  });
  const despLista=[...despMap.values()].sort((a,b)=>b.total-a.total);
  const despesasCat=despLista.slice(0,6);
  if(despLista.length>6)
    despesasCat.push({id:"__outras",nome:"Outras categorias",
      total:sum(despLista.slice(6),c=>c.total)});
  const despesasTotal=sum(despesasCat,c=>c.total);
  pctMaiorResto(despesasCat,despesasTotal);
  const recMap=new Map();
  movs.filter(m=>m.type==="receita").forEach(m=>{
    const tipo=SOURCE_LABEL[m.sourceType]?m.sourceType:"variavel";
    if(!recMap.has(tipo))
      recMap.set(tipo,{id:tipo,nome:SOURCE_LABEL[tipo],total:0});
    recMap.get(tipo).total+=m.amount;
  });
  const receitasTipo=["fixa","variavel","extra"]
    .filter(t=>recMap.has(t)).map(t=>recMap.get(t))
    .sort((a,b)=>b.total-a.total);
  const receitasTotal=sum(receitasTipo,c=>c.total);
  pctMaiorResto(receitasTipo,receitasTotal);
  /* Despesas a vencer: despesa pendente com mês até o navegado —
     inclui a vencida no próprio mês e a atrasada de mês anterior
     (mesma verdade do comprometido/Previsto), ordenada por data.
     Mês passado não recebe pendente de mês seguinte. Total soma
     todas, lista mostra 5. */
  const pendDesp=state.movements
    .filter(m=>m.type==="despesa"&&m.status==="pendente"
      &&String(m.date).slice(0,7)<=month)
    .sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:b.amount-a.amount);
  return {month,prev,days,prevDays,rel,corte,hoje,movs,
    temDados:movs.length>0,inicial,bal,fechamento,
    saldoCorte:bal[corte],pendAtrasado,pendAnteriorNet,
    pendentesNet:sum(pendNet,v=>v),
    gastoEfCum,gastoTotCum,gastoPrevTotal,gastoEfAteCorte,
    gastoEfTotal:gastoEfCum[days],prevCum,prevTotal,prevAteCorte,
    pctGasto,pctMes,pctAnt,veredito,despesasCat,despesasTotal,
    receitasTipo,receitasTotal,
    cal:{gastoDia:gastoTotDia,pendDia,
      maxGasto:Math.max(0,...gastoTotDia.slice(1))},
    proximos:{lista:pendDesp.slice(0,5),
      total:sum(pendDesp,m=>m.amount),quantidade:pendDesp.length}};
}
function evo2MesCurto(month){
  return new Date(month+"-15T12:00:00")
    .toLocaleDateString("pt-BR",{month:"short"}).replace(".","");
}
function evo2MesLongo(month){
  return new Date(month+"-15T12:00:00")
    .toLocaleDateString("pt-BR",{month:"long"});
}
/* Protagonista abrevia a partir de R$ 10 mil pra caber em 320px sem
   truncar; exato segue no title (mascarado no oculto, money mascara). */
function evo2Hero(rotulo,valor,classe=""){
  return `<div class="evo2-hero"><span class="evo2-hero-label">${rotulo}</span>
    <span class="evo2-hero-value ${valor<0?"neg":classe}" title="${money(valor)}">${moneyPlano(valor,1000000,1)}</span></div>`;
}
function evo2Vazio(titulo,linha){
  return `<div class="evo2-vazio">${emptyState({icone:"chart-column",titulo,linha})}</div>`;
}
/* Geometria compartilhada dos dois gráficos de área (protótipo
   320×190): scrub lê dia 1..days, eixo 1/8/15/22/fim. */
const EVO2_W=320,EVO2_H=190,EVO2_PAD=8,EVO2_TOP=18,EVO2_BASE=24;
function evo2X(d,days){ return EVO2_PAD+d/days*(EVO2_W-EVO2_PAD*2); }
function evo2Escala(vals){
  let min=Math.min(0,...vals), max=Math.max(0,...vals);
  if(max-min<10000){ max+=5000; min-=5000; }
  const folga=(max-min)*.08; min-=folga; max+=folga;
  return v=>EVO2_H-EVO2_BASE-((v-min)/(max-min))*(EVO2_H-EVO2_TOP-EVO2_BASE);
}
function evo2Path(pts){
  return pts.map((p,i)=>`${i?"L":"M"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
}
function evo2Eixo(days,Y){
  return [1,8,15,22,days].filter((d,i,a)=>a.indexOf(d)===i).map(d=>
    `<text x="${evo2X(d,days).toFixed(1)}" y="${EVO2_H-6}" class="evo2-axis" text-anchor="middle">${d}</text>`).join("")
    +`<line x1="${EVO2_PAD}" x2="${EVO2_W-EVO2_PAD}" y1="${Y(0).toFixed(1)}" y2="${Y(0).toFixed(1)}" class="evo2-zero"/>`
    +`<text x="${EVO2_PAD+2}" y="${(Y(0)-5).toFixed(1)}" class="evo2-axis">0</text>`;
}
function evo2ChartWrap(kind,titulo,leitura,sel,days,svg,legenda){
  return `<div class="evo2-chart" data-evo-chart="${kind}" tabindex="0" role="slider"
      aria-label="${esc(titulo)}. Arraste ou use as setas para ler dia a dia."
      aria-valuemin="1" aria-valuemax="${days}" aria-valuenow="${sel}"
      aria-valuetext="${esc(leitura)}">${svg}</div>
    <div class="evo2-reading" aria-live="polite">${leitura}</div>
    <div class="evo2-legend">${legenda}</div>`;
}
function evo2SaldoSecao(D,anim){
  const mesCurto=evo2MesCurto(D.month), mesLongo=evo2MesLongo(D.month);
  const selPadrao=D.rel===0?D.corte:D.days;
  const sel=Math.max(1,Math.min(D.days,ui.evoSaldoDia??selPadrao));
  const heroes=D.rel===0
    ?evo2Hero("Saldo hoje",D.saldoCorte)
      +evo2Hero(`Projetado · ${D.days} ${mesCurto}`,D.fechamento)
    :D.rel<0
      ?(D.pendentesNet||D.pendAnteriorNet
        ?evo2Hero(`Realizado · ${D.days} ${mesCurto}`,D.bal[D.days])
          +evo2Hero(`Com pendentes · ${D.days} ${mesCurto}`,D.fechamento)
        :evo2Hero("Saldo inicial",D.inicial)
          +evo2Hero(`Realizado · ${D.days} ${mesCurto}`,D.fechamento))
      :evo2Hero("Saldo inicial",D.inicial)
        +evo2Hero(`Projetado · ${D.days} ${mesCurto}`,D.fechamento);
  let corpo;
  if(!D.temDados&&D.inicial===0&&!D.pendAnteriorNet){
    corpo=evo2Vazio("Sem lançamentos no mês",
      `O saldo de ${mesLongo} aparece quando houver receita ou despesa.`);
  }else if(!D.temDados){
    corpo=`<div class="evo2-heroes">${heroes}</div>
      <p class="evo2-note">Nenhum lançamento em ${mesLongo} — ${D.pendAnteriorNet
        ?"o projetado carrega os pendentes de meses anteriores."
        :"o saldo segue o da sobra anterior."}</p>`;
  }else{
    /* Oculto: curva/marcadores na linha do zero e escala neutra —
       geometria derivada não fica no DOM (leitura segue mascarada). */
    const val=v=>state.hide?0:v;
    const Y=evo2Escala([...D.bal.map(val),val(D.fechamento)]);
    const pts=d=>D.bal.slice(0,d+1).map((v,i)=>[evo2X(i,D.days),Y(val(v))]);
    const area=evo2Path(pts(D.days))
      +` L ${evo2X(D.days,D.days).toFixed(1)} ${Y(0).toFixed(1)} L ${evo2X(0,D.days).toFixed(1)} ${Y(0).toFixed(1)} Z`;
    const solido=D.corte>0?evo2Path(pts(D.corte)):"";
    const tracejado=D.corte<D.days
      ?evo2Path(D.bal.slice(D.corte).map((v,i)=>[evo2X(D.corte+i,D.days),Y(val(v))])):"";
    /* Trecho abaixo do zero em vermelho: cópias recortadas pela
       linha do zero (clip), sem inventar ponto de cruzamento. */
    const clip=`<defs><clipPath id="evo2ZeroClip"><rect x="0" y="${Y(0).toFixed(1)}" width="${EVO2_W}" height="${EVO2_H}"/></clipPath></defs>`;
    const hojeMark=D.rel===0
      ?`<line x1="${evo2X(D.corte,D.days).toFixed(1)}" x2="${evo2X(D.corte,D.days).toFixed(1)}" y1="${EVO2_TOP-6}" y2="${EVO2_H-EVO2_BASE}" class="evo2-hoje"/>
        <text x="${Math.max(20,Math.min(EVO2_W-20,evo2X(D.corte,D.days))).toFixed(1)}" y="11" class="evo2-hoje-label" text-anchor="middle">Hoje</text>
        <circle cx="${evo2X(D.corte,D.days).toFixed(1)}" cy="${Y(val(D.bal[D.corte])).toFixed(1)}" r="4.5" class="evo2-dot"/>`:"";
    const pendMark=D.fechamento!==D.bal[D.days]
      ?`<line x1="${evo2X(D.days,D.days).toFixed(1)}" x2="${evo2X(D.days,D.days).toFixed(1)}" y1="${Y(val(D.bal[D.days])).toFixed(1)}" y2="${Y(val(D.fechamento)).toFixed(1)}" class="evo2-line proj"/>
        <circle cx="${evo2X(D.days,D.days).toFixed(1)}" cy="${Y(val(D.fechamento)).toFixed(1)}" r="4.5" class="evo2-dot ${!state.hide&&D.fechamento<0?"neg":""}"/>`:"";
    const svg=`<svg viewBox="0 0 ${EVO2_W} ${EVO2_H}" aria-hidden="true" class="${anim?"rel-desenha":""}">${clip}
      <path d="${area}" class="evo2-area"/>
      <path d="${area}" class="evo2-area neg" clip-path="url(#evo2ZeroClip)"/>
      ${evo2Eixo(D.days,Y)}
      ${solido?`<path d="${solido}" class="evo2-line rel-draw"/>
        <path d="${solido}" class="evo2-line neg rel-draw" clip-path="url(#evo2ZeroClip)"/>`:""}
      ${tracejado?`<path d="${tracejado}" class="evo2-line proj"/>
        <path d="${tracejado}" class="evo2-line proj neg" clip-path="url(#evo2ZeroClip)"/>`:""}
      ${hojeMark}${pendMark}
      ${sel>1&&sel<D.days?`<line x1="${evo2X(sel,D.days).toFixed(1)}" x2="${evo2X(sel,D.days).toFixed(1)}" y1="${EVO2_TOP-6}" y2="${EVO2_H-EVO2_BASE}" class="evo2-sel"/>`:""}
      <circle cx="${evo2X(sel,D.days).toFixed(1)}" cy="${Y(val(D.bal[sel])).toFixed(1)}" r="5" class="evo2-dot evo2-marker ${!state.hide&&D.bal[sel]<0?"neg":""}"/>
    </svg>`;
    const delta=D.fechamento-(D.rel===0?D.saldoCorte:D.inicial);
    const leituraPadrao=state.hide
      ?`Saldo do mês ${money(D.fechamento)} · valores ocultos`
      :D.rel<0
      ?(D.pendentesNet||D.pendAnteriorNet
        ?`Pendentes ${money(D.pendentesNet+(D.pendAnteriorNet||0),true)} · com eles fecha ${money(D.fechamento)}`
        :`Fechou ${delta>=0?"subindo":"caindo"} ${money(Math.abs(delta))} no mês`)
      :`Projetado ${delta>=0?"sobe":"cai"} ${money(Math.abs(delta))} até ${D.days} de ${mesLongo}`
        +(D.fechamento<0?" · fecha abaixo do zero":"");
    const leitura=sel===selPadrao?leituraPadrao
      :`${sel} de ${mesLongo} · ${D.rel<0||sel<=D.corte?"realizado":"projetado"} · saldo ${money(D.bal[sel])}`;
    const legenda=(D.corte>0?`<span><i class="evo2-swatch solido"></i>Realizado</span>`:"")
      +(D.corte<D.days||D.fechamento!==D.bal[D.days]?`<span><i class="evo2-swatch tracejado"></i>Projetado</span>`:"");
    corpo=`<div class="evo2-heroes">${heroes}</div>`
      +evo2ChartWrap("saldo","Saldo projetado",leitura,sel,D.days,svg,legenda);
  }
  return `<section data-evo-sec="saldo">
    <div class="card evo2-card">${corpo}</div></section>`;
}
function evo2RitmoSecao(D,anim){
  const mesCurto=evo2MesCurto(D.month), prevCurto=evo2MesCurto(D.prev);
  const selPadrao=D.rel===0?D.corte:D.days;
  const sel=Math.max(1,Math.min(D.days,ui.evoRitmoDia??selPadrao));
  let corpo;
  if(!D.gastoPrevTotal){
    corpo=evo2Vazio("Sem gasto previsto",
      `Nenhuma despesa em ${evo2MesLongo(D.month)} pra medir o ritmo.`);
  }else{
    const curva=D.rel>0?D.gastoTotCum:D.gastoEfCum;
    const ideal=d=>D.gastoPrevTotal*d/D.days;
    const val=v=>state.hide?0:v;
    const Y=evo2Escala([val(D.gastoPrevTotal),val(D.prevTotal),
      ...curva.slice(0,(D.rel>0?D.days:D.corte)+1).map(val)]);
    const fimCurva=D.rel>0?D.days:D.corte;
    const linhaAtual=fimCurva>0
      ?evo2Path(curva.slice(0,fimCurva+1).map((v,i)=>[evo2X(i,D.days),Y(val(v))])):"";
    const linhaIdeal=evo2Path(Array.from({length:D.days+1},
      (_,i)=>[evo2X(i,D.days),Y(val(ideal(i)))]));
    const linhaPrev=D.prevTotal
      ?evo2Path(D.prevCum.map((v,i)=>[evo2X(i,D.days),Y(val(v))])):"";
    const svg=`<svg viewBox="0 0 ${EVO2_W} ${EVO2_H}" aria-hidden="true" class="${anim?"rel-desenha":""}">
      ${evo2Eixo(D.days,Y)}
      ${linhaPrev?`<path d="${linhaPrev}" class="evo2-line prev rel-draw"/>`:""}
      <path d="${linhaIdeal}" class="evo2-line ideal"/>
      ${linhaAtual?`<path d="${linhaAtual}" class="evo2-line gasto ${D.rel>0?"proj":"rel-draw"}"/>`:""}
      ${D.rel===0?`<line x1="${evo2X(D.corte,D.days).toFixed(1)}" x2="${evo2X(D.corte,D.days).toFixed(1)}" y1="${EVO2_TOP-6}" y2="${EVO2_H-EVO2_BASE}" class="evo2-hoje"/>
        <text x="${Math.max(20,Math.min(EVO2_W-20,evo2X(D.corte,D.days))).toFixed(1)}" y="11" class="evo2-hoje-label" text-anchor="middle">Hoje</text>`:""}
      ${sel>1&&sel<D.days?`<line x1="${evo2X(sel,D.days).toFixed(1)}" x2="${evo2X(sel,D.days).toFixed(1)}" y1="${EVO2_TOP-6}" y2="${EVO2_H-EVO2_BASE}" class="evo2-sel"/>`:""}
      ${sel<=fimCurva?`<circle cx="${evo2X(sel,D.days).toFixed(1)}" cy="${Y(val(curva[sel])).toFixed(1)}" r="5" class="evo2-dot gasto evo2-marker"/>`:""}
    </svg>`;
    const heroRotulo=D.rel===0?"Gasto até hoje"
      :D.rel<0?"Gasto do mês":"Gasto previsto";
    const heroValor=D.rel===0?D.gastoEfAteCorte
      :D.rel<0?D.gastoEfTotal:D.gastoPrevTotal;
    const leituraPadrao=D.rel===0
      ?(state.hide?`Gasto até hoje ${money(D.gastoEfAteCorte)} de ${money(D.gastoPrevTotal)} previstos`
        :`${Math.round(D.pctGasto)}% do gasto previsto em ${Math.round(D.pctMes)}% do mês`
        +(D.pctAnt===null?"":` · ${prevCurto} tinha ${Math.round(D.pctAnt)}% até aqui`))
      :D.rel<0
        ?(state.hide?`Gasto ${money(D.gastoEfTotal)} de ${money(D.gastoPrevTotal)} previstos`:`${Math.round(D.gastoEfTotal/D.gastoPrevTotal*100)}% do previsto foi gasto`)
          +(D.prevTotal?` · ${prevCurto} gastou ${money(D.prevTotal)}`:"")
        :`Previsto ${money(D.gastoPrevTotal)}`
          +(D.prevTotal?` · ${prevCurto} gastou ${money(D.prevTotal)}`:"");
    const leitura=sel===selPadrao?leituraPadrao
      :`Dia ${sel}`
        +(sel<=fimCurva?` · gasto ${money(curva[sel])}`:"")
        +` · ideal ${money(Math.round(ideal(sel)))}`
        +(D.prevTotal?` · ${prevCurto} ${money(D.prevCum[sel])}`:"");
    /* sem mês anterior, o nome do mês não compara com nada:
       a série se chama pelo que é — Gasto (previsto no futuro) */
    const legenda=`<span><i class="evo2-swatch gasto"></i>${D.prevTotal?mesCurto:"Gasto"}${D.rel>0?" previsto":""}</span>
      <span><i class="evo2-swatch ideal"></i>Ideal</span>`
      +(D.prevTotal?`<span><i class="evo2-swatch prev"></i>${prevCurto}</span>`:"");
    corpo=`<div class="evo2-heroes">${evo2Hero(heroRotulo,heroValor)}
        <div class="evo2-hero evo2-hero-veredito">
          ${D.veredito&&!state.hide?`<span class="evo2-verdict ${D.veredito.classe}">${D.veredito.texto}</span>`:""}
        </div></div>`
      +evo2ChartWrap("ritmo","Ritmo de gasto",leitura,sel,D.days,svg,legenda);
  }
  return `<section data-evo-sec="ritmo">
    <div class="card evo2-card">${corpo}</div></section>`;
}
/* Relatório (v0.45.0, anotação dele): Saldo é a primeira tab;
   motions da biblioteca (Motions/Tabs) — indicador 240ms ease-io
   a partir da tab anterior, painel 200ms fade+deslize curto na
   direção da troca, sem bounce. ui.relAnim nasce só na entrada,
   troca de tab e troca de mês; rerender pequeno (selecionar dia/
   categoria, ocultar, tema) não repete animação. */
const REL_TABS=["saldo","categorias","ritmo"];
let relAnimPendente=null;
function catRelSubsecao(grupo,titulo,lista,total,selId,vazioTitulo,vazioLinha,anim){
  const head=`<h3 class="cat-rel-titulo">${titulo}</h3>`;
  if(!lista.length||!total)
    return `<div class="cat-rel-sub" data-cat-grupo="${grupo}">${head}
      <p class="evo2-note cat-rel-vazio">${vazioTitulo} — ${vazioLinha}</p></div>`;
  /* cor pela identidade do item (paleta única), nunca pela posição
     no ranking: subir/descer na lista não recolore a categoria */
  const corDe=c=>grupo==="receitas"?tipoRendaCor(c.id)
    :(c.id==="__sem"||c.id==="__outras"?COR_NEUTRA
      :catColor(state.categories.find(x=>x.id===c.id)));
  const sel=lista.find(c=>c.id===selId)||lista[0];
  /* Rosca: um círculo por fatia (dasharray), giro -90° pra começar
     no topo; respiro de 2px entre fatias quando há mais de uma.
     Fatia é role=button tocável/teclado (Enter/Espaço pelo handler
     genérico), linha da lista idem — selecionar lê nome + % no
     centro e destaca fatia/linha, resto esmaece. */
  const R=52,C=2*Math.PI*R;
  let acc=0;
  const fatias=lista.map((c,i)=>{
    /* Oculto: fatias iguais — proporção é valor derivado. */
    const frac=state.hide?1/lista.length:c.total/total,
      len=Math.max(1,frac*C-(lista.length>1?2:0));
    const off=-acc*C; acc+=frac;
    return `<circle cx="70" cy="70" r="${R}" fill="none"
      stroke="${corDe(c)}" stroke-width="${c.id===sel.id?24:20}"
      stroke-dasharray="${len.toFixed(1)} ${(C-len).toFixed(1)}"
      stroke-dashoffset="${off.toFixed(1)}"
      class="cat-rel-fatia ${c.id===sel.id?"sel":"apagada"}"
      ${anim&&!state.hide?`data-len="${len.toFixed(1)}" data-circ="${C.toFixed(1)}" style="--d:${Math.min(i*70,280)}ms"`:""}
      role="button" tabindex="0" data-action="cat-rel"
      data-grupo="${grupo}" data-v="${esc(c.id)}"
      aria-label="${esc(c.nome)}: ${money(c.total)}${state.hide?"":`, ${c.pct}% de ${titulo.toLowerCase()}`}"
      aria-pressed="${c.id===sel.id}"/>`;
  }).join("");
  const linhas=lista.map((c,i)=>`<button type="button"
      class="cat-rel-linha ${anim?"rel-entra":""} ${c.id===sel.id?"sel":""}"
      ${anim?`style="--d:${Math.min(i*35,210)}ms"`:""}
      data-action="cat-rel" data-grupo="${grupo}" data-v="${esc(c.id)}"
      aria-pressed="${c.id===sel.id}"
      aria-label="${esc(c.nome)}: ${money(c.total)}${state.hide?"":`, ${c.pct}% de ${titulo.toLowerCase()}`}">
      <i class="cat-rel-ponto" style="background:${corDe(c)}"></i>
      <span class="cat-rel-nome">${esc(c.nome)}</span>
      <span class="cat-rel-valor" title="${money(c.total)}">${money(c.total)}</span>
      <span class="cat-rel-pct">${state.hide?"••%":c.pct+"%"}</span></button>`).join("");
  return `<div class="cat-rel-sub" data-cat-grupo="${grupo}">${head}
    <div class="cat-rel-rosca-wrap">
      <svg class="cat-rel-rosca ${anim?"rel-desenha":""}" viewBox="0 0 140 140" role="group"
        aria-label="Rosca de ${titulo.toLowerCase()} por ${grupo==="despesas"?"categoria":"tipo de renda"}">
        <g transform="rotate(-90 70 70)">${fatias}</g></svg>
      <div class="cat-rel-centro" aria-live="polite">
        <b ${anim&&!state.hide?`data-count="${sel.pct}" aria-hidden="true"`:""}>${state.hide?"••%":sel.pct+"%"}</b><span>${esc(sel.nome)}</span></div>
    </div>
    <div class="cat-rel-lista">${linhas}
      <div class="cat-rel-linha cat-rel-total">
        <span class="cat-rel-nome">Total</span>
        <span class="cat-rel-valor" title="${money(total)}">${money(total)}</span>
        <span class="cat-rel-pct">${state.hide?"••%":"100%"}</span></div>
    </div></div>`;
}
function evo2CategoriasPainel(D,anim){
  const mesLongo=evo2MesLongo(D.month);
  return `<section data-evo-sec="categorias">
    <div class="card evo2-card">
      ${catRelSubsecao("despesas","Despesas",D.despesasCat,D.despesasTotal,
        ui.catSelDesp,"Sem despesas no mês",
        `nenhuma despesa em ${mesLongo} pra agrupar por categoria.`,anim)}
      ${catRelSubsecao("receitas","Receitas",D.receitasTipo,D.receitasTotal,
        ui.catSelRec,"Sem receitas no mês",
        `nenhuma receita em ${mesLongo} pra agrupar por tipo de renda.`,anim)}
    </div></section>`;
}
function evo2VencimentosSecao(D,anim){
  const mesLongo=evo2MesLongo(D.month);
  const diaPadrao=D.rel===0?D.corte:D.rel<0?D.days:1;
  const selIso=ui.calDay&&inMonth(ui.calDay,D.month)
    ?ui.calDay:`${D.month}-${String(diaPadrao).padStart(2,"0")}`;
  const selDia=Number(selIso.slice(8,10));
  const firstDow=new Date(Number(D.month.slice(0,4)),
    Number(D.month.slice(5,7))-1,1).getDay();
  const cells=["D","S","T","Q","Q","S","S"]
    .map(d=>`<div class="evo2-dow" aria-hidden="true">${d}</div>`);
  for(let i=0;i<firstDow;i++) cells.push("<div></div>");
  for(let d=1;d<=D.days;d++){
    const iso=`${D.month}-${String(d).padStart(2,"0")}`;
    const gasto=D.cal.gastoDia[d];
    const alpha=!state.hide&&gasto&&D.cal.maxGasto
      ?(.14+.68*Math.sqrt(gasto/D.cal.maxGasto)):0;
    const forte=alpha>.55;
    const futuro=D.rel===0&&d>D.corte;
    const hojeDia=D.rel===0&&d===D.corte;
    cells.push(`<button type="button"
      class="evo2-day ${forte?"forte":""} ${futuro&&!forte?"futuro":""} ${hojeDia?"hoje":""} ${d===selDia?"sel":""}"
      data-action="cal-day" data-v="${iso}"
      style="${alpha?`background:color-mix(in srgb,var(--neg-solid) ${Math.round(alpha*100)}%,transparent);`:""}${anim?`--d:${Math.min(d*8,240)}ms`:""}"
      aria-label="${d} de ${mesLongo}${hojeDia?", hoje":""}${gasto?`, gasto ${money(gasto)}`:""}${D.cal.pendDia[d]?", tem pendente":""}"
      aria-pressed="${d===selDia}">${d}${D.cal.pendDia[d]?'<i class="evo2-dot-pend"></i>':""}</button>`);
  }
  const diaMovs=state.movements.filter(m=>m.date===selIso)
    .sort((a,b)=>(a.status==="pendente"?0:1)-(b.status==="pendente"?0:1)
      ||b.amount-a.amount);
  const somaDia=(tipo,status)=>sum(diaMovs.filter(
    m=>m.type===tipo&&m.status===status),m=>m.amount);
  const saiu=somaDia("despesa","efetivada"), entrou=somaDia("receita","efetivada");
  const pendente=somaDia("despesa","pendente"), aEntrar=somaDia("receita","pendente");
  const weekday=new Date(selIso+"T12:00:00")
    .toLocaleDateString("pt-BR",{weekday:"short"}).replace(".","");
  const totais=[
    saiu?`<span>Saiu <b class="neg">${money(saiu)}</b></span>`:"",
    entrou?`<span>Entrou <b class="pos">${money(entrou)}</b></span>`:"",
    pendente?`<span>Pendente <b class="evo2-warn">${money(pendente)}</b></span>`:"",
    aEntrar?`<span>A entrar <b class="evo2-accent">${money(aEntrar)}</b></span>`:""
  ].filter(Boolean).join("");
  const detalhe=`<div class="evo2-day-head">
      <span>${selDia} de ${mesLongo} · ${weekday}</span>
      <span class="evo2-day-totais">${totais||"Nada neste dia"}</span></div>
    ${diaMovs.length?`<div class="evo2-rows">${diaMovs.map((m,i)=>rowHTML(m,true,i)).join("")}</div>`:""}`;
  const prox=D.proximos.quantidade
    ?`<div class="evo2-due-head"><span>A pagar</span>
        <span>${money(D.proximos.total)}</span></div>
      <div class="evo2-rows">${D.proximos.lista.map((m,i)=>rowHTML(m,true,i)).join("")}</div>`
    :`<div class="evo2-due-head"><span>A pagar</span></div>
      <p class="evo2-note">Nenhuma despesa pendente até ${mesLongo}.</p>`;
  const temPendentes=D.proximos.quantidade>0;
  return `<section data-evo-sec="vencimentos" class="${anim?"rel-cal-in":""}">
    <div class="sec-head"><h2 class="sec-title">Despesas a vencer</h2>
      ${temPendentes?`<button type="button" class="sec-action" data-action="campo-open"
        data-v="campo-proximos" aria-label="Ver mais: Próximos compromissos">${verMaisHTML()}</button>`:""}</div>
    <div class="card evo2-card">
      <div class="evo2-cal">${cells.join("")}</div>
      ${detalhe}
      <div class="evo2-due">${prox}</div>
    </div></section>`;
}
function screenEvolucao(){
  const D=evolucaoAbaDados();
  const tab=REL_TABS.includes(ui.relTab)?ui.relTab:"saldo";
  ui.relTab=tab;
  /* motion consumível: só entrada/tab/mês animam (ver REL_TABS) */
  const anim=ui.relAnim; ui.relAnim=null; relAnimPendente=anim;
  const de=anim&&anim.from?REL_TABS.indexOf(anim.from):REL_TABS.indexOf(tab);
  const para=REL_TABS.indexOf(tab);
  const dir=anim?(anim.dir||0):0;
  /* Rótulo curto só em tela estreita (biblioteca Tabs: uma palavra
     quando der); aria-label carrega o nome inteiro da tab. */
  const tabBtn=(v,rotulo,curto,icone)=>`<button type="button" role="tab"
      id="rel-tab-${v}" aria-selected="${tab===v}" aria-label="${rotulo}"
      aria-controls="rel-panel" tabindex="${tab===v?0:-1}"
      class="rel-tab ${tab===v?"ativa":""}" data-action="rel-tab" data-v="${v}">
      ${icon(icone)}${curto
        ?`<span class="rel-tab-longo">${rotulo}</span><span class="rel-tab-curto" aria-hidden="true">${curto}</span>`
        :`<span>${rotulo}</span>`}</button>`;
  return `${monthBar("Relatório")}
  <div class="rel-tabs" role="tablist" aria-label="Gráficos do relatório">
    <span class="rel-tabs-indicador" aria-hidden="true"
      data-de="${de}" data-para="${para}"
      style="transform:translateX(${de*100}%)"></span>
    ${tabBtn("saldo","Saldo projetado","Saldo","trending-up")}
    ${tabBtn("categorias","Categorias","","chart-pie")}
    ${tabBtn("ritmo","Ritmo de gasto","Ritmo","activity")}
  </div>
  <div class="rel-panel ${anim?"rel-panel-in":""}" role="tabpanel" id="rel-panel"
    ${anim?`data-rel-anim="${anim.kind}" style="--rel-dir:${dir}"`:""}
    aria-labelledby="rel-tab-${tab}">
    ${tab==="saldo"?evo2SaldoSecao(D,anim)
      :tab==="ritmo"?evo2RitmoSecao(D,anim):evo2CategoriasPainel(D,anim)}
  </div>
  ${evo2VencimentosSecao(D,anim&&anim.kind!=="tab"?anim:null)}`;
}
/* Motions do Relatório (biblioteca Motions): indicador desliza do
   estado anterior (240ms ease-io), donut/gráficos desenham
   (dashoffset, ~600ms ease-enter), centro conta uma vez, sem
   bounce/overshoot. Reduced-motion: quadro final imediato.
   Valor final já está no HTML — animação é só apresentação. */
function initRelMotions(){
  const anim=relAnimPendente; relAnimPendente=null;
  if(!anim) return;
  const ind=document.querySelector(".rel-tabs-indicador");
  const reduzido=window.matchMedia
    &&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(ind) ind.style.transform=`translateX(${Number(ind.dataset.para||0)*100}%)`;
  if(reduzido||typeof requestAnimationFrame!=="function") return;
  if(ind&&anim.from){
    ind.style.transform=`translateX(${Number(ind.dataset.de||0)*100}%)`;
    void ind.offsetWidth;
    requestAnimationFrame(()=>{
      ind.style.transform=`translateX(${Number(ind.dataset.para||0)*100}%)`; });
  }
  document.querySelectorAll(".rel-desenha .cat-rel-fatia[data-len]")
    .forEach(f=>{
      const len=f.dataset.len, circ=f.dataset.circ;
      f.style.transition="none";
      f.style.strokeDasharray=`0 ${circ}`;
      void f.getBoundingClientRect();
      requestAnimationFrame(()=>{
        f.style.transition=`stroke-dasharray .55s cubic-bezier(.22,1,.36,1) ${f.style.getPropertyValue("--d")||"0ms"}`;
        f.style.strokeDasharray=`${len} ${(Number(circ)-Number(len)).toFixed(1)}`;
        setTimeout(()=>{ f.style.transition=""; f.style.strokeDasharray=""; },1100);
      });
    });
  document.querySelectorAll(".rel-desenha .rel-draw").forEach(p=>{
    if(typeof p.getTotalLength!=="function") return;
    let len=0; try{ len=p.getTotalLength(); }catch(e){ return; }
    if(!len) return;
    p.style.transition="none";
    p.style.strokeDasharray=String(len);
    p.style.strokeDashoffset=String(len);
    void p.getBoundingClientRect();
    requestAnimationFrame(()=>{
      p.style.transition="stroke-dashoffset .6s cubic-bezier(.22,1,.36,1)";
      p.style.strokeDashoffset="0";
      setTimeout(()=>{ p.style.transition="";
        p.style.strokeDasharray=""; p.style.strokeDashoffset=""; },700);
    });
  });
  document.querySelectorAll(".cat-rel-centro b[data-count]").forEach(b=>{
    const alvo=Number(b.dataset.count)||0, t0=performance.now();
    const passo=t=>{
      const k=Math.min(1,(t-t0)/600), e=1-Math.pow(1-k,3);
      b.textContent=Math.round(alvo*e)+"%";
      if(k<1) requestAnimationFrame(passo);
      else b.textContent=alvo+"%";
    };
    requestAnimationFrame(passo);
  });
}
/* Scrub dos gráficos da aba: arrastar lê o dia sem re-render da tela
   inteira (só a seção troca, rolagem e dedo ficam onde estão);
   teclado setas/Home/End/PageUp/PageDown no gráfico focado, que é
   um slider de verdade. Valores nunca vão em data-*: a leitura é
   gerada do dado em memória, mascarada no oculto via money(). */
function initEvolucaoAba(){
  initRelMotions();
  document.querySelectorAll("[data-evo-chart]").forEach(el=>{
    if(el.dataset.pronto) return;
    el.dataset.pronto="1";
    const kind=el.dataset.evoChart;
    const aplicar=(dia,foco)=>{
      const D=evolucaoAbaDados();
      const clamp=Math.max(1,Math.min(D.days,dia));
      const atual=kind==="saldo"?ui.evoSaldoDia:ui.evoRitmoDia;
      if(atual===clamp&&!foco) return el;
      if(kind==="saldo") ui.evoSaldoDia=clamp; else ui.evoRitmoDia=clamp;
      const sec=el.closest("[data-evo-sec]");
      if(!sec) return el;
      /* marcador do scrub segue o dedo: FLIP da posição anterior
         pra nova (120ms, sem bounce); reduced-motion assenta já */
      const mkAntes=sec.querySelector(".evo2-marker");
      const selAntes=sec.querySelector(".evo2-sel");
      const posAntes=mkAntes?{x:Number(mkAntes.getAttribute("cx")),
        y:Number(mkAntes.getAttribute("cy")),
        sx:selAntes?Number(selAntes.getAttribute("x1")):null}:null;
      sec.outerHTML=kind==="saldo"?evo2SaldoSecao(D):evo2RitmoSecao(D);
      initEvolucaoAba();
      if(foco&&posAntes&&!(window.matchMedia
          &&window.matchMedia("(prefers-reduced-motion: reduce)").matches)){
        const secNova=document.querySelector(`[data-evo-sec="${kind}"]`);
        const mk=secNova&&secNova.querySelector(".evo2-marker");
        if(mk){
          const dx=posAntes.x-Number(mk.getAttribute("cx"));
          const dy=posAntes.y-Number(mk.getAttribute("cy"));
          if(dx||dy){
            mk.style.transition="none";
            mk.style.transform=`translate(${dx}px,${dy}px)`;
            void mk.getBoundingClientRect();
            requestAnimationFrame(()=>{
              mk.style.transition="transform .12s cubic-bezier(.2,.8,.2,1)";
              mk.style.transform="translate(0px,0px)";
            });
          }
        }
        const selNova=secNova&&secNova.querySelector(".evo2-sel");
        if(selNova&&posAntes.sx!==null){
          const dx=posAntes.sx-Number(selNova.getAttribute("x1"));
          if(dx){
            selNova.style.transition="none";
            selNova.style.transform=`translateX(${dx}px)`;
            void selNova.getBoundingClientRect();
            requestAnimationFrame(()=>{
              selNova.style.transition="transform .12s cubic-bezier(.2,.8,.2,1)";
              selNova.style.transform="translateX(0px)";
            });
          }
        }
      }
      const novo=document.querySelector(`[data-evo-chart="${kind}"]`);
      if(foco&&novo) novo.focus({preventScroll:true});
      return novo||el;
    };
    const diaDoEvento=e=>{
      const r=el.getBoundingClientRect();
      if(!r.width) return null;
      const D=evolucaoAbaDados();
      const px=(e.clientX-r.left)/r.width*EVO2_W;
      return Math.round((px-EVO2_PAD)/(EVO2_W-EVO2_PAD*2)*D.days);
    };
    el.addEventListener("pointerdown",e=>{
      const dia=diaDoEvento(e); if(dia===null) return;
      const novo=aplicar(dia,false);
      try{ novo.setPointerCapture(e.pointerId); }catch(err){}
    });
    el.addEventListener("pointermove",e=>{
      if(!e.buttons) return;
      const dia=diaDoEvento(e); if(dia===null) return;
      const novo=aplicar(dia,false);
      if(novo!==el){ try{ novo.setPointerCapture(e.pointerId); }catch(err){} }
    });
    el.addEventListener("keydown",e=>{
      const D=evolucaoAbaDados();
      const padrao=D.rel===0?D.corte:D.days;
      const atual=(kind==="saldo"?ui.evoSaldoDia:ui.evoRitmoDia)??padrao;
      const mapa={ArrowLeft:atual-1,ArrowRight:atual+1,
        ArrowDown:atual-1,ArrowUp:atual+1,
        PageDown:atual-7,PageUp:atual+7,Home:1,End:D.days};
      if(!(e.key in mapa)) return;
      e.preventDefault();
      aplicar(mapa[e.key],true);
    });
  });
}
/* Notificações (v0.46.0): cada tipo é uma linha com switch direto,
   meta curta e toque no corpo abrindo a folha de configuração.
   Agrupar é regra fixa (um aviso por tipo/dia), sem switch; presets
   ficaram fora pra não duplicar os toggles nem poluir a tela. */
const REMINDER_KINDS={
  vencimento:{titulo:"Vencimento",campo:"due"},
  receita:{titulo:"Receita prevista",campo:"receivable"},
  orcamento:{titulo:"Orçamento",campo:"budget"},
  saldo:{titulo:"Saldo projetado",campo:"projected"},
  diario:{titulo:"Diário",campo:"add"},
  backup:{titulo:"Backup",campo:"backup"}};
/* Horário efetivo com o silêncio ligado: escolhido dentro da janela
   22h–8h dispara às 08:00 (≥22h, no dia seguinte). Meta e folha
   mostram o efetivo, nunca prometem o horário escolhido empurrado. */
function horaEfetiva(hhmm){
  const m=/^(\d{1,2}):(\d{2})$/.exec(String(hhmm||""));
  if(!state.notif.quiet||!m) return {hora:hhmm,seguinte:false,empurrada:false};
  const h=Number(m[1]);
  if(h>=22) return {hora:"08:00",seguinte:true,empurrada:true};
  if(h<8) return {hora:"08:00",seguinte:false,empurrada:true};
  return {hora:hhmm,seguinte:false,empurrada:false};
}
const metaHora=hhmm=>{ const e=horaEfetiva(hhmm);
  return `Às ${e.hora}${e.seguinte?" do dia seguinte":""}`; };
function reminderMeta(kind){
  const n=state.notif;
  if(!reminderOn(kind)) return "Desligado";
  const quando=v=>v==="antes"?"1 dia antes":v==="ambos"?"1 dia antes e no dia":"no dia";
  if(kind==="vencimento")
    return `${metaHora(n.dueTime)}, ${quando(n.dueBefore)}, agrupado${n.overdue?" · atrasados":""}`;
  if(kind==="receita") return `${metaHora(n.receivableTime)}, ${quando(n.receivableBefore)}`;
  if(kind==="orcamento") return `Em ${n.budgetPct}% e ao estourar`;
  if(kind==="saldo") return `${metaHora(n.projectedTime)}, se ficar negativo`;
  if(kind==="diario") return `${metaHora(n.dailyTime)}, só com movimento`;
  return `${metaHora(n.backupTime)}, a cada 30 dias`;
}
function reminderOn(kind){ return !!state.notif[REMINDER_KINDS[kind].campo]; }
function reminderRow(kind){
  const on=reminderOn(kind), titulo=REMINDER_KINDS[kind].titulo;
  return `<div class="row reminder-row ${on?"":"reminder-off"}">
    <button class="reminder-main" data-action="reminder-open" data-v="${kind}"
      aria-label="Configurar ${titulo}">
      <span class="main"><span class="name">${titulo}</span>
      <span class="meta">${reminderMeta(kind)}</span></span>
      <span class="chev">${icon("chevron-right")}</span></button>
    <button class="reminder-switch" role="switch" aria-checked="${on}"
      aria-label="${titulo}" data-action="reminder-switch" data-v="${kind}"
      data-switch-id="notif-${kind}">
      <span class="switch ${on?"on":""}"><i></i></span></button></div>`;
}
function openReminderSheet(kind){
  const n=state.notif;
  ui.reminderKind=kind;
  ui.reminderDraft={on:reminderOn(kind),
    time:kind==="vencimento"?n.dueTime:kind==="receita"?n.receivableTime
      :kind==="saldo"?n.projectedTime:kind==="diario"?n.dailyTime:n.backupTime,
    before:kind==="receita"?n.receivableBefore:n.dueBefore,
    overdue:n.overdue,budgetPct:n.budgetPct};
  renderReminderSheet();
}
function renderReminderSheet(){
  const kind=ui.reminderKind,d=ui.reminderDraft;
  const sw=(label,key,on)=>`<button class="switch-row" role="switch" aria-checked="${on}" data-action="reminder-toggle" data-v="${key}" data-switch-id="lembrete-${key}">
    <div><div class="t">${label}</div></div>
    <span class="switch ${on?"on":""}"><i></i></span></button>`;
  const efetiva=horaEfetiva(d.time);
  const notaSilencio=efetiva.empurrada
    ? `<p class="small">Silêncio 22h–8h: dispara às 08:00${efetiva.seguinte
        ? (kind==="diario"?" do dia seguinte, como resumo de ontem":" do dia seguinte"):""}.</p>`
    : "";
  const campoHora=`<div class="field mt"><label>Horário</label>
      <button type="button" class="date-field" data-action="reminder-time">${icon("clock")}<span>${d.time}</span><span class="chev">${icon("chevron-right")}</span></button>${notaSilencio}</div>`;
  const campoAntes=`<div class="field"><label>Antecedência</label><div class="chips">
      ${[["dia","No dia"],["antes","1 dia antes"],["ambos","Os dois"]].map(([v,l])=>
        `<button class="chip ${d.before===v?"on":""}" data-action="reminder-antes" data-v="${v}">${l}</button>`).join("")}
    </div></div>`;
  let body=sw("Ligado","on",d.on);
  if(kind==="vencimento") body+=campoHora+campoAntes+sw("Resumo de atrasados","overdue",d.overdue);
  else if(kind==="receita") body+=campoHora+campoAntes;
  else if(kind==="orcamento"){
    body+=`<div class="field mt"><label>Limite do alerta · <b id="remPctVal">${d.budgetPct}%</b></label>
      <div class="lf-slider" id="remSlider"></div>
      <p class="small">Ao estourar o limite, avisa de novo.</p></div>`;
  }
  else if(kind==="diario")
    body+=campoHora+`<p class="small">Só com movimento no dia, vencimento ou receita amanhã.</p>`;
  else body+=campoHora;
  openSheet(`<h2>${REMINDER_KINDS[kind].titulo}</h2>${body}
    <button class="pill-btn" data-action="reminder-apply" style="width:100%;margin-top:16px">Aplicar</button>`);
  const remSlider=$("#remSlider");
  if(remSlider) makeSlider(remSlider,{min:50,max:100,step:5,
    value:ui.reminderDraft.budgetPct,format:v=>v+"%",
    onInput:v=>{ ui.reminderDraft.budgetPct=v;
      const lbl=$("#remPctVal"); if(lbl) lbl.textContent=v+"%"; }});
}
/* Perfil na estrutura modelo: Full Page (esconde cabeçalho e nav),
   cartão do usuário abre Editar perfil, subcampos do nicho e bloco
   Sobre abrem full pages próprias, selo Sair/Excluir sem versão. */
const usernameOf = () => state.username ||
  normText(state.userName).replace(/[^a-z0-9]+/g,".").replace(/^\.+|\.+$/g,"") || "usuario";
const avatarFace = cls => state.photo
  ? `<span class="avatar-face ${cls}"><img src="${state.photo}" alt=""></span>`
  : `<span class="avatar-face ${cls}">${esc(initials(state.userName))}</span>`;
const perfilBar = (titulo,acao) => `<div class="fullpage-bar">
  <button class="backbtn" data-action="${acao}" aria-label="Voltar">${icon("chevron-left")}</button>
  <h2>${titulo}</h2><span class="ghost"></span></div>`;
const perfilRow = (icone,titulo,pagina,valor="") => `<button class="row perfil-row" data-action="perfil-open" data-v="${pagina}">
  <span class="ric">${icon(icone)}</span><span class="rt"><b>${titulo}</b></span>
  ${valor?`<span class="val">${valor}</span>`:""}<span class="chev">${icon("chevron-right")}</span></button>`;
const lastBackupLabel = () => {
  if(!state.lastBackup) return "Nunca";
  const d=new Date(state.lastBackup);
  if(isNaN(d)) return "Nunca";
  const hh=String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0");
  return d.toDateString()===new Date().toDateString() ? `Hoje · ${hh}`
    : `${fmtDate(state.lastBackup.slice(0,10))}/${state.lastBackup.slice(0,4)} · ${hh}`;
};

/* Documentos legais internos (v0.47.0; aceite v0.47.1): conteúdo
   fiel aos arquivos guardados (js/legal.js), contato
   lehermfy@gmail.com. No Perfil abrem como full page do detalhe;
   no login, no aceite e no link interno dos Termos abrem full page
   sobre a tela atual, com voltar/foco/rolagem restaurados. */
function legalDocHTML(kind){
  const doc=(window.HermfyLegalDocs||{})[kind];
  if(!doc) return `<div class="card pad"><p class="prose">Documento indisponível.</p></div>`;
  return `<article class="legal-doc card pad" aria-label="${esc(doc.title)}">${doc.html}</article>`;
}
let legalStack=[], legalTrigger=null;
function paintLegalOverlay(){
  const el=$("#legalPage"); if(!el||!legalStack.length) return;
  const kind=legalStack[legalStack.length-1].kind;
  const doc=(window.HermfyLegalDocs||{})[kind]||{title:"Documento",html:""};
  el.setAttribute("aria-label",doc.title);
  el.innerHTML=`<div class="legal-page-inner">
    <div class="fullpage-bar">
      <button class="backbtn" type="button" data-legal-back aria-label="Voltar">${icon("chevron-left")}</button>
      <h2>${esc(doc.title)}</h2><span class="ghost"></span></div>
    <article class="legal-doc card pad">${doc.html}</article></div>`;
  el.querySelector("[data-legal-back]").onclick=()=>backStack.dismiss("legal");
  el.scrollTop=legalStack[legalStack.length-1].scroll||0;
}
function openLegalOverlay(kind,trigger){
  let el=$("#legalPage");
  if(el){ /* link interno: empilha e voltar retorna ao documento anterior */
    const atual=legalStack[legalStack.length-1];
    if(atual) atual.scroll=el.scrollTop||0;
    legalStack.push({kind,scroll:0});
    paintLegalOverlay(); el.scrollTop=0;
    const back=el.querySelector("[data-legal-back]");
    if(back) back.focus({preventScroll:true});
    syncLayers(); return;
  }
  legalTrigger=trigger||document.activeElement;
  legalStack=[{kind,scroll:0}];
  el=document.createElement("section");
  el.id="legalPage"; el.className="legal-page";
  el.setAttribute("role","dialog"); el.setAttribute("aria-modal","true");
  document.body.appendChild(el);
  paintLegalOverlay();
  backStack.open("legal",closeLegalOverlay);
  syncLayers();
  const back=el.querySelector("[data-legal-back]");
  if(back) back.focus({preventScroll:true});
}
function closeLegalOverlay(){
  const el=$("#legalPage");
  if(legalStack.length>1){ /* voltar um documento por vez */
    legalStack.pop(); paintLegalOverlay();
    const link=el&&el.querySelector('[data-action="legal-open"]');
    if(link) link.focus({preventScroll:true});
    syncLayers(); return false; /* veto: camada continua aberta */
  }
  legalStack=[];
  if(el) el.remove();
  syncLayers();
  if(legalTrigger&&legalTrigger.isConnected&&legalTrigger.focus)
    legalTrigger.focus({preventScroll:true});
  legalTrigger=null;
}
/* Aceite dos Termos + Política (v0.47.1, cobrança dele: a caixa
   não apareceu). Aceite mora no estado local (vai no backup como
   registro), com versão do par de documentos + data/hora. Versão
   nova dos documentos pede aceite novo. Importar backup não
   transfere aceite entre aparelhos: vale o aceite deste aparelho. */
const legalVersion = () => window.HermfyLegalVersion || "2026-12-27";
const hasLegalAcceptance = () => !!(state.legalAcceptance
  && state.legalAcceptance.version===legalVersion());
/* Aceite só vale persistido: se salvar falhar (ou o storage
   engolir a escrita), volta o aceite anterior e devolve false —
   quem chamou mantém login/gate na tela com erro, sem entrar
   como se tivesse registrado e sem loop silencioso no próximo
   boot. O toast genérico de save() não serve aqui: atrás da
   entrada ele manda exportar backup que a pessoa não alcança. */
function recordLegalAcceptance(){
  const anterior=state.legalAcceptance;
  state.legalAcceptance={version:legalVersion(),
    acceptedAt:new Date().toISOString()};
  let persistido=false;
  if(save({semToast:true})){
    try{ const salvo=JSON.parse(localStorage.getItem(KEY));
      persistido=!!(salvo&&salvo.legalAcceptance
        &&salvo.legalAcceptance.version===legalVersion()
        &&salvo.legalAcceptance.acceptedAt
          ===state.legalAcceptance.acceptedAt);
    }catch(e){ persistido=false; }
  }
  if(!persistido){ state.legalAcceptance=anterior||null; return false; }
  return true;
}
/* Entrada: login v0.48.2 (fundo limpo, ondas no topo, sem Cash,
   headline editorial) e gate de aceite v0.47.4 (Cash protagonista
   sobre o background dele) na mesma linguagem — Hermfy discreto,
   botões pílula iguais, aceite no rodapé ao continuar/aceitar,
   sem checkbox. Alternador de tema persiste a preferência. */
const entryTopHTML = () => `
    <div class="entry-topbar">
      <div class="entry-brand">Hermfy<i>.</i></div>
      <button class="entry-theme" type="button"
        aria-label="Alternar tema claro e escuro"
        aria-pressed="${state.theme==="dark"}">${icon(state.theme==="dark"?"sun":"moon")}</button>
    </div>`;
/* Rodapé em duas linhas (texto / links): alvo de toque de 44px
   nos links sem um invadir a linha do outro. Texto é o mesmo. */
const entryLegalHTML = (verbo) => `
    <p class="entry-error" role="alert" hidden></p>
    <p class="entry-legal"><span class="entry-legal-text">Ao ${verbo}, você concorda com os</span>
      <span class="entry-legal-links"><button type="button"
        data-entry-legal="termos">Termos de Uso</button><span>e a</span><span
        class="nowrap"><button type="button"
        data-entry-legal="privacidade">Política de Privacidade</button></span></span></p>`;
const entryCashHTML = () => `
    <div class="entry-stage"><img class="entry-cash" src="icons/login-cash.webp"
      alt="Cash, mascote do Hermfy" draggable="false"></div>`;
function wireEntry(root){
  const tema=root.querySelector(".entry-theme");
  if(tema) tema.onclick=()=>{
    state.theme=state.theme==="dark"?"light":"dark";
    tema.setAttribute("aria-pressed",String(state.theme==="dark"));
    tema.innerHTML=icon(state.theme==="dark"?"sun":"moon");
    save(); render();
  };
  root.querySelectorAll("[data-entry-legal]").forEach(btn=>{
    btn.onclick=()=>openLegalOverlay(btn.dataset.entryLegal,btn);
  });
  /* Cash feliz já baixado pro toque no Continuar/Aceitar */
  if(typeof Image!=="undefined"){ const pre=new Image();
    pre.src="icons/login-cash-feliz.webp"; }
}
function entryFeliz(root){
  const cash=root.querySelector(".entry-cash");
  if(cash) cash.src="icons/login-cash-feliz.webp";
}
/* Falha ao salvar: Cash volta ao normal (não entrou), botões
   voltam ao estado de antes do toque e o erro fica na tela,
   claro, até a próxima tentativa dar certo. */
function entryErro(root,msg){
  const cash=root.querySelector(".entry-cash");
  if(cash) cash.src="icons/login-cash.webp";
  const erro=root.querySelector(".entry-error");
  if(erro){ erro.textContent=msg; erro.hidden=false; }
}
function entryLimparErro(root){
  const erro=root.querySelector(".entry-error");
  if(erro){ erro.textContent=""; erro.hidden=true; }
}
/* Trava tudo durante a saída e devolve a função que destrava
   exatamente como estava (Em breve segue disabled). */
function entryTravar(root,principal){
  const botoes=[...root.querySelectorAll("button")];
  const estavam=botoes.map(b=>b.disabled);
  botoes.forEach(b=>b.disabled=true);
  if(principal) principal.disabled=true;
  return ()=>{
    botoes.forEach((b,i)=>b.disabled=estavam[i]);
    if(principal) principal.disabled=false;
  };
}
/* Exportar backup: lastBackup só depois do disparo do download;
   nome com a data local. Exportar não aceita termos por ninguém. */
function exportBackup(){
  try{
    const blob=new Blob([JSON.stringify(state,null,2)],
      {type:"application/json"});
    const link=document.createElement("a");
    link.href=URL.createObjectURL(blob);
    link.download=`hermfy-backup-${todayISO()}.json`;
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(()=>URL.revokeObjectURL(link.href),1000);
  }catch(e){ toastWarn("Não consegui exportar o backup neste aparelho.");
    return false; }
  state.lastBackup=new Date().toISOString();
  save(); render(); toast("Backup exportado.");
  return true;
}
/* Excluir meus dados (Perfil e gate): confirmação destrutiva,
   desliga o push, zera e volta ao login sem toast sobre ele.
   Se desligar o push falhar no servidor, o erro fica pendente
   (push.js tenta de novo) e aparece na tela de login. */
function confirmDeleteData(){
  confirmModal({titulo:"Excluir meus dados?",
    texto:"Todos os lançamentos, categorias e ajustes somem deste aparelho, e os lembretes são desativados. Não é possível desfazer.",
    confirmar:"Excluir",
    onConfirm:async()=>{
      limparToasts();
      let pushOk=true;
      if(window.LeFlowPush&&window.LeFlowPush.disable){
        try{ pushOk=await window.LeFlowPush.disable({silent:true}); }
        catch(e){ pushOk=false; }
      }
      const fresh=seed(); fresh.theme=state.theme; state=fresh;
      ui.planEditId=null; ui.planIdx=0; ui.orcIdx=0; ui.filters={};
      ui.query=""; ui.extratoEscopo=null; ui.month=thisMonth();
      try{ localStorage.removeItem(LOGIN_KEY); }catch(e){}
      save(); clearScreenLayers();
      const gate=$("#legalAccept"); if(gate) gate.remove();
      ui.screen="inicio"; window.scrollTo(0,0); render();
      maybeEntryGate();
      if(!pushOk){
        const login=$("#login");
        if(login) entryErro(login,"Seus dados foram excluídos, mas não "
          +"consegui desativar os lembretes no servidor. Eles serão "
          +"desativados na próxima tentativa — ou em Perfil › "
          +"Notificações, depois de entrar.");
      }
    }});
}
/* Quem já entrou antes dos documentos aceita uma vez, bloqueante,
   antes de acessar o app. Sair volta ao login sem apagar dados. */
function maybeLegalAcceptance(){
  if(hasLegalAcceptance()) return false;
  limparToasts();
  let el=$("#legalAccept");
  if(el) el.remove();
  el=document.createElement("div"); el.id="legalAccept";
  el.className="legal-gate entry"; el.setAttribute("role","dialog");
  el.setAttribute("aria-modal","true");
  el.setAttribute("aria-labelledby","legalGateTitle");
  el.innerHTML=`<div class="entry-screen">
    <div class="entry-veil"></div>
    <div class="entry-shape s1"></div><div class="entry-shape s2"></div>
    <div class="entry-shape s3"></div>
    ${entryTopHTML()}
    ${entryCashHTML()}
    <h2 class="entry-headline" id="legalGateTitle">Antes de continuar</h2>
    <div class="entry-actions">
      <button class="login-btn primary legal-gate-accept"
        type="button">Aceitar e continuar</button>
      <button class="login-btn secondary legal-gate-exit"
        type="button">Sair</button>
    </div>
    <div class="entry-gate-tools">
      <button type="button" class="legal-gate-export">Exportar backup</button>
      <span aria-hidden="true">·</span>
      <button type="button" class="legal-gate-delete">Excluir meus dados</button>
    </div>
    ${entryLegalHTML("aceitar")}
  </div>`;
  document.body.appendChild(el);
  wireEntry(el);
  const acceptBtn=el.querySelector(".legal-gate-accept");
  const exitBtn=el.querySelector(".legal-gate-exit");
  acceptBtn.onclick=()=>{
    if(acceptBtn.disabled) return;
    entryLimparErro(el);
    entryFeliz(el);
    const destravar=entryTravar(el,acceptBtn);
    if(!recordLegalAcceptance()){
      destravar();
      entryErro(el,"Não consegui salvar seu aceite neste aparelho. "
        +"Libere espaço ou permita o armazenamento do navegador "
        +"e toque em Aceitar e continuar de novo.");
      return;
    }
    /* Cash feliz visível ~420ms; onboarding só depois que o gate
       sai da tela — antes ele nascia atrás/inert e cobria o Cash.
       Com movimento reduzido, sai sem espera. */
    setTimeout(()=>el.classList.add("saindo"),semMotion()?0:420);
    setTimeout(()=>{ el.remove(); syncLayers(); maybeOnboarding(); },
      semMotion()?0:680);
  };
  el.querySelector(".legal-gate-export").onclick=()=>exportBackup();
  el.querySelector(".legal-gate-delete").onclick=()=>confirmDeleteData();
  exitBtn.onclick=()=>{
    el.querySelectorAll("button").forEach(b=>b.disabled=true);
    limparToasts();
    try{ localStorage.removeItem(LOGIN_KEY); }catch(e){}
    el.remove(); syncLayers(); maybeLogin();
  };
  requestAnimationFrame(()=>el.classList.add("open"));
  syncLayers();
  return true;
}
/* Porta de entrada única: login (aceite ao continuar) → aceite de
   quem já entrou → onboarding. Ninguém acessa sem aceite vigente. */
function maybeEntryGate(){
  if(maybeLogin()) return true;
  if(maybeLegalAcceptance()) return true;
  maybeOnboarding();
  return false;
}
function screenPerfil(){
  return `${perfilBar("Perfil","perfil-back")}
  <button class="usercard" data-action="edit-profile" aria-label="Editar o perfil">
    ${avatarFace("big")}
    <span class="who"><b>${esc(state.userName.trim()||"Seu perfil")}</b><span>@${esc(usernameOf())}</span></span>
    <span class="edit">${icon("pencil")}</span>
  </button>
  <p class="section-title">Conta</p>
  <div class="card perfil-card">
    ${perfilRow("wallet","Contas","contas")}
    ${perfilRow("bell","Notificações","notificacoes")}
    ${perfilRow("banknote","Saldo inicial","saldo",money(state.initialBalance))}
  </div>
  <p class="section-title">Sobre</p>
  <div class="card perfil-card">
    ${perfilRow("file-text","Termos de Uso","termos")}
    ${perfilRow("lock","Política de Privacidade","privacidade")}
    <div class="row perfil-row static">
      <span class="ric">${icon("info")}</span>
      <span class="rt"><b>Versão do aplicativo</b></span>
      <span class="val">v${VERSION}</span></div>
    ${perfilRow("database","Backup","backup",lastBackupLabel())}
    <button class="row perfil-row" data-action="tutorial-open">
      <span class="ric">${icon("rotate-cw")}</span>
      <span class="rt"><b>Tutorial</b></span>
      <span class="chev">${icon("chevron-right")}</span>
    </button>
  </div>
  <div class="seal">
    <button class="btn-outline" data-action="logout">Sair</button>
    <button class="seal-delete" data-action="delete-account">Excluir meus dados</button>
  </div>
  <p class="copyright">© ${new Date().getFullYear()} Leduard</p>`;
}
function screenPerfilDetalhe(){
  const kind=ui.perfilPage||"contas";
  const titulos={contas:"Contas",notificacoes:"Notificações",saldo:"Saldo inicial",
    termos:"Termos de Uso",privacidade:"Política de Privacidade",
    backup:"Backup"};
  let body="";
  if(kind==="contas"){
    body=`<section class="card" style="margin-top:0">
    <p class="small">A marcada é a conta padrão do registro rápido.</p>
    ${state.accounts.map(a=>`<div class="acc-row"><button class="row radio-row ${state.defaultAccountId===a.id?"on":""}"
        data-action="default-account" data-id="${a.id}" role="radio" aria-checked="${state.defaultAccountId===a.id}">
      <span class="radio"><i></i></span>
      <div class="main"><div class="name">${esc(a.name)}</div>
      <div class="meta">Saldo efetivado</div></div>
      <div class="val">${money(accountBalance(a.id))}</div></button>
      <button class="acc-edit" data-action="account-edit" data-id="${a.id}"
        aria-label="Renomear conta ${esc(a.name)}">${icon("pencil")}</button></div>`).join("")}
    <div class="div-edit">
      <input id="newAccountName" placeholder="Nova conta" aria-label="Nome da nova conta" style="grid-column:1/3">
      <button class="add" data-action="account-add" aria-label="Adicionar conta">${icon("plus")}</button></div></section>`;
  }else if(kind==="notificacoes"){
    /* Push (permissão neste aparelho) e lembretes (agenda) são
       camadas distintas: dois grupos E+F (auditoria v0.39.0). */
    body=`<p class="section-title" style="margin-top:0">Permissão</p>
    <section class="card perfil-card"><div id="pushSection"></div></section>
    <p class="section-title">Lembretes</p>
    <section class="card perfil-card">
    ${Object.keys(REMINDER_KINDS).map(reminderRow).join("")}
    </section>
    <p class="section-title">Regras</p>
    <section class="card perfil-card">
    <button class="row reminder-row ${state.notif.quiet?"":"reminder-off"}"
      role="switch" aria-checked="${!!state.notif.quiet}"
      aria-label="Silêncio" data-action="quiet-toggle" data-switch-id="notif-quiet">
      <span class="main"><span class="name">Silêncio</span>
      <span class="meta">22h–8h · espera até as 8h</span></span>
      <span class="reminder-switch"><span class="switch ${state.notif.quiet?"on":""}"><i></i></span></span></button>
    <div class="row reminder-row">
      <span class="main"><span class="name">Agrupar vencimentos</span>
      <span class="meta">Um aviso por tipo, por dia</span></span>
      <span class="rule-on">Sempre</span></div>
    </section>`;
  }else if(kind==="saldo"){
    body=`<section class="card" style="margin-top:0">
    <div class="field"><label for="initialBalance">Saldo inicial (R$)</label>
      <input id="initialBalance" inputmode="decimal"
        value="${state.hide?"":(state.initialBalance/100).toFixed(2).replace(".",",")}"
        placeholder="${state.hide?"••••":"0,00"}"
        aria-label="Saldo inicial${state.hide?", valor oculto — toque para editar":""}"></div>
    <button class="primary" data-action="save-initial" style="margin-top:4px">Salvar</button></section>`;
  }else if(kind==="termos"||kind==="privacidade"){
    body=legalDocHTML(kind);
  }else{
    body=`<section class="card perfil-card backup-card" style="margin-top:0">
    <div class="row perfil-row static"><span class="rt"><b>Último backup</b></span>
    <span class="val">${lastBackupLabel()}</span></div>
    <p class="small backup-note">Tudo fica salvo neste aparelho (navegador).
    Exporte um backup antes de trocar de celular ou limpar o navegador.</p>
    <div class="two mt">
      <button class="ghost-btn" data-action="export" aria-label="Exportar backup">Exportar</button>
      <button class="ghost-btn" data-action="import" aria-label="Importar backup">Importar</button>
    </div></section>`;
  }
  return `${perfilBar(titulos[kind]||"Perfil","detalhe-back")}${body}`;
}
/* Editar perfil (anatomia do modelo): folha drawer, foto 104 com
   câmera, dropdown ancorado, nome de usuário, Salvar + Concluir.
   Fechar com alteração abre "Descartar alterações?" (closeSheet). */
function editDirty(){
  if(!ui.editDraft) return false;
  return ui.editDraft.name!==(state.userName||"")
    || ui.editDraft.username!==usernameOf()
    || ui.editDraft.photo!==state.photo;
}
function syncEditSave(){
  const b=document.querySelector('[data-action="edit-save"]');
  if(b) b.disabled=!editDirty();
}
function openEditProfile(keepDraft=false){
  if(!keepDraft||!ui.editDraft)
    ui.editDraft={name:state.userName||"",username:usernameOf(),photo:state.photo};
  const d=ui.editDraft;
  const face=d.photo
    ? `<span class="avatar-face edit"><img src="${d.photo}" alt=""></span>`
    : `<span class="avatar-face edit">${esc(initials(state.userName))}</span>`;
  openSheet(`<div class="edit-avatar"><span class="cam-wrap">${face}
      <button class="cambtn" data-action="cam-menu" aria-label="Alterar foto do perfil"
        aria-haspopup="menu" aria-expanded="false">${icon("camera")}</button>
      <span class="cam-menu" id="camMenu" hidden role="menu">
        <button data-action="photo-camera" role="menuitem">${icon("camera")}Tirar foto</button>
        <button data-action="photo-gallery" role="menuitem">${icon("image")}Da galeria</button>
        ${d.photo?`<button data-action="photo-adjust" role="menuitem">${icon("crop")}Ajustar enquadramento</button>`:""}
        <span class="sep"></span>
        <button data-action="photo-remove" class="danger" role="menuitem">${icon("trash-2")}Remover foto</button>
      </span></span></div>
    <div class="field edit-field"><label for="nameInput">Nome</label>
      <input id="nameInput" type="text" value="${esc(d.name||"")}" autocomplete="name" placeholder="Seu nome"></div>
    <div class="field edit-field"><label for="usernameInput">Nome de usuário</label>
      <input id="usernameInput" type="text" value="${esc(d.username)}" autocomplete="off" spellcheck="false"></div>
    <div class="edit-actions">
      <button class="primary" data-action="edit-save" style="margin-top:0" ${editDirty()?"":"disabled"}>Salvar</button>
      <button class="ghost-btn edit-concluir" data-action="close-sheet">Concluir</button>
    </div>`,{head:`<button class="backbtn" data-action="close-sheet" aria-label="Voltar">${icon("chevron-left")}</button>
      <h3>Editar perfil</h3>
      <button class="sheet-close" data-action="close-sheet" aria-label="Fechar">${icon("x")}</button>`});
  const inp=$("#usernameInput");
  if(inp&&inp.addEventListener) inp.addEventListener("input",()=>{
    ui.editDraft.username=inp.value.trim().replace(/^@+/,"");
    syncEditSave(); });
  const nomeInp=$("#nameInput");
  if(nomeInp&&nomeInp.addEventListener) nomeInp.addEventListener("input",()=>{
    ui.editDraft.name=nomeInp.value; syncEditSave(); });
  syncEditSave();
}
let camTimer=null;
function closeCamMenu(){
  backStack.forget("camMenu");
  const menu=$("#camMenu"); if(!menu) return;
  menu.classList.remove("open");
  const btn=document.querySelector("[data-action='cam-menu']");
  if(btn) btn.setAttribute("aria-expanded","false");
  clearTimeout(camTimer);
  camTimer=setTimeout(()=>{ if(!menu.classList.contains("open")) menu.hidden=true; },130);
  syncLayers();
}
function toggleCamMenu(btn){
  const menu=$("#camMenu"); if(!menu) return;
  if(menu.classList.contains("open")){ closeCamMenu(); return; }
  clearTimeout(camTimer);
  menu.hidden=false;
  backStack.open("camMenu",closeCamMenu);
  btn.setAttribute("aria-expanded","true");
  requestAnimationFrame(()=>requestAnimationFrame(()=>menu.classList.add("open")));
  syncLayers();
}
function applyDraftPhoto(photo,msg,info=false){
  const anterior=ui.editDraft.photo;
  ui.editDraft.photo=photo;
  openEditProfile(true);
  toast(msg,{info,undo:()=>{ if(ui.editDraft){ ui.editDraft.photo=anterior;
    openEditProfile(true); toast("Foto restaurada."); } }});
}
/* Tela de ajuste da foto (opção A dele): círculo fixo no formato do
   avatar, arrastar + pinça/slider de zoom. Confirmar recorta 512px
   e entra no rascunho do Editar perfil; cancelar não muda nada. */
let cropState=null;
function cropRect(W,H,D,tx,ty,z){
  const escala=(D/Math.min(W,H))*z, lado=D/escala;
  return {sx:W/2+(-D/2-tx)/escala, sy:H/2+(-D/2-ty)/escala, lado};
}
function openCrop(img,W,H){
  closeCrop();
  const D=Math.min(320,Math.round(window.innerWidth*0.78));
  cropState={img,W,H,D,tx:0,ty:0,z:1,pointers:new Map(),pinch:0};
  const el=document.createElement("div");
  el.id="cropScreen"; el.className="crop-screen"; el.setAttribute("role","dialog");
  el.setAttribute("aria-label","Ajustar foto do perfil");
  el.innerHTML=`<div class="crop-head"><button class="backbtn" data-action="crop-cancel" aria-label="Cancelar ajuste">${icon("chevron-left")}</button>
      <h3>Ajustar foto</h3><span class="crop-ghost"></span></div>
    <div class="crop-stage" id="cropStage" style="width:${D}px;height:${D}px">
      <img id="cropImg" alt=""></div>
    <p class="crop-hint">Arrasta a foto e usa o zoom pra enquadrar</p>
    <label class="crop-zoom">Zoom
      <input id="cropZoom" type="range" min="100" max="300" value="100" aria-label="Zoom da foto"></label>
    <div class="crop-actions">
      <button class="ghost-btn" data-action="crop-cancel">Cancelar</button>
      <button class="primary" data-action="crop-confirm" style="margin-top:0">Usar esta foto</button>
    </div>`;
  document.body.appendChild(el);
  backStack.open("crop",closeCrop);
  syncLayers();
  const im=$("#cropImg"); im.src=img.src||img;
  const stage=$("#cropStage");
  const draw=()=>{
    const c=cropState, escala=(c.D/Math.min(c.W,c.H))*c.z;
    const w=c.W*escala, h=c.H*escala;
    c.tx=Math.max(-(w-c.D)/2,Math.min((w-c.D)/2,c.tx));
    c.ty=Math.max(-(h-c.D)/2,Math.min((h-c.D)/2,c.ty));
    im.style.width=w+"px"; im.style.height=h+"px";
    im.style.transform=`translate(calc(-50% + ${c.tx}px),calc(-50% + ${c.ty}px))`;
    const slider=$("#cropZoom"); if(slider) slider.value=Math.round(c.z*100);
  };
  cropState.draw=draw; draw();
  stage.addEventListener("pointerdown",e=>{
    cropState.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(cropState.pointers.size===2){
      const p=[...cropState.pointers.values()];
      cropState.pinch=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);
      cropState.pinchZ=cropState.z;
    }
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener("pointermove",e=>{
    const c=cropState, ant=c.pointers.get(e.pointerId); if(!ant) return;
    c.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(c.pointers.size===2&&c.pinch>0){
      const p=[...c.pointers.values()];
      const dist=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);
      c.z=Math.max(1,Math.min(3,c.pinchZ*dist/c.pinch));
    }else if(c.pointers.size===1){
      c.tx+=e.clientX-ant.x; c.ty+=e.clientY-ant.y;
    }
    draw();
  });
  const solta=e=>{ cropState.pointers.delete(e.pointerId); cropState.pinch=0; };
  stage.addEventListener("pointerup",solta);
  stage.addEventListener("pointercancel",solta);
  $("#cropZoom").addEventListener("input",e=>{ cropState.z=e.target.value/100; draw(); });
}
function closeCrop(){
  backStack.forget("crop");
  const el=$("#cropScreen"); if(el) el.remove();
  cropState=null;
  syncLayers();
}
function confirmCrop(){
  const c=cropState; if(!c) return;
  const {sx,sy,lado}=cropRect(c.W,c.H,c.D,c.tx,c.ty,c.z);
  const canvas=document.createElement("canvas");
  canvas.width=512; canvas.height=512;
  canvas.getContext("2d").drawImage(c.img,sx,sy,lado,lado,0,0,512,512);
  const foto=canvas.toDataURL("image/jpeg",0.85);
  closeCrop();
  applyDraftPhoto(foto,"Foto aplicada.");
}
function handlePhotoFile(file){
  if(!file||!ui.editDraft) return;
  const url=URL.createObjectURL(file);
  const img=new Image();
  img.onload=()=>{ openCrop(img,img.naturalWidth,img.naturalHeight); };
  img.onerror=()=>{ URL.revokeObjectURL(url); toastWarn("Não consegui ler essa imagem."); };
  img.src=url;
}
function adjustCurrentPhoto(){
  if(!ui.editDraft||!ui.editDraft.photo) return;
  const img=new Image();
  img.onload=()=>openCrop(img,img.naturalWidth,img.naturalHeight);
  img.onerror=()=>toastWarn("Não consegui ler essa imagem.");
  img.src=ui.editDraft.photo;
}
function openSheet(html,opts){
  closeSelect(false,true);
  backStack.forget("camMenu"); /* menu da câmera mora dentro da folha */
  const prevSwitches=captureSwitches($("#sheet"));
  const s=$("#sheet"); s.dataset.dragClose=(opts&&opts.dragClose)||110;
  /* classe da folha (ex.: form-sheet) não vaza pra próxima folha */
  s.classList.remove("form-sheet","form-min","notif-sheet");
  if(opts&&opts.cls) s.classList.add(opts.cls);
  s.innerHTML=(opts&&opts.head)
    ? `<div class="sheet-grab"><div class="handle"></div></div><div class="sheet-head">${opts.head}</div>${html}`
    : `<div class="sheet-grab"><div class="handle"></div><button class="sheet-x" data-action="close-sheet" aria-label="Fechar">${icon("x")}</button></div>${html}`;
  s.classList.add("open"); s.setAttribute("aria-hidden","false");
  /* Voltar fecha a folha — salvo veto (descartar alterações) ou
     troca de conteúdo (categoria/conta criada volta pro formulário):
     folha segue aberta, camada fica. */
  backStack.open("sheet",()=>{
    closeSheet();
    return $("#sheet").classList.contains("open")?false:undefined;
  });
  $("#sheetBack").classList.add("open");
  syncLayers();
  animateSwitches(prevSwitches,s);
  if(opts&&opts.cls==="form-sheet") initFormSaveScroll(s);
}
function closeSheet(){
  /* Editar perfil com alteração não salva (regra nova dele,
     2026-12-27): X, voltar, fora, arrasto, Esc e Concluir abrem o
     modal da biblioteca "Descartar alterações?" — Continuar
     editando mantém o rascunho, Descartar fecha e restaura. O
     toast de bloqueio saiu desta tela. */
  if(editDirty()){
    if(!$("#modal").classList.contains("open"))
      confirmModal({titulo:"Descartar alterações?",
        texto:"Você alterou o perfil e ainda não salvou. Descartar volta ao que estava salvo.",
        confirmar:"Descartar",cancelar:"Continuar editando",
        tipo:"perigo",tipoIcone:"neutro",icone:"pencil",
        onConfirm:()=>{ ui.editDraft=null; closeSheet(); render(); }});
    return false;
  }
  if(ui.catReturnForm){ ui.catReturnForm=false; reopenFormFromDraft(); return true; }
  if(ui.accReturnForm){ ui.accReturnForm=false; reopenFormFromDraft(); return true; }
  /* Nova divisão só existe ao Salvar: fechar a folha por qualquer
     caminho (X, voltar, fora, arrasto, Esc) sem salvar restaura o
     snapshot inteiro de antes do plan-add — percentuais cedidos e
     índices das pilhas inclusos, sem divisão fantasma. Salvar limpa
     a pendência antes de fechar, então não cai aqui. */
  const novaPendente=ui.planNovaPendente;
  if(novaPendente){
    ui.planNovaPendente=null;
    const s=JSON.parse(novaPendente.snap);
    state.divisions=s.divisions; state.categories=s.categories;
    state.budgetTransfers=s.budgetTransfers;
    ui.planIdx=novaPendente.planIdx; ui.orcIdx=novaPendente.orcIdx;
    ui.planSheetId=null; ui.planEditId=null;
    save();
  }
  closeSelect(false,true);
  hideDescSug(true);
  backStack.forget("camMenu");
  backStack.forget("sheet");
  ui.editDraft=null; ui.formDraft=null;
  $("#sheet").classList.remove("open","form-sheet","form-min","notif-sheet");
  $("#sheet").setAttribute("aria-hidden","true");
  $("#sheetBack").classList.remove("open"); ui.editingId=null;
  syncLayers();
  if(novaPendente){ render();
    const btn=document.querySelector('[data-action="plan-add"]');
    if(btn&&btn.focus) btn.focus({preventScroll:true}); }
}

/* Select da biblioteca Ui-Ux Elementos (variante A · Lista ancorada,
   v0.31.0): substitui o select nativo, que no Android abre o painel
   do sistema fora da identidade. Linha 68px ícone+label 12+valor 17+
   chevron girando; caixa radius 12 com anel de foco; lista da mesma
   largura nascendo do campo (180 entra/120 sai, flip para cima sem
   espaço abaixo), item 52px, selecionado fundo suave+check, lista
   longa com busca em pílula. Criar mora DENTRO da lista, no fim
   separado por divisor — campo sem botão +, nunca duplicado (regra
   dele, 2026-12-22). O valor mora num input oculto com o mesmo id de
   antes: salvar/transferir/categoria leem igual, dado não muda. */
const selRegistry={};
let selOpen=null, selCloseTimer=null;
function selField({id,label,icone,options,value,variant="row",createLabel,createAction,change}){
  const opts=options.map(o=>({value:String(o[0]),label:o[1],meta:o[2]||"",color:o[3]||""}));
  const sel=opts.find(o=>o.value===String(value))||opts[0]||{value:"",label:""};
  selRegistry[id]={label,options:opts,createLabel:createLabel||"",
    createAction:createAction||"",searchable:opts.length>6,change:change||""};
  const hidden=`<input type="hidden" id="${id}" value="${esc(sel.value)}">`;
  const attrs=`data-action="sel-open" data-id="${id}" aria-haspopup="listbox" aria-expanded="false" aria-label="${esc(label)}: ${esc(sel.label)}"`;
  if(variant==="box") return `<div class="sel-box-wrap" data-sel="${id}">
    <button type="button" class="form-box sel-trigger" ${attrs}>
      <span class="form-lbl">${label}</span>
      <span class="form-box-val">${icon(icone)}<span class="sel-val">${esc(sel.label)}</span><span class="sel-chev">${icon("chevron-down")}</span></span>
    </button>${hidden}</div>`;
  if(variant==="field") return `<div class="field" data-sel="${id}">
    <label>${label}</label>
    <button type="button" class="sel-field-trigger sel-trigger" ${attrs}>${sel.color?`<span class="sel-dot" style="background:${sel.color}"></span>`:icon(icone)}<span class="sel-val">${esc(sel.label)}</span><span class="sel-chev">${icon("chevron-down")}</span></button>${hidden}</div>`;
  return `<div class="form-row sel-row" data-sel="${id}">
    <button type="button" class="sel-trigger sel-row-trigger" ${attrs}>
      ${icon(icone)}<span class="grow"><span class="form-lbl">${label}</span><span class="sel-val">${esc(sel.label)}</span></span>
      <span class="sel-chev">${icon("chevron-down")}</span>
    </button>${hidden}</div>`;
}
function setSelValue(id,value){
  const hidden=$("#"+id); if(hidden) hidden.value=value;
  const reg=selRegistry[id]; if(!reg) return;
  const opt=reg.options.find(o=>o.value===String(value));
  const wrap=document.querySelector(`[data-sel="${id}"]`);
  if(wrap&&opt){
    const v=wrap.querySelector(".sel-val"); if(v) v.textContent=opt.label;
    const dot=wrap.querySelector(".sel-dot");
    if(dot&&opt.color) dot.style.background=opt.color;
    const t=wrap.querySelector(".sel-trigger");
    if(t) t.setAttribute("aria-label",`${reg.label}: ${opt.label}`);
  }
  /* Categoria manda na Divisão (comportamento de antes, editável) */
  if(reg.change==="form-category"){
    const c=state.categories.find(x=>x.id===value);
    if(c&&$("#fDivision")) setSelValue("fDivision",c.divisionId);
  }
}
function selPopEl(){
  let pop=$("#selPop");
  if(!pop){ pop=document.createElement("div"); pop.id="selPop";
    pop.className="sel-pop"; pop.hidden=true; document.body.appendChild(pop); }
  return pop;
}
function selOptionsHTML(id,query,current){
  const reg=selRegistry[id]; if(!reg) return "";
  const q=normText(String(query||"").trim());
  const list=reg.options.filter(o=>!q||normText(o.label).includes(q));
  if(!list.length) return `<div class="sel-empty">Nada encontrado</div>`;
  return list.map(o=>{
    const selected=o.value===String(current);
    return `<button type="button" class="sel-opt" role="option" data-action="sel-pick" data-v="${esc(o.value)}" aria-selected="${selected}">
      ${o.color?`<span class="sel-dot" style="background:${o.color}"></span>`:""}<span class="sel-opt-label">${esc(o.label)}</span>
      ${o.meta?`<span class="sel-meta">${esc(o.meta)}</span>`:""}
      <span class="sel-check" aria-hidden="true">${selected?icon("check"):""}</span>
    </button>`;}).join("");
}
function paintSelPop(justOpened){
  if(!selOpen) return;
  const pop=selPopEl(), reg=selRegistry[selOpen.id];
  const current=($("#"+selOpen.id)||{}).value;
  pop.innerHTML=`
    ${reg.title?`<div class="sel-title">${esc(reg.title)}</div>`:""}
    ${reg.searchable?`<div class="sel-search">${icon("search")}
      <input id="selSearch" type="search" autocomplete="off"
        placeholder="Buscar ${esc(reg.label.toLowerCase())}"
        aria-label="Buscar ${esc(reg.label.toLowerCase())}" value="${esc(selOpen.query)}">
      ${selOpen.query?`<button type="button" class="sel-search-x" data-action="sel-clear-search" aria-label="Limpar busca">${icon("x")}</button>`:""}
    </div>`:""}
    <div class="sel-options${justOpened?" just-opened":""}" id="selListbox" role="listbox" aria-label="${esc(reg.label)}">${selOptionsHTML(selOpen.id,selOpen.query,current)}</div>
    ${reg.createLabel?`<button type="button" class="sel-create" data-action="sel-create">${icon("plus")}<span>${esc(reg.createLabel)}</span></button>`:""}`;
}
function positionSelPop(){
  if(!selOpen||!selOpen.trigger||!selOpen.trigger.getBoundingClientRect) return;
  const pop=selPopEl(), r=selOpen.trigger.getBoundingClientRect();
  const vh=(window.visualViewport&&visualViewport.height)||window.innerHeight||800;
  const vw=window.innerWidth||400;
  /* Campo: lista da mesma largura. Config em botão de ícone
     (Últimas despesas): largura própria ancorada na borda direita
     do botão, mesma anatomia de lista. */
  const reg=selRegistry[selOpen.id];
  const largura=Math.min((reg&&reg.popWidth)||r.width,vw-24);
  pop.style.width=largura+"px";
  pop.style.left=Math.max(12,Math.min(r.right-largura,vw-largura-12))+"px";
  pop.style.visibility="hidden";
  const h=pop.offsetHeight||0;
  const below=vh-r.bottom-12, above=r.top-12;
  const up=h+8>below&&above>below; /* sem espaço abaixo, abre para cima */
  const avail=Math.max(120,(up?above:below)-8);
  pop.style.maxHeight=avail+"px";
  const h2=Math.min(pop.offsetHeight||h,avail);
  pop.style.top=(up?Math.max(12,r.top-8-h2):r.bottom+8)+"px";
  pop.classList.toggle("up",up);
  pop.style.visibility="";
}
function openSelect(id,trigger){
  if(selOpen&&selOpen.id===id){ closeSelect(true); return; }
  if(!selRegistry[id]||!trigger) return;
  hideDescSug(true); closeDropdown();
  if(selCloseTimer){ clearTimeout(selCloseTimer); selCloseTimer=null; }
  if(selOpen&&selOpen.trigger){ selOpen.trigger.classList.remove("open");
    selOpen.trigger.setAttribute("aria-expanded","false"); }
  selOpen={id,trigger,query:""};
  backStack.open("select",()=>closeSelect(true));
  const pop=selPopEl();
  pop.hidden=false; pop.classList.remove("open","closing");
  paintSelPop(true); positionSelPop();
  trigger.classList.add("open"); trigger.setAttribute("aria-expanded","true");
  trigger.setAttribute("aria-controls","selListbox");
  syncLayers();
  requestAnimationFrame(()=>{
    if(!selOpen||selOpen.id!==id) return;
    pop.classList.add("open"); positionSelPop();
    const search=$("#selSearch");
    if(search&&window.matchMedia&&window.matchMedia("(pointer:fine)").matches) search.focus();
    else{
      const sel=pop.querySelector('[role="option"][aria-selected="true"]')
        ||pop.querySelector('[role="option"]');
      if(sel){ sel.focus({preventScroll:true});
        if(sel.scrollIntoView) sel.scrollIntoView({block:"nearest"}); }
    }
  });
}
function closeSelect(returnFocus,instant){
  if(!selOpen) return;
  backStack.forget("select");
  const trigger=selOpen.trigger; selOpen=null;
  if(trigger){ trigger.classList.remove("open");
    trigger.setAttribute("aria-expanded","false");
    if(trigger.removeAttribute) trigger.removeAttribute("aria-controls"); }
  const pop=$("#selPop");
  if(pop){
    pop.classList.remove("open");
    if(instant){ pop.hidden=true; pop.innerHTML=""; pop.classList.remove("closing"); }
    else{ pop.classList.add("closing");
      if(selCloseTimer) clearTimeout(selCloseTimer);
      selCloseTimer=setTimeout(()=>{ selCloseTimer=null;
        if(!selOpen){ pop.hidden=true; pop.innerHTML="";
          pop.classList.remove("closing"); } },120); }
  }
  syncLayers();
  if(returnFocus&&trigger&&trigger.focus) trigger.focus({preventScroll:true});
}
function pickSelect(value){
  if(!selOpen) return;
  const reg=selRegistry[selOpen.id];
  setSelValue(selOpen.id,value);
  closeSelect(true);
  /* Config de Últimas despesas: troca a lista na hora e persiste. */
  if(reg&&reg.change==="ultimas-qtd"&&[5,10,15,20].includes(Number(value))){
    state.ultimasDespesasQtd=Number(value); save(); render();
    const t=document.querySelector("[data-action='sel-open'][data-id='ultimasQtd']");
    if(t&&t.focus) t.focus({preventScroll:true});
  }
}
function selCreate(){
  if(!selOpen) return;
  const {id}=selOpen, reg=selRegistry[id];
  closeSelect(false,true);
  if(reg.createAction==="form-cat-new") openCatFromForm();
  else if(reg.createAction==="form-acc-new") openAccFromForm(id);
}
function handleSelKey(e){
  if(!selOpen) return false;
  const pop=$("#selPop");
  if(e.key==="Escape"){ e.preventDefault(); closeSelect(true); return true; }
  /* Tab não fecha nem vaza: o trap da camada circula dentro da lista */
  if(e.key==="Enter"&&e.target&&e.target.id==="selSearch"){
    e.preventDefault();
    const first=pop&&pop.querySelector('[role="option"]');
    if(first) pickSelect(first.dataset.v);
    return true;
  }
  if(["ArrowDown","ArrowUp","Home","End"].includes(e.key)){
    const items=pop?[...pop.querySelectorAll('[role="option"],.sel-create')]:[];
    if(!items.length) return false;
    e.preventDefault();
    const cur=e.target.closest?e.target.closest('[role="option"],.sel-create'):null;
    const i=items.indexOf(cur);
    const next=e.key==="Home"?0:e.key==="End"?items.length-1
      :i===-1?(e.key==="ArrowDown"?0:items.length-1)
      :(i+(e.key==="ArrowDown"?1:-1)+items.length)%items.length;
    items[next].focus({preventScroll:true});
    if(items[next].scrollIntoView) items[next].scrollIntoView({block:"nearest"});
    return true;
  }
  return false;
}

/* Sino do topo (correção dele, v0.46.1): NÃO é configuração, é
   exibição — caixa de recados do Cash, como a referência que ele
   mandou, na paleta do Hermfy. Configurar continua em
   Perfil › Notificações; aqui só uma engrenagem discreta leva lá. */
const notifUnread=()=>(state.notifications||[]).filter(n=>!n.read).length;
function notifDataRelativa(createdAt){
  const d=new Date(createdAt), hoje=new Date();
  const dia=x=>new Date(x.getFullYear(),x.getMonth(),x.getDate());
  const diff=Math.round((dia(hoje)-dia(d))/86400000);
  if(diff<=0) return "Hoje";
  if(diff===1) return "Ontem";
  return fmtDate(`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`);
}
function notifCardHTML(n){
  const texto=state.hide
    ? (n.genericText||(window.LeFlowReminders
        ? window.LeFlowReminders.inboxGenericText(n.kind)
        : "Ei! Você tem um aviso no Hermfy."))
    : n.text;
  return `<article class="notif-card${n.read?"":" unread"}">
    <button type="button" class="notif-main" data-action="notif-item"
      data-id="${esc(n.key)}"
      aria-label="${n.read?"":"Não lida. "}${esc(texto)}">
      <span class="notif-avatar" aria-hidden="true">
        <img src="icons/cash-feliz.png" alt=""></span>
      <span class="notif-copy">
        <span class="notif-meta">Cash · ${notifDataRelativa(n.createdAt)}</span>
        <span class="notif-text">${esc(texto)}</span>
      </span>
      ${n.read?"":'<span class="notif-dot" aria-hidden="true"></span>'}
    </button>
    <button type="button" class="notif-more" hidden
      data-action="notif-expand" data-id="${esc(n.key)}"
      aria-expanded="false">Ver mais</button>
  </article>`;
}
function notifInboxHTML(){
  const lista=state.notifications||[], naoLidas=notifUnread();
  return `${naoLidas?`<div class="notif-tools">
      <button type="button" class="notif-read-all"
        data-action="notif-read-all">Marcar todas como lidas</button>
    </div>`:""}
  <div class="notif-list">
    ${lista.length?lista.map(notifCardHTML).join("")
      :`<div class="notif-empty">
          <span class="notif-avatar grande" aria-hidden="true">
            <img src="icons/cash-feliz.png" alt=""></span>
          <b>Nada por aqui ainda</b>
          <p>Quando algo pedir sua atenção, eu deixo o recado nesta caixa.</p>
        </div>`}
  </div>`;
}
/* Ver mais só quando o clamp cortou de verdade nesta largura;
   re-mede em resize e ao marcar todas (o ponto sai e o texto alarga) */
function medirVerMais(){
  document.querySelectorAll(".notif-card:not(.expanded)").forEach(card=>{
    const texto=card.querySelector(".notif-text");
    const mais=card.querySelector(".notif-more");
    if(texto&&mais) mais.hidden=texto.scrollHeight<=texto.clientHeight+1;
  });
}
function snapshotOrigem(){
  return {screen:ui.screen,y:window.scrollY||0,
    perfilPage:ui.perfilPage,campoOrigem:ui.campoOrigem,
    filters:JSON.parse(JSON.stringify(ui.filters||{})),query:ui.query,extratoEscopo:ui.extratoEscopo,
    relTab:ui.relTab,planIdx:ui.planIdx,orcIdx:ui.orcIdx};
}
function restaurarOrigem(origem){
  ui.screen=origem.screen||"inicio";
  ui.perfilPage=origem.perfilPage;
  ui.campoOrigem=origem.campoOrigem;
  if(origem.filters) ui.filters=origem.filters;
  if(origem.query!=null) ui.query=origem.query;
  if("extratoEscopo" in origem) ui.extratoEscopo=origem.extratoEscopo;
  if(origem.relTab) ui.relTab=origem.relTab;
  if(origem.planIdx!=null) ui.planIdx=origem.planIdx;
  if(origem.orcIdx!=null) ui.orcIdx=origem.orcIdx;
  render(); restoreScroll(origem.y||0);
  const bell=$("#bellBtn"); if(bell) bell.focus({preventScroll:true});
}
function openNotifInbox(){
  syncInbox(); save(); render();
  ui.notifOrigem=snapshotOrigem();
  openSheet(notifInboxHTML(),{cls:"notif-sheet",head:`
    <h2>Notificações</h2>
    <button type="button" class="sheet-close" data-action="notif-config"
      aria-label="Configurar notificações">${icon("settings")}</button>
    <button type="button" class="sheet-close" data-action="notif-close"
      aria-label="Fechar">${icon("x")}</button>`});
  requestAnimationFrame(medirVerMais);
}
function closeNotifInbox(){
  const origem=ui.notifOrigem||{y:0};
  closeSheet();
  restoreScroll(origem.y||0);
  const bell=$("#bellBtn"); if(bell) bell.focus({preventScroll:true});
}
function openNotifConfig(){
  const origem=ui.notifOrigem||snapshotOrigem();
  closeSheet();
  if(origem.screen==="perfil-detalhe"&&origem.perfilPage==="notificacoes"){
    ui.screen="perfil-detalhe"; ui.perfilPage="notificacoes";
    render(); restoreScroll(origem.y||0); return;
  }
  ui.perfilPage="notificacoes";
  ui.screen="perfil-detalhe"; window.scrollTo(0,0); render();
  const voltar=document.querySelector(".fullpage-bar .backbtn");
  if(voltar) voltar.focus({preventScroll:true});
  backStack.open("perfil-detalhe",()=>restaurarOrigem(origem));
}
function registrarRetornoDestino(origem){
  backStack.open("notif-destino",()=>restaurarOrigem(origem));
}
function openNotifDestination(n){
  const origem=ui.notifOrigem||{screen:"inicio",y:0};
  const params=new URLSearchParams(String(n.url||"").split("?")[1]||"");
  const go=params.get("go"), grupo=params.get("grupo");
  closeSheet();
  if(go==="proximos"){
    if(ui.screen!=="campo-proximos"){
      openCampo("campo-proximos",origem.screen||"inicio");
      ui.campoFocusReturn="#bellBtn";
    }else render();
    if(grupo) requestAnimationFrame(()=>{
      const alvo=document.querySelector(`[data-grupo="${grupo}"]`);
      if(alvo&&alvo.scrollIntoView) alvo.scrollIntoView();
    });
  }else if(go==="plano"){
    clearScreenLayers(); ui.planoFrom=null; ui.screen="plano";
    const i=state.divisions.findIndex(d=>d.id===params.get("divisao"));
    if(i>=0){ ui.planIdx=i; ui.orcIdx=i; }
    window.scrollTo(0,0); render();
    if(origem.screen!=="plano") registrarRetornoDestino(origem);
  }else if(go==="relatorio"){
    clearScreenLayers(); ui.screen="evolucao"; ui.relTab="saldo";
    ui.relAnim={kind:"enter",dir:0};
    window.scrollTo(0,0); render();
    if(origem.screen!=="evolucao") registrarRetornoDestino(origem);
  }else if(go==="perfil-backup"){
    ui.perfilPage="backup"; ui.screen="perfil-detalhe";
    window.scrollTo(0,0); render();
    backStack.open("perfil-detalhe",()=>restaurarOrigem(origem));
  }else if(go==="pendentes"){
    clearScreenLayers(); ui.screen="extrato"; ui.query="";
    ui.filters={status:{values:["pendente"],op:"is"},
      tipo:{values:["transferencia"],op:"isnot"}};
    window.scrollTo(0,0); render(); registrarRetornoDestino(origem);
  }else{
    clearScreenLayers(); ui.screen="inicio"; render();
    restoreScroll(origem.screen==="inicio"?origem.y||0:0);
    if(origem.screen!=="inicio") registrarRetornoDestino(origem);
  }
}
/* Folha de lançamento no desenho dele (v0.24.0): linhas com ícone
   Lucide + divisor, sem caixas; Repetição|Data em caixas radius 12;
   valor tocável abre a calculadora. Divisão (despesa), Tipo de renda
   (receita, sem categoria) e Sem vencimento preservados no mesmo
   estilo, depois dos campos do desenho. Campos de escolha são o
   Select da biblioteca (v0.31.0): criar categoria/conta mora dentro
   da lista, sem botão + na linha. */
const fmtCents = cents => (Math.abs(cents)/100)
  .toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2});
function formHTML(m){
  const type=ui.formType, d=ui.formDraft||{};
  const amountCents=d.amount!=null?d.amount:(m?m.amount:0);
  const descVal=d.desc!=null?d.desc:(m?m.desc:"");
  const selCatId=d.categoryId||(m?m.categoryId:(state.categories[0]||{}).id);
  const selCat=state.categories.find(c=>c.id===selCatId);
  const selDiv=d.divisionId||(m?m.divisionId:(selCat?selCat.divisionId:(state.divisions[0]||{}).id));
  const accountId=d.accountId||(m?m.accountId:state.defaultAccountId);
  const toAccountId=d.toAccountId||(m?m.toAccountId:"reserva");
  const source=d.sourceType||(m?m.sourceType:"variavel");
  const recurrence=d.recurrence!=null?d.recurrence:(m?m.recurrence||"":"");
  const statusOn=d.status?d.status==="efetivada":(!m||m.status==="efetivada");
  const noDueOn=!statusOn&&(d.noDue!=null?d.noDue:!!(m&&m.noDue));
  const dateISO=ui.formDate||d.date||(m?m.date:todayISO());
  const accOpts=()=>state.accounts.map(a=>[a.id,a.name,money(accountBalance(a.id))]);
  const switchRow=(id,switchId,label,icone,on)=>`
    <button class="switch-row form-switch" role="switch" aria-checked="${on}" data-action="form-status" data-switch-id="${switchId}">
      ${icon(icone)}<span class="t">${label}</span>
      <span class="switch ${on?"on":""}" id="${id}"><i></i></span>
    </button>`;
  const repeticaoData=`
    <div class="form-duo">
      ${selField({icone:"repeat",label:"Repetição",id:"fRecurrence",variant:"box",
        options:[["","Não repete"],["mensal","Mensal"]],value:recurrence})}
      <button type="button" class="form-box" data-action="form-date" aria-label="Data">
        <span class="form-lbl">Data</span>
        <span class="form-box-val">${icon("calendar")}<span id="fDateLabel">${fmtDate(dateISO)}/${dateISO.slice(0,4)}</span></span>
      </button>
    </div>`;
  const conta=selField({icone:"landmark",label:"Conta",id:"fAccount",
    options:accOpts(),value:accountId,
    createLabel:"Nova conta",createAction:"form-acc-new"});
  const efetivada=switchRow("fStatus","form-status","Efetivada","circle-check",statusOn)
    +(m&&m.status==="pendente"
      ?`<p class="form-note">Efetivar aqui mantém a data do campo Data. Pelo botão ou deslizando, a data vira hoje.</p>`:"");
  const semVencimento=switchRow("fNoDue","form-nodue","Sem vencimento","clock",noDueOn);
  const middle = type==="transferencia" ? `
    ${selField({icone:"landmark",label:"De",id:"fAccount",
      options:accOpts(),value:accountId,
      createLabel:"Nova conta",createAction:"form-acc-new"})}
    ${selField({icone:"arrow-left-right",label:"Para",id:"fToAccount",
      options:accOpts(),value:toAccountId,
      createLabel:"Nova conta",createAction:"form-acc-new"})}
    ${repeticaoData}
    ${efetivada}
    ${semVencimento}`
  : type==="receita" ? `
    ${repeticaoData}
    ${conta}
    ${efetivada}
    ${selField({icone:"tag",label:"Tipo de renda",id:"fSource",
      options:[["fixa","Fixa"],["variavel","Variável"],["extra","Extraordinária"]],
      value:source})}
    ${semVencimento}`
  : `
    ${repeticaoData}
    ${conta}
    ${efetivada}
    ${selField({icone:"tag",label:"Categoria",id:"fCategory",change:"form-category",
      options:state.categories.map(c=>[c.id,c.name,divName(c.divisionId),catColor(c)]),
      value:selCatId,createLabel:"Nova categoria",createAction:"form-cat-new"})}
    ${selField({icone:"chart-pie",label:"Divisão",id:"fDivision",
      options:state.divisions.map(x=>[x.id,x.name,divMeta(x),divColor(x)]),value:selDiv})}
    ${semVencimento}`;
  const titulo=m?"Editar "+(type==="transferencia"?"transferência":type)
    :type==="transferencia"?"Nova transferência":type==="receita"?"Nova receita":"Nova despesa";
  const saveLabel=m?"Salvar alterações":"Registrar";
  return `<div class="form-scroll" id="formScroll">
  <h2>${titulo}</h2>
  <div class="form-desc-wrap">
  <div class="form-row form-desc-row">${icon("align-left")}
    <input id="fDesc" type="text" autocomplete="off" aria-label="Descrição"
      placeholder="Descrição — ex.: ${type==="despesa"?"Lanche":type==="receita"?"Aulas":"Reserva"}"
      value="${esc(descVal)}"></div>
  ${type==="transferencia"?"":`<div class="desc-sug" id="descSug" hidden></div>`}
  </div>
  <button type="button" class="form-row form-amount-row" data-action="form-amount"
      aria-label="Valor — tocar abre a calculadora">${icon("banknote")}
    <span class="form-amount ${amountCents?"":"zero"}"><span class="rs">R$</span>
      <span class="num" id="fAmountLabel">${state.hide&&amountCents?"••••":fmtCents(amountCents)}</span></span>
    <span class="form-calc-hint">${icon("calculator")}</span>
  </button>
  <input type="hidden" id="fAmount" value="${fmtCents(amountCents)}">
  ${middle}
  ${m?`<button class="danger-btn" data-action="form-delete" style="width:100%;margin-top:8px">Excluir lançamento</button>`:""}
  </div>
  <div class="form-foot">
    <button class="primary form-save" data-action="form-save" aria-label="${saveLabel}" ${amountCents>0?"":"disabled"}>
      <span class="fs-txt">${saveLabel}</span>
      <span class="fs-ico" aria-hidden="true">${icon("check")}</span>
    </button>
  </div>`;
}
function syncFormSave(){
  const b=document.querySelector('[data-action="form-save"]');
  const hidden=$("#fAmount");
  if(b&&hidden) b.disabled=parseMoney(hidden.value)<=0;
}
function openForm(m,type,prefill){
  ui.editingId=m?m.id:null;
  ui.formType=m?m.type:(type||"despesa");
  ui.formDraft=prefill||null;
  ui.formDate=(prefill&&prefill.date)||(m?m.date:todayISO());
  descSugHidden=new Set(); /* X esconde só na sessão desta folha */
  openSheet(formHTML(m),{cls:"form-sheet"});
}
/* Sugestões na descrição (sugestão A dele, v0.29.0): digitando,
   lista ancorada sob a Descrição com lançamentos recentes DO MESMO
   TIPO que casam com o texto — despesa só sugere despesas, receita
   só receitas. Tocar preenche descrição, valor, conta e categoria
   (despesa) / tipo de renda (receita); o resto do rascunho fica. */
let descSugHidden=new Set();
let descSugCloseTimer=null;
function descSuggestions(query){
  if(ui.formType!=="despesa"&&ui.formType!=="receita") return [];
  const q=normText(String(query||"").trim());
  if(q.length<2) return [];
  if(ui.editingId){
    const atual=state.movements.find(m=>m.id===ui.editingId);
    if(atual&&normText(atual.desc)===q) return []; /* ele mesmo, não sugere */
  }
  const byName=new Map();
  state.movements.forEach((m,i)=>{
    if(m.type!==ui.formType) return;
    const key=normText(String(m.desc||"").trim());
    if(!key||!key.includes(q)||descSugHidden.has(key)) return;
    const prev=byName.get(key);
    if(!prev) byName.set(key,{m,i,freq:1});
    else{
      prev.freq++;
      /* fica o lançamento mais recente de cada nome */
      if(m.date>prev.m.date||(m.date===prev.m.date&&i>prev.i)){ prev.m=m; prev.i=i; }
    }
  });
  return [...byName.values()]
    .sort((a,b)=>{
      const pa=normText(a.m.desc).startsWith(q)?0:1;
      const pb=normText(b.m.desc).startsWith(q)?0:1;
      if(pa!==pb) return pa-pb;
      if(a.freq!==b.freq) return b.freq-a.freq;
      if(a.m.date!==b.m.date) return a.m.date<b.m.date?1:-1;
      return b.i-a.i;
    })
    .slice(0,4)
    .map(x=>x.m);
}
const SOURCE_LABEL={fixa:"Fixa",variavel:"Variável",extra:"Extraordinária"};
function renderDescSug(){
  const panel=$("#descSug"), input=$("#fDesc");
  if(!panel||!input) return;
  if(descSugCloseTimer){ clearTimeout(descSugCloseTimer); descSugCloseTimer=null; }
  const list=descSuggestions(input.value);
  if(!list.length){ panel.hidden=true; panel.innerHTML="";
    backStack.forget("descSug"); return; }
  backStack.open("descSug",()=>hideDescSug());
  panel.innerHTML=list.map(m=>{
    const cat=state.categories.find(c=>c.id===m.categoryId);
    const icone=m.type==="receita"?"arrow-down":guessCatIcon(cat||{name:m.desc});
    const sub=m.type==="receita"
      ? `${accName(m.accountId)} · ${SOURCE_LABEL[m.sourceType]||"Variável"}`
      : `${accName(m.accountId)}${cat?" · "+cat.name:""}`;
    return `<div class="desc-sug-item">
      <button type="button" class="desc-sug-main" data-action="desc-sug-pick" data-id="${esc(m.id)}"
        aria-label="Usar ${esc(m.desc)}">
        <span class="desc-sug-ico ${m.type}">${icon(icone)}</span>
        <span class="desc-sug-txt"><b>${esc(m.desc)}</b><span>${esc(sub)}</span></span>
        <span class="desc-sug-val ${m.type==="receita"?"pos":"neg"}">${money(m.amount)}</span>
      </button>
      <button type="button" class="desc-sug-x" data-action="desc-sug-hide" data-id="${esc(m.id)}"
        aria-label="Esconder sugestão ${esc(m.desc)}">${icon("x")}</button>
    </div>`;
  }).join("");
  panel.classList.remove("closing");
  syncLayers();
  if(panel.hidden){ panel.hidden=false;
    panel.classList.remove("open"); void panel.offsetWidth;
    panel.classList.add("open"); }
}
function hideDescSug(instant){
  backStack.forget("descSug");
  const panel=$("#descSug");
  if(!panel||panel.hidden){ syncLayers(); return; }
  if(instant){ panel.hidden=true; panel.innerHTML="";
    panel.classList.remove("open","closing"); syncLayers(); return; }
  panel.classList.add("closing"); panel.classList.remove("open");
  if(descSugCloseTimer) clearTimeout(descSugCloseTimer);
  descSugCloseTimer=setTimeout(()=>{ descSugCloseTimer=null;
    panel.hidden=true; panel.innerHTML=""; panel.classList.remove("closing"); },120);
  syncLayers();
}
function flashFormField(el){
  const row=el&&el.closest?el.closest(".form-row"):null;
  if(!row) return;
  row.classList.remove("desc-flash"); void row.offsetWidth;
  row.classList.add("desc-flash");
  setTimeout(()=>row.classList.remove("desc-flash"),950);
}
function pickDescSug(id){
  const m=state.movements.find(x=>x.id===id);
  if(!m||m.type!==ui.formType) return;
  const desc=$("#fDesc"); if(desc) desc.value=m.desc;
  const hidden=$("#fAmount"), label=$("#fAmountLabel");
  if(hidden) hidden.value=fmtCents(m.amount);
  if(label){ label.textContent=state.hide&&m.amount?"••••":fmtCents(m.amount);
    const row=label.closest(".form-amount");
    if(row) row.classList.toggle("zero",!m.amount);
    flashFormField(label); }
  syncFormSave();
  const account=$("#fAccount");
  if(account&&state.accounts.some(a=>a.id===m.accountId)){
    setSelValue("fAccount",m.accountId); flashFormField(account); }
  if(m.type==="despesa"){
    const cat=$("#fCategory"), div=$("#fDivision");
    const catObj=state.categories.find(c=>c.id===m.categoryId);
    if(cat&&catObj){ setSelValue("fCategory",catObj.id); flashFormField(cat); }
    if(div){
      const divId=state.divisions.some(d=>d.id===m.divisionId)
        ? m.divisionId : (catObj?catObj.divisionId:div.value);
      setSelValue("fDivision",divId); }
  }else{
    const source=$("#fSource");
    if(source&&SOURCE_LABEL[m.sourceType]){
      setSelValue("fSource",m.sourceType); flashFormField(source); }
  }
  hideDescSug(true);
}
function hideDescSugItem(id){
  const m=state.movements.find(x=>x.id===id);
  if(m) descSugHidden.add(normText(String(m.desc||"").trim()));
  renderDescSug();
  const desc=$("#fDesc"); if(desc&&desc.focus) desc.focus();
}
/* Registrar fixo no rodapé (escolha C dele, v0.27.0): largo e sempre
   visível fora da área rolável; ao rolar o conteúdo, minimiza com
   motion pra pílula central só com check; voltou ao topo ou chegou
   ao fim da folha, expande de volta. */
function formSaveMinimized(top,max,wasMin){
  if(top<=8||top>=max-8) return false;
  if(top>28) return true;
  return !!wasMin;
}
function initFormSaveScroll(sheet){
  const sc=sheet.querySelector("#formScroll");
  if(!sc||!sc.addEventListener) return;
  let rafPending=false;
  const update=()=>{
    const max=sc.scrollHeight-sc.clientHeight;
    sheet.classList.toggle("form-min",
      formSaveMinimized(sc.scrollTop,max,sheet.classList.contains("form-min")));
  };
  sc.addEventListener("scroll",()=>{
    if(rafPending) return; rafPending=true;
    requestAnimationFrame(()=>{ rafPending=false; update(); });
  },{passive:true});
  update();
}
function captureFormDraft(){
  const val=id=>{ const el=$("#"+id); return el?el.value:undefined; };
  const on=id=>{ const el=$("#"+id); return el?el.classList.contains("on"):undefined; };
  ui.formDraft={
    desc:val("fDesc")||"", amount:parseMoney(val("fAmount")||"0"),
    recurrence:val("fRecurrence")||"", accountId:val("fAccount"),
    toAccountId:val("fToAccount"), categoryId:val("fCategory"),
    divisionId:val("fDivision"), sourceType:val("fSource"),
    status:on("fStatus")===undefined?undefined:(on("fStatus")?"efetivada":"pendente"),
    noDue:on("fNoDue"), date:ui.formDate
  };
  return ui.formDraft;
}
function reopenFormFromDraft(){
  const m=ui.editingId?state.movements.find(x=>x.id===ui.editingId):null;
  openSheet(formHTML(m),{cls:"form-sheet"});
}
/* "+ Nova categoria" dentro da lista: cria sem perder o que já foi
   preenchido na folha; salvar (ou fechar) volta com ela selecionada. */
function openCatFromForm(){
  captureFormDraft();
  ui.catReturnForm=true;
  openCatEdit(null);
}
/* "+ Nova conta" dentro da lista, mesmo padrão: a criação de conta já
   existia no Perfil; aqui ela volta pra folha com a conta selecionada
   no campo que chamou (Conta ou De/Para da transferência). */
function openAccFromForm(fieldId){
  captureFormDraft();
  ui.accReturnForm=true;
  ui.accReturnField=fieldId||"fAccount";
  openSheet(`<h2>Nova conta</h2>
    <div class="field"><label>Nome</label><input id="accName" placeholder="Ex.: Nubank"></div>
    <button class="primary" data-action="acc-save">Criar conta</button>`);
  const inp=$("#accName"); if(inp&&inp.focus) inp.focus();
}
function saveForm(){
  const editingId=ui.editingId;
  const amount=parseMoney($("#fAmount").value);
  const desc=$("#fDesc").value.trim()||(ui.formType==="transferencia"?"Transferência":"Sem descrição");
  if(amount<=0){ toastWarn("Informe um valor maior que zero."); openCalculator(); return; }
  const date=ui.formDate||todayISO();
  const statusEl=$("#fStatus");
  const status=statusEl&&statusEl.classList.contains("on")?"efetivada":"pendente";
  const data={type:ui.formType,desc,amount,date,status,
    recurrence:$("#fRecurrence")?$("#fRecurrence").value:"",
    accountId:$("#fAccount").value,
    toAccountId:$("#fToAccount")?$("#fToAccount").value:"",
    categoryId:$("#fCategory")?$("#fCategory").value:"",
    divisionId:$("#fDivision")?$("#fDivision").value:"",
    sourceType:$("#fSource")?$("#fSource").value:"",
    /* efetivada nunca salva com Sem vencimento, em nenhum tipo */
    noDue:status==="efetivada"?false
      :($("#fNoDue")?$("#fNoDue").classList.contains("on"):false)};
  if(data.type==="transferencia"&&data.accountId===data.toAccountId){
    toastWarn("Escolha contas diferentes."); return; }
  let salvo;
  if(editingId){
    const i=state.movements.findIndex(m=>m.id===editingId);
    state.movements[i]={...state.movements[i],...data};
    salvo=state.movements[i];
  }else{ salvo={id:uid(),...data}; state.movements.push(salvo); }
  /* mensal efetivada (criar ou efetivar pela folha) gera a próxima
     uma vez, ancorada na data do campo; re-salvar não duplica. */
  if(salvo.status==="efetivada") gerarProximaRecorrencia(salvo,salvo.date);
  ui.formDraft=null;
  concluirOnboarding();
  save(); closeSheet(); render();
  toast(editingId?"Alterações salvas.":"Registrado.");
}

/* Calculadora nova (sequência dele, v0.28.0): expressão como texto
   no display grande (1,5+5), resultado pequeno embaixo quando a
   conta está completa, C largo, operadores em círculos, números sem
   fundo e botão grande que é check pra confirmar e vira = com conta
   completa. Sem eval; valor confirmado em centavos inteiros. */
let calcState=null;
const CALC_OPS=["+","−","×","÷"];
const calcIsOp=ch=>CALC_OPS.includes(ch);
const calcLast=()=>calcState.expr.charAt(calcState.expr.length-1);
function calcCurrentNum(){
  const e=calcState.expr; let i=e.length-1;
  while(i>=0&&!calcIsOp(e.charAt(i))) i--;
  return e.slice(i+1);
}
/* conta completa: tem operador (fora sinal inicial) e 2º número */
function calcIsComplete(){
  const body=calcState.expr.charAt(0)==="−"?calcState.expr.slice(1):calcState.expr;
  for(let i=0;i<body.length;i++)
    if(calcIsOp(body.charAt(i))) return i<body.length-1;
  return false;
}
/* avalia a expressão; null = divisão por zero/inválida. Operador ou
   vírgula pendurados no fim são ignorados (1,5+ vale 1,5). */
function calcEvaluate(s){
  let t=s;
  while(t.length&&(calcIsOp(t.charAt(t.length-1))||t.charAt(t.length-1)===","))
    t=t.slice(0,-1);
  if(!t||t==="−") return 0;
  const nums=[],ops=[]; let cur="";
  for(let i=0;i<t.length;i++){
    const ch=t.charAt(i);
    if(calcIsOp(ch)&&i>0){ nums.push(parseFloat(cur.replace(",","."))); ops.push(ch); cur=""; }
    else cur+=ch==="−"?"-":ch;
  }
  nums.push(parseFloat(cur.replace(",",".")));
  if(nums.some(n=>Number.isNaN(n))) return null;
  for(let i=0;i<ops.length;){
    if(ops[i]==="×"||ops[i]==="÷"){
      if(ops[i]==="÷"&&nums[i+1]===0) return null;
      nums[i]=ops[i]==="×"?nums[i]*nums[i+1]:nums[i]/nums[i+1];
      nums.splice(i+1,1); ops.splice(i,1);
    }else i++;
  }
  let v=nums[0];
  for(let i=0;i<ops.length;i++) v=ops[i]==="+"?v+nums[i+1]:v-nums[i+1];
  return v;
}
/* número pro display: até 4 casas, sem zero pendurado (6,5 · 19,8) */
function calcFmtNum(v){
  let r=Math.round(v*10000)/10000;
  if(Object.is(r,-0)) r=0;
  return r.toFixed(4).replace(/\.?0+$/,"").replace("-","−").replace(".",",");
}
function calcKey(k){
  if(!calcState) return;
  if(k!=="big") calcState.masked=false; /* toque explícito revela */
  const st=calcState;
  if(/^[0-9]$/.test(k)||k==="00"){
    if(st.justEval||st.freshOpen||st.expr==="0") st.expr=k==="00"?"0":k;
    else if(calcCurrentNum()==="0") st.expr=st.expr.slice(0,-1)+(k==="00"?"0":k);
    else if(st.expr.length<21) st.expr+=k;
    st.justEval=false; st.freshOpen=false;
  }else if(k===","){
    if(st.justEval||st.freshOpen) st.expr="0,";
    else if(calcIsOp(calcLast())) st.expr+="0,";
    else if(!calcCurrentNum().includes(",")) st.expr+=",";
    st.justEval=false; st.freshOpen=false;
  }else if(k==="C"){
    st.expr="0"; st.justEval=false; st.freshOpen=false;
  }else if(k==="del"){
    st.justEval=false; st.freshOpen=false;
    st.expr=st.expr.slice(0,-1);
    if(!st.expr||st.expr==="−") st.expr="0";
  }else if(calcIsOp(k)){
    st.freshOpen=false; st.justEval=false;
    if(st.expr==="0"&&k==="−"){ st.expr="−"; }
    else if(st.expr==="−"){ if(k!=="−") st.expr="0"; }
    else{
      let e=st.expr;
      if(e.charAt(e.length-1)===",") e=e.slice(0,-1);
      if(calcIsOp(e.charAt(e.length-1))&&e.length>1) e=e.slice(0,-1); /* troca o operador */
      st.expr=e+k;
    }
  }else if(k==="big"){
    calcBig(); return;
  }else return;
  renderCalculator();
}
/* botão grande: conta completa resolve (=) e volta a check;
   incompleta confirma o valor atual no campo e fecha só ela. */
function calcBig(){
  if(!calcState) return;
  if(calcIsComplete()){
    const v=calcEvaluate(calcState.expr);
    if(v===null){
      const disp=$("#calcDisplay");
      if(disp){ disp.classList.remove("shake"); void disp.offsetWidth; disp.classList.add("shake"); }
      renderCalculator(); return;
    }
    calcState.expr=calcFmtNum(v);
    calcState.justEval=true; calcState.freshOpen=false;
    renderCalculator(); return;
  }
  const v=calcEvaluate(calcState.expr);
  if(v===null||v<0){ toast("Valor não pode ser negativo.",{warn:true}); return; }
  const cents=Math.round(v*100);
  const hidden=$("#fAmount"), label=$("#fAmountLabel");
  if(hidden) hidden.value=fmtCents(cents);
  if(label){ label.textContent=state.hide&&cents?"••••":fmtCents(cents);
    const row=label.closest(".form-amount");
    if(row) row.classList.toggle("zero",cents===0); }
  syncFormSave();
  closeCalculator();
}
function renderCalculator(){
  const exprEl=$("#calcExpr"), small=$("#calcSmall"), big=$("#calcBig");
  if(!exprEl||!small||!calcState) return;
  exprEl.textContent=calcState.masked?"••••":calcState.expr;
  const len=calcState.expr.length;
  exprEl.style.fontSize=len<=9?"44px":len<=13?"36px":len<=17?"30px":"25px";
  const completa=calcIsComplete();
  if(completa){
    const v=calcEvaluate(calcState.expr);
    if(v===null){ small.textContent="Não divide por zero"; small.className="calc-small show erro"; }
    else{ small.textContent=calcState.masked?"••••":calcFmtNum(v); small.className="calc-small show"; }
  }else{ small.textContent=""; small.className="calc-small"; }
  if(big){
    big.classList.toggle("is-eq",completa);
    big.setAttribute("aria-label",completa?"Igual — resolver a conta":"Confirmar valor");
  }
}
function calculatorOverlay(){
  let back=$("#calcBack");
  if(!back){
    back=document.createElement("div"); back.id="calcBack"; back.className="calc-back";
    const keys=[["C","clear","Limpar"],["del","del","Apagar"],["÷","op","Dividir"],
      ["7","","7"],["8","","8"],["9","","9"],["×","op","Multiplicar"],
      ["4","","4"],["5","","5"],["6","","6"],["−","op","Menos"],
      ["1","","1"],["2","","2"],["3","","3"],["+","op","Mais"],
      ["00","","Zero zero"],["0","","0"],[",","","Vírgula"],["big","big","Confirmar valor"]];
    back.innerHTML=`<section class="calc-card" role="dialog" aria-label="Calculadora">
      <div class="calc-head"><h2>Calculadora</h2>
        <button type="button" class="calc-x" data-calc-close aria-label="Fechar calculadora">${icon("x")}</button></div>
      <div class="calc-display" id="calcDisplay"><div class="calc-expr" id="calcExpr">0</div>
        <div class="calc-small" id="calcSmall"></div></div>
      <div class="calc-keys">${keys.map(([k,cls,label])=>
        `<button type="button" class="calc-key ${cls}"${k==="big"?' id="calcBig"':""} data-calc-key="${k}"
          aria-label="${label}">${k==="del"?icon("delete")
          :k==="big"?`<span class="face face-check">${icon("check")}</span><span class="face face-eq" aria-hidden="true">=</span>`
          :`<span>${k}</span>`}</button>`).join("")}</div>
    </section>`;
    document.body.appendChild(back);
    back.addEventListener("click",e=>{
      if(e.target===back||e.target.closest("[data-calc-close]")){ closeCalculator(); return; }
      const key=e.target.closest("[data-calc-key]");
      if(key) calcKey(key.dataset.calcKey);
    });
  }
  return back;
}
function openCalculator(){
  const hidden=$("#fAmount");
  const cents=hidden?parseMoney(hidden.value):0;
  calcState={expr:cents>0?calcFmtNum(cents/100):"0",justEval:false,freshOpen:cents>0,masked:!!state.hide&&cents>0};
  const back=calculatorOverlay();
  renderCalculator();
  backStack.open("calc",closeCalculator);
  requestAnimationFrame(()=>back.classList.add("open"));
  syncLayers();
}
function closeCalculator(){
  backStack.forget("calc");
  const back=$("#calcBack");
  if(back) back.classList.remove("open");
  syncLayers();
}

/* Excluir direto com Desfazer (folha dele item 5, default
   recomendado): sem confirmação, restaura o snapshot inteiro —
   lançamento e ocorrência de recorrência voltam como estavam,
   série além do comportamento existente não é tocada. Mesmo
   caminho do Excluir da folha de edição. */
function excluirLancamento(id){
  const m=state.movements.find(x=>x.id===id); if(!m) return;
  const snap=JSON.stringify(state.movements);
  state.movements=state.movements.filter(x=>x.id!==id);
  save();
  if(ui.editingId===id) closeSheet();
  render();
  toast("Lançamento excluído.",
    {undo:()=>{ state.movements=JSON.parse(snap); save(); render(); }});
}
/* Próxima ocorrência mensal, uma só: marcada com recurrenceOf;
   ocorrência antiga sem marca é reconhecida pela assinatura. */
function gerarProximaRecorrencia(m,ancora){
  if(!m||m.recurrence!=="mensal") return null;
  const next=addMonthsISO(ancora||m.date,1);
  const exists=state.movements.some(x=>x.id!==m.id&&x.date===next
    &&(x.recurrenceOf===m.id
      ||(!x.recurrenceOf&&x.desc===m.desc&&x.type===m.type
        &&x.amount===m.amount&&x.accountId===m.accountId
        &&(m.type!=="transferencia"||x.toAccountId===m.toAccountId))));
  if(exists) return null;
  const nova={...m,id:uid(),date:next,status:"pendente",recurrenceOf:m.id};
  state.movements.push(nova);
  return nova;
}
function efetivar(id){
  const m=state.movements.find(x=>x.id===id); if(!m) return;
  const snap=JSON.stringify(state.movements);
  const ancora=m.date; /* J-07: dia âncora da recorrência */
  m.status="efetivada"; m.date=todayISO();
  gerarProximaRecorrencia(m,ancora);
  save(); render();
  toast(m.type==="receita"?"Receita efetivada."
      :m.type==="transferencia"?"Transferência efetivada.":"Despesa efetivada.",
    {undo:()=>{ state.movements=JSON.parse(snap); save(); render(); }});
}

/* Parser do Prompt (J-04): uma leitura só pra registro direto e
   folha — não come substantivo ("conta de luz" fica inteiro),
   número inicial seguido de palavra é quantidade ("2 pizzas 50"),
   data dd/mm é do ano corrente e data inválida (31/02) é marcada,
   nunca rola em silêncio pra outro dia. */
function parsePromptText(text){
  let rest=String(text||"").trim();
  if(!rest) return null;
  const today=new Date(); today.setHours(12,0,0,0);
  const isoDe=(y,mo,d)=>`${y}-${String(mo).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
  let date=null, invalida=null;
  const dm=rest.match(/\b(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\b/);
  const diaM=rest.match(/\bdia\s+(\d{1,2})\b/i);
  if(dm){
    let y=dm[3]?Number(dm[3]):today.getFullYear(); if(y<100) y+=2000;
    const mo=Number(dm[2]), d=Number(dm[1]);
    const ultimo=mo>=1&&mo<=12?new Date(y,mo,0).getDate():0;
    if(!ultimo||d<1||d>ultimo){ invalida=`${dm[1]}/${dm[2]}`;
      date=isoDe(y,Math.min(12,Math.max(1,mo)),Math.max(1,ultimo||1)); }
    else date=isoDe(y,mo,d);
    rest=rest.replace(dm[0]," ");
  }else if(diaM){
    const d=Number(diaM[1]);
    let y=today.getFullYear(), mo=today.getMonth()+1;
    if(d<today.getDate()){ mo++; if(mo>12){ mo=1; y++; } }
    const ultimo=new Date(y,mo,0).getDate();
    if(d<1||d>ultimo){ invalida=`dia ${d}`; date=isoDe(y,mo,ultimo); }
    else date=isoDe(y,mo,d);
    rest=rest.replace(diaM[0]," ");
  }
  const fiadoRe=/\b(fiado|anotar|anota|pendurar|pendura|dever|devo|a prazo)\b/i;
  const fiado=fiadoRe.test(rest);
  if(fiado) rest=rest.replace(new RegExp(fiadoRe.source,"gi")," ");
  rest=rest.replace(/R\$/gi," ");
  const numRe=/(\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?|\d+(?:[.,]\d{1,2})?)/g;
  const numeros=[...rest.matchAll(numRe)];
  let cents=0, hasValue=false;
  if(numeros.length){
    /* quantidade: número inicial + palavra + outro número depois */
    const qtd=numeros.length>1&&rest.trimStart().startsWith(numeros[0][0])
      &&/[A-Za-zÀ-ÿ]/.test(rest.slice(rest.indexOf(numeros[0][0])+numeros[0][0].length,
        numeros[1].index));
    const escolhido=qtd?numeros[numeros.length-1]:numeros[0];
    cents=parseMoney(escolhido[1]);
    hasValue=cents>0;
    if(hasValue){
      rest=rest.replace(escolhido[0]," ");
      if(qtd) rest=rest.replace(numeros[0][0]," ");
    }
  }
  let name=rest.replace(/\s+/g," ").trim();
  name=name?name.charAt(0).toUpperCase()+name.slice(1):"Lançamento";
  const iso=date||todayISO();
  return {name,cents:hasValue?cents:0,hasValue,date:iso,invalida,
    status:fiado||iso>todayISO()?"pendente":"efetivada",noDue:fiado};
}
function guessQuickCategory(name){
  const n=name.toLowerCase();
  const byName=state.categories.find(c=>n.includes(c.name.toLowerCase()));
  if(byName) return byName;
  const rules=[[/pizza|lanche|hamburg|fast/,["fastfood","alimentacao"]],
    [/mercado|comida|restaurante|marmita|açaí|acai/,["alimentacao","fastfood"]],
    [/uber|99|ônibus|onibus|gasolina|transporte/,["transporte"]],
    [/academia|treino/,["saude"]],[/remédio|remedio|farmácia|farmacia|médico|medico/,["saude"]],
    [/livro|curso|aula/,["estudos"]],[/roupa|tênis|tenis/,["compras"]],
    [/distribuidora|refri|energético|energetico|cerveja/,["fastfood","alimentacao"]]];
  for(const [re,ids] of rules) if(re.test(n)){
    for(const id of ids){ const c=state.categories.find(x=>x.id===id); if(c) return c; } }
  return state.categories.find(c=>c.id==="compras")||state.categories[0];
}
/* Prompt Box (desenho dele): só Descrição + confirmar; o modal
   simples pergunta despesa ou receita. Com valor no texto registra
   direto; sem valor abre a folha nova preenchida. */
function parsePrompt(text){ return parsePromptText(text); }
function submitPrompt(inputEl){
  const input=inputEl||$("#quickInput"); if(!input) return;
  const parsed=parsePrompt(input.value);
  if(!parsed){
    /* J-12: enviar vazio responde — foco + destaque curto do
       placeholder, sem toast e sem silêncio. */
    input.focus();
    const box=input.closest?input.closest(".prompt-box"):null;
    if(box){ box.classList.remove("prompt-flash"); void box.offsetWidth;
      box.classList.add("prompt-flash");
      setTimeout(()=>box.classList.remove("prompt-flash"),700); }
    return;
  }
  ui.promptParsed=parsed;
  const back=$("#modalBack"), modal=$("#modal");
  /* J-03: com olho fechado, a mesma máscara do cartão — nenhum
     valor absoluto legível no modal. */
  const valor=state.hide?"R$ ••••":`R$ ${fmtCents(parsed.cents)}`;
  const titulo=parsed.hasValue?`${parsed.name} · ${valor}`:parsed.name;
  /* J-04: a interpretação inteira antes de registrar — data, status
     e conta na linha de resumo; categoria/divisão ou tipo de renda
     em cada opção. Texto mínimo. */
  const cat=guessQuickCategory(parsed.name);
  const resumo=parsed.invalida
    ? `${parsed.invalida} não existe · confira na folha`
    : `${fmtDate(parsed.date)}/${parsed.date.slice(0,4)} · ${parsed.status} · ${accName(state.defaultAccountId)}`;
  const opt=(kind,label,icone,cls,sinal,sub)=>`
    <button type="button" class="prompt-opt ${cls}" data-action="prompt-pick" data-v="${kind}">
      <span class="prompt-badge">${icon(icone)}</span>
      <span class="prompt-opt-name">${label}</span>
      ${parsed.hasValue?`<span class="prompt-opt-val">${sinal}${valor}</span>`:""}
      <span class="prompt-opt-sub">${esc(sub)}</span>
    </button>`;
  modal.innerHTML=`
    <button type="button" class="prompt-modal-x" data-action="prompt-close" aria-label="Fechar">${icon("x")}</button>
    <h2>${esc(titulo)}</h2><p>É uma despesa ou receita?</p>
    <p class="prompt-resumo">${esc(resumo)}</p>
    <div class="prompt-opts">
      ${opt("despesa","Despesa","arrow-down","despesa","−",
        cat?`${cat.name} · ${divName(cat.divisionId)}`:"Sem categoria")}
      ${opt("receita","Receita","arrow-up","receita","+","Renda variável")}
    </div>`;
  modalConfirmFn=null;
  back.classList.add("open");
  backStack.open("modal",closeModal);
  requestAnimationFrame(()=>modal.classList.add("open"));
  syncLayers();
}
function pickPrompt(kind){
  const parsed=ui.promptParsed;
  ui.promptParsed=null;
  closeModal();
  if(!parsed) return;
  /* onboarding passo 2: registro direto chega no Início real;
     sem valor, a folha abre por cima do onboarding e salvar nela
     conclui (fechar sem salvar volta pro passo 2) */
  if(parsed.hasValue&&!parsed.invalida) concluirOnboarding();
  const cat=kind==="despesa"?guessQuickCategory(parsed.name):null;
  if(!parsed.hasValue||parsed.invalida){
    /* J-04: folha nasce com a mesma categoria/divisão/conta (ou
       tipo de renda) do registro direto; data inválida abre a
       folha pra corrigir, nunca registra em outro dia. */
    openForm(null,kind,{desc:parsed.name,amount:parsed.cents||0,
      date:parsed.date,status:parsed.status,noDue:parsed.noDue,
      accountId:state.defaultAccountId,
      categoryId:cat?cat.id:undefined,
      divisionId:cat?cat.divisionId:undefined,
      sourceType:kind==="receita"?"variavel":undefined});
    if(parsed.invalida)
      toastWarn(`${parsed.invalida} não existe — confira a data.`);
    return;
  }
  const snap=JSON.stringify(state.movements);
  const base={id:uid(),type:kind,desc:parsed.name,amount:parsed.cents,
    date:parsed.date,status:parsed.status,recurrence:"",
    accountId:state.defaultAccountId,toAccountId:"",noDue:!!parsed.noDue};
  if(kind==="receita"){
    state.movements.push({...base,categoryId:"",divisionId:"",sourceType:"variavel"});
  }else{
    state.movements.push({...base,categoryId:cat?cat.id:"",
      divisionId:cat?cat.divisionId:(state.divisions[0]||{}).id||"",sourceType:""});
  }
  save();
  const outroMes=parsed.date.slice(0,7)!==ui.month;
  ui.month=parsed.date.slice(0,7); render();
  toast(`Registrado${outroMes?` em ${monthLabel(ui.month)}`:""} · ${parsed.name} ${money(kind==="receita"?parsed.cents:-parsed.cents,true)}`,
    {undo:()=>{ state.movements=JSON.parse(snap); save(); render(); }});
}
const reducedMotion=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function runTickers(){
  document.querySelectorAll("[data-ticker]").forEach(el=>{
    const key=el.dataset.ticker, to=Number(el.dataset.cents)||0, signed=el.dataset.signed==="1";
    const from=ui.tickerVals[key]||0; ui.tickerVals[key]=to;
    if(state.hide||reducedMotion||from===to){ el.textContent=money(to,signed); return; }
    let t0=null; const dur=750;
    const step=ts=>{ if(!t0)t0=ts;
      const p=Math.min(1,(ts-t0)/dur), e=1-Math.pow(1-p,3);
      el.textContent=money(Math.round(from+(to-from)*e),signed);
      if(p<1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}
/* ===== v0.20.0-beta — elementos da biblioteca aplicados ===== */

/* Slider da biblioteca: trilha preenchida, polegar que cresce na mão,
   bolha com o valor enquanto arrasta. Toque na trilha pula pro ponto. */
function makeSlider(el,{min,max,step=1,value,format=v=>v,onInput,onEnd}){
  el.innerHTML='<div class="lf-rail"></div><div class="lf-fill"></div>'+
    '<div class="lf-thumb"></div><div class="lf-bubble"></div>';
  const fill=el.querySelector(".lf-fill"),thumb=el.querySelector(".lf-thumb"),
        bubble=el.querySelector(".lf-bubble");
  let val=value;
  const pct=v=>(v-min)/(max-min)*100;
  function paint(){
    fill.style.width=pct(val)+"%";
    thumb.style.left=pct(val)+"%";
    bubble.style.left=pct(val)+"%";
    bubble.textContent=format(val);
  }
  function setFromEvent(e){
    const r=el.getBoundingClientRect();
    let v=min+Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*(max-min);
    v=Math.max(min,Math.min(max,Math.round(v/step)*step));
    if(v!==val){ val=v; paint(); if(onInput) onInput(val); }
  }
  el.addEventListener("pointerdown",e=>{
    el.classList.add("dragging");
    try{ el.setPointerCapture(e.pointerId); }catch(err){}
    setFromEvent(e); e.preventDefault();
  });
  el.addEventListener("pointermove",e=>{ if(el.classList.contains("dragging")) setFromEvent(e); });
  const end=()=>{ if(!el.classList.contains("dragging")) return;
    el.classList.remove("dragging"); if(onEnd) onEnd(val); };
  el.addEventListener("pointerup",end);
  el.addEventListener("pointercancel",end);
  paint();
  return {set(v){ val=v; paint(); },get value(){ return val; }};
}
/* Pilha do Planejamento: gesto na faixa direita, ajuste −/+ com
   segurar repetindo, digitação validada, folha enxuta e expand.
   Toda mudança de plano guarda snapshot pra Desfazer e anuncia. */
function planSnapshot(){
  return JSON.stringify({divisions:state.divisions,categories:state.categories,
    budgetTransfers:state.budgetTransfers});
}
function planRestore(snap){
  const s=JSON.parse(snap);
  state.divisions=s.divisions; state.categories=s.categories;
  state.budgetTransfers=s.budgetTransfers;
  planIdxAtual(); save();
  if(ui.screen==="plano") ui.planFocus="#planStack";
  render();
}
function planToast(msg,snap){
  toast(msg,{undo:()=>planRestore(snap)});
}
function pilhaGoTo(ctx, i, foco){
  const n=state.divisions.length;
  const alvo=Math.max(0,Math.min(n-1,i));
  if(alvo===ui[ctx.idxKey]&&ui.screen===ctx.screen) return;
  ui[ctx.idxKey]=alvo;
  if(ctx===PILHA_PLANO) ui.planEditId=null;
  anunciarPilha(ctx,planAnuncio(state.divisions[alvo],totals().receitasPrev));
  if(foco) ui[ctx.focusKey]=foco;
  render();
}
/* Atalho anterior/próxima e teclado da pilha: mesma coreografia
   do arraste, animando o dy virtual frame a frame. Toques durante
   a animação enfileiram (máx. 2, excedente ignorado) e executam
   em sequência, cada troca anunciada uma vez ao concluir. Nas
   pontas, resistência curta igual ao gesto, sem ciclo. Foco fica
   no atalho tocado (aria-disabled nas pontas, nunca disabled, pra
   o foco não cair ao chegar na primeira/última). */
function pilhaTrocaAtalho(ctx, dir, foco){
  dir=dir<0?-1:1;
  if(ui.screen!==ctx.screen){ pilhaGoTo(ctx,ui[ctx.idxKey]+dir,foco); return; }
  if(ctx.anim){
    if(ctx.fila.length<2) ctx.fila.push({dir,foco});
    return;
  }
  const atual=pilhaIdxAtual(ctx), alvo=atual+dir, n=state.divisions.length;
  const stack=document.getElementById(ctx.stackId);
  const reduced=window.matchMedia
    &&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const anunciarAtual=()=>{
    anunciarPilha(ctx,planAnuncio(state.divisions[atual],totals().receitasPrev));
    const live=document.getElementById(ctx.liveId);
    if(live){ live.textContent=ui[ctx.announceKey]; ui[ctx.announceKey]=""; }
  };
  if(!stack||reduced||!window.requestAnimationFrame){
    /* movimento reduzido: troca direta, sem deslocamento */
    if(alvo>=0&&alvo<n) pilhaGoTo(ctx,alvo,foco); else anunciarAtual();
    return;
  }
  const ponta=alvo<0||alvo>=n;
  const dur=ponta?220:PLAN_TROCA_MS;
  const t0=performance.now();
  let posAtualizada=false;
  ctx.anim={dir,alvo};
  stack.classList.add("animando-troca");
  const frame=agora=>{
    if(!stack.isConnected){ /* render de fora cancelou a troca */
      ctx.anim=null; ctx.fila.length=0; return;
    }
    const t=Math.min(1,(agora-t0)/dur);
    if(ponta){
      /* empurra contra a ponta e volta, como soltar o arraste lá */
      planPintarPilha(stack,atual,-dir*110*Math.sin(Math.PI*t));
    }else{
      planPintarPilha(stack,atual,pilhaTrocaDy(dir,t));
      if(!posAtualizada&&pilhaEaseOut(t)>=0.5){
        /* pontos acompanham a carta que assume; o "N de M" só
           existe nos Orçamentos da Início (o Planejamento retirou
           o texto na v0.48.4, painel modelo 2) */
        posAtualizada=true;
        const wrap=stack.parentElement;
        if(wrap&&ctx===PILHA_PLANO){
          /* painel: a janela desliza junto, ativo visível já no
             meio da troca (oculto continua fora do DOM) */
          const pontos=wrap.querySelector(".plan-panel .plan-dots");
          if(pontos) pontos.innerHTML=planDotsHTML(alvo);
        }else if(wrap){
          wrap.querySelectorAll(".plan-dots i").forEach((d,i)=>
            d.classList.toggle("on",i===alvo));
          const rotulo=wrap.querySelector(".plan-pos-label");
          if(rotulo) rotulo.textContent=`${alvo+1} de ${n}`;
        }
      }
    }
    if(t<1){ requestAnimationFrame(frame); return; }
    ctx.anim=null;
    if(ponta){
      planLimparPilha(stack);
      if(!ctx.fila.length) anunciarAtual();
    }else pilhaGoTo(ctx,alvo,foco); /* render assenta + anuncia 1 vez */
    const prox=ctx.fila.shift();
    if(prox) pilhaTrocaAtalho(ctx,prox.dir,prox.foco);
  };
  requestAnimationFrame(frame);
}
function planTrocaAtalho(dir, foco){ pilhaTrocaAtalho(PILHA_PLANO,dir,foco); }
function orcTrocaAtalho(dir, foco){ pilhaTrocaAtalho(PILHA_ORC,dir,foco); }
function planStep(id,delta,origem,opts={}){
  const d=state.divisions.find(x=>x.id===id);
  if(!d) return;
  const snap=planSnapshot();
  const alvo=d.percent+delta;
  if(alvo<0||alvo>100) return;
  const zeradas=delta>0?divisoesQueZeram(id,alvo):[];
  const aplicar=()=>{
    setDivisionPercent(id,alvo);
    anunciarPlano(planAnuncio(d,totals().receitasPrev));
    ui.planFocus=origem||`[data-action="plan-step"][data-delta="${delta}"]`;
    render();
    if(!opts.semToast) planToast(`${d.name} agora é ${d.percent}%`,snap);
  };
  if(zeradas.length)
    confirmModal({titulo:`${zeradas.join(" e ")} ${zeradas.length>1?"zeram":"zera"}`,
      texto:`Subir ${d.name} pra ${alvo}% deixa ${zeradas.join(" e ")} em 0%.`,
      confirmar:"Subir mesmo assim",onConfirm:aplicar});
  else aplicar();
}
function commitPlanValue(){
  const id=ui.planEditId;
  if(!id) return;
  const input=$("#planValueInput");
  const d=state.divisions.find(x=>x.id===id);
  if(!input||!d){ ui.planEditId=null; render(); return; }
  const snap=planSnapshot();
  const bruto=String(input.value).trim().replace(/%$/,"").trim();
  const v=validarPercentual(input.value);
  if(v===null){
    anunciarPlano(`Percentual inválido. ${d.name} continua ${d.percent}%.`);
    ui.planEditId=null;
    ui.planFocus='[data-action="plan-value-edit"]';
    render();
    toast("Percentual inválido — plano não mudou",{info:true});
    return;
  }
  ui.planEditId=null;
  if(v===d.percent){ ui.planFocus='[data-action="plan-value-edit"]'; render(); return; }
  /* decimal digitado arredonda anunciado, nunca em silêncio */
  const decimal=Number(bruto.replace(",","."));
  const nota=Number.isFinite(decimal)&&decimal!==v
    ?`${bruto.replace(".",",")}% arredondado pra ${v}%. `:"";
  const zeradas=divisoesQueZeram(id,v);
  const aplicar=()=>{
    setDivisionPercent(id,v);
    anunciarPlano(nota+planAnuncio(d,totals().receitasPrev));
    ui.planFocus='[data-action="plan-value-edit"]';
    render();
    planToast(`${nota}${d.name} agora é ${d.percent}%`,snap);
  };
  if(zeradas.length)
    confirmModal({titulo:`${zeradas.join(" e ")} ${zeradas.length>1?"zeram":"zera"}`,
      texto:`Subir ${d.name} pra ${v}% deixa ${zeradas.join(" e ")} em 0%.`,
      confirmar:"Subir mesmo assim",onConfirm:aplicar});
  else aplicar();
}
function cancelarPlanValue(){
  ui.planEditId=null;
  ui.planFocus='[data-action="plan-value-edit"]';
  render();
}
function openPlanSheet(id, from){
  const d=state.divisions.find(x=>x.id===id);
  if(!d) return;
  const i=state.divisions.findIndex(x=>x.id===id);
  const restante=i===state.divisions.length-1;
  const base=totals().receitasPrev;
  ui.planSheetId=id;
  /* de onde a folha nasceu: fechar/salvar/excluir volta pra lá —
     do expand, pro expand na mesma posição com foco no lápis */
  ui.planSheetFrom=from||(ui.screen==="plano-expand"?"expand":"pilha");
  if(restante){
    openSheet(`<div class="sheet-head"><h2><span class="plan-dot" style="background:${divColor(d)}"></span>Editar divisão</h2></div>
      <div class="plan-sheet-pct">${d.percent}<small>%</small></div>
      <p class="plan-sheet-note">Fecha os 100%: recebe o que sobra das outras divisões.</p>
      <div class="field"><label for="planName">Nome</label>
        <input id="planName" value="${esc(d.name)}" maxlength="28" autocomplete="off"></div>
      ${planValuesHTML(d,base,"na-folha")}
      <button class="primary" data-action="plan-sheet-save" data-id="${d.id}">Salvar</button>
      ${state.divisions.length>1&&!(ui.planNovaPendente&&ui.planNovaPendente.id===d.id)?`<button class="danger-link" data-action="plan-delete" data-id="${d.id}">Excluir divisão</button>`:""}`);
    return;
  }
  openSheet(`<div class="sheet-head"><h2><span class="plan-dot" style="background:${divColor(d)}"></span>Editar divisão</h2></div>
    <div class="field"><label for="planName">Nome</label>
      <input id="planName" value="${esc(d.name)}" maxlength="28" autocomplete="off"></div>
    <div class="plan-sheet-adjust">
      <button type="button" class="plan-step" data-action="plan-sheet-step" data-delta="-1"
        aria-label="Diminuir">${icon("minus")}</button>
      <span class="plan-sheet-pct" id="planSheetPct">${d.percent}<small>%</small></span>
      <button type="button" class="plan-step" data-action="plan-sheet-step" data-delta="1"
        aria-label="Aumentar">${icon("plus")}</button></div>
    <p class="plan-sheet-note">Quem edita manda: as outras cedem pra fechar 100%.</p>
    <div id="planSheetValues">${planValuesHTML(d,base,"na-folha")}</div>
    <button class="primary" data-action="plan-sheet-save" data-id="${d.id}">Salvar</button>
    ${ui.planNovaPendente&&ui.planNovaPendente.id===d.id?"":`<button class="danger-link" data-action="plan-delete" data-id="${d.id}">Excluir divisão</button>`}`);
}
function planFolhaRetorno(id, indice){
  const from=ui.planSheetFrom; ui.planSheetFrom=null;
  if(from==="expand"&&ui.screen==="plano-expand"){
    const alvo=state.divisions.find(d=>d.id===id)
      ||state.divisions[Math.max(0,Math.min(state.divisions.length-1,indice||0))];
    const btn=alvo&&document.querySelector(`.plan-mini-edit[data-id="${alvo.id}"]`);
    if(btn) btn.focus({preventScroll:true});
  }else if(ui.screen==="plano"){
    const btn=document.querySelector(".plan-card.frente .plan-name");
    if(btn) btn.focus({preventScroll:true});
  }
}
function refreshPlanSheet(){
  const d=state.divisions.find(x=>x.id===ui.planSheetId);
  if(!d) return;
  const pct=$("#planSheetPct"), vals=$("#planSheetValues");
  if(pct) pct.innerHTML=`${d.percent}<small>%</small>`;
  if(vals) vals.innerHTML=planValuesHTML(d,totals().receitasPrev,"na-folha");
}
function planSheetStep(delta){
  const d=state.divisions.find(x=>x.id===ui.planSheetId);
  if(!d) return;
  const snap=planSnapshot();
  const alvo=d.percent+delta;
  if(alvo<0||alvo>100) return;
  const zeradas=delta>0?divisoesQueZeram(d.id,alvo):[];
  const aplicar=()=>{
    setDivisionPercent(d.id,alvo); refreshPlanSheet();
    anunciarPlano(planAnuncio(d,totals().receitasPrev));
    planToast(`${d.name} agora é ${d.percent}%`,snap);
  };
  if(zeradas.length)
    confirmModal({titulo:`${zeradas.join(" e ")} ${zeradas.length>1?"zeram":"zera"}`,
      texto:`Subir ${d.name} pra ${alvo}% deixa ${zeradas.join(" e ")} em 0%.`,
      confirmar:"Subir mesmo assim",onConfirm:aplicar});
  else aplicar();
}
function openPlanExpand(){
  ui.prevScreen="plano";
  ui.screen="plano-expand";
  window.scrollTo(0,0);
  backStack.open("campo",()=>{ ui.screen="plano"; render();
    const b=document.querySelector('[data-action="plan-expand"]');
    if(b) b.focus({preventScroll:true}); });
  render();
  const atual=document.querySelector(".plan-mini.current");
  if(atual) atual.focus({preventScroll:true});
}
function closePlanExpand(){
  if(!backStack.dismiss("campo")){
    ui.screen="plano"; render();
    const b=document.querySelector('[data-action="plan-expand"]');
    if(b) b.focus({preventScroll:true});
  }
}
function initPilha(ctx){
  const stack=document.getElementById(ctx.stackId);
  /* anúncio live depois do render (região nasce vazia) */
  const live=document.getElementById(ctx.liveId);
  if(live&&ui[ctx.announceKey]){
    live.textContent=ui[ctx.announceKey]; ui[ctx.announceKey]=""; }
  if(ui[ctx.focusKey]){
    const sel=ui[ctx.focusKey]; ui[ctx.focusKey]=null;
    const el=document.querySelector(sel);
    if(el&&el.focus) el.focus({preventScroll:true});
  }
  const input=$("#planValueInput");
  if(input){
    input.focus(); if(input.select) input.select();
    input.addEventListener("blur",()=>{
      if(!ui.planEditId) return;
      commitPlanValue();
    });
    input.addEventListener("keydown",e=>{
      if(e.key==="Escape"){ e.preventDefault(); cancelarPlanValue(); }
    });
  }
  if(!stack) return;
  /* teclado na pilha focada */
  stack.addEventListener("keydown",e=>{
    /* seta aponta pra onde o cartão vai, igual dedo na faixa:
       ArrowUp próxima (sobe), ArrowDown anterior (desce).
       PageDown/PageUp mantêm a semântica de página: PageDown
       próxima, PageUp anterior. */
    if(e.key==="ArrowUp"||e.key==="PageDown"){ e.preventDefault(); pilhaTrocaAtalho(ctx,1,"#"+ctx.stackId); }
    else if(e.key==="ArrowDown"||e.key==="PageUp"){ e.preventDefault(); pilhaTrocaAtalho(ctx,-1,"#"+ctx.stackId); }
    else if(ctx===PILHA_ORC&&(e.key==="Enter"||e.key===" ")
      &&e.target===stack&&!ctx.anim){
      e.preventDefault();
      const d=state.divisions[orcIdxAtual()];
      if(d) openConsulta(d.id);
    }
  });
  /* segurar −/+ repete; clique simples segue pelo handler global */
  stack.querySelectorAll('[data-action="plan-step"]').forEach(btn=>{
    let timer=null, repetiu=false;
    const parar=()=>{ if(timer){ clearInterval(timer); timer=null; } };
    btn.addEventListener("pointerdown",()=>{
      repetiu=false;
      const soltarGlobal=()=>{
        if(repetiu){ parar(); ui.planSuppressStepUntil=Date.now()+400; }
        else if(timer){ clearTimeout(timer); timer=null; }
      };
      window.addEventListener("pointerup",soltarGlobal,{once:true});
      window.addEventListener("pointercancel",soltarGlobal,{once:true});
      timer=setTimeout(()=>{
        repetiu=true;
        planStep(btn.dataset.id,Number(btn.dataset.delta),
          `[data-action="plan-step"][data-delta="${btn.dataset.delta}"]`);
        timer=setInterval(()=>{
          const b=document.querySelector(`[data-action="plan-step"][data-delta="${btn.dataset.delta}"]`);
          if(!b||b.disabled){ parar(); return; }
          planStep(btn.dataset.id,Number(btn.dataset.delta),
            `[data-action="plan-step"][data-delta="${btn.dataset.delta}"]`,{semToast:true});
        },140);
      },420);
    });
    ["pointerup","pointercancel","pointerleave"].forEach(ev=>btn.addEventListener(ev,()=>{
      if(timer&&!repetiu) clearTimeout(timer);
      if(repetiu){ parar(); ui.planSuppressStepUntil=Date.now()+400; }
      timer=null;
    }));
  });
  /* gesto na faixa direita: segue o dedo, espiadas acompanham */
  const strip=stack.querySelector("[data-plan-strip]");
  if(!strip) return;
  const cards=[...stack.querySelectorAll("[data-plan-card]")];
  let drag=null;
  /* mesma pintura do atalho: planPintarPilha interpola as cartas */
  const pintar=dy=>planPintarPilha(stack,ui[ctx.idxKey],dy);
  const limpar=()=>planLimparPilha(stack);
  strip.addEventListener("pointerdown",e=>{
    if(ctx.anim) return;
    if(e.button!==undefined&&e.button!==0) return;
    drag={id:e.pointerId,y0:e.clientY,dy:0,amostras:[{y:e.clientY,t:performance.now()}]};
    strip.setPointerCapture&&strip.setPointerCapture(e.pointerId);
    stack.classList.add("dragging");
    e.preventDefault();
  });
  strip.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.id) return;
    drag.dy=e.clientY-drag.y0;
    drag.amostras.push({y:e.clientY,t:performance.now()});
    if(drag.amostras.length>6) drag.amostras.shift();
    pintar(drag.dy);
  });
  const soltar=e=>{
    if(!drag||e.pointerId!==drag.id) return;
    const {dy,amostras}=drag; drag=null;
    const a=amostras[0], b=amostras[amostras.length-1];
    const vel=b.t>a.t?(b.y-a.y)/(b.t-a.t):0;
    const destino=pilhaDestino(ui[ctx.idxKey],dy,vel,state.divisions.length);
    limpar();
    if(destino!==ui[ctx.idxKey]) pilhaGoTo(ctx,destino,"#"+ctx.stackId);
    else anunciarPilha(ctx,planAnuncio(state.divisions[ui[ctx.idxKey]],totals().receitasPrev));
  };
  strip.addEventListener("pointerup",soltar);
  strip.addEventListener("pointercancel",()=>{ drag=null; limpar(); });
  /* Cartão protagonista inteiro tocável: no Planejamento abre a
     folha de edição (descoberta, veredito do Analista); nos
     Orçamentos abre a consulta da divisão. Controles próprios
     mantêm a função e não disparam o corpo: −/+, %/valor
     digitável, faixa de arraste, chip, nome. Toque durante a
     troca da pilha é ignorado (a carta que sai nem captura
     toque): nunca age na divisão errada. Com %/valor em edição,
     tocar no corpo só confirma pelo blur, sem folha por cima. */
  const controleDoCartao=e=>e.target.closest
    &&e.target.closest("button,input,select,textarea,a,[data-plan-strip]");
  cards.forEach((card,i)=>{
    card.addEventListener("pointerdown",e=>{
      if(i!==ui[ctx.idxKey]||ctx.anim||controleDoCartao(e)) return;
      card.classList.add("pressionado");
    });
    ["pointerup","pointercancel","pointerleave"].forEach(ev=>
      card.addEventListener(ev,()=>card.classList.remove("pressionado")));
    card.addEventListener("click",e=>{
      if(ctx.anim) return;
      if(i===ui[ctx.idxKey]){
        if(controleDoCartao(e)) return;
        if(ctx===PILHA_PLANO){
          if(ui.planEditId) return;
          openPlanSheet(card.dataset.planCard,"pilha");
        }else openConsulta(card.dataset.planCard);
        return;
      }
      /* tocar na espiada traz aquela divisão */
      if(e.target.closest("button")) return;
      if(i===ui[ctx.idxKey]+1) pilhaTrocaAtalho(ctx,1,"#"+ctx.stackId);
      else pilhaGoTo(ctx,i,"#"+ctx.stackId);
    });
  });
}
function initPlanoPilha(){ initPilha(PILHA_PLANO); }
function initOrcPilha(){ initPilha(PILHA_ORC); }

/* Filtros — padrão da biblioteca (Andrew Luo) aplicado exatamente:
   popover busca+Sugestões, token Categoria(estática)|operador|Valor,
   × único no último token, Limpar + botão +; adaptações dele:
   gatilho only-icon dentro do campo de busca do Extrato.
   Regras: clicar de volta fecha com animação 200ms; barra/resumo
   numa linha só rolando de lado; teclado do popover só ao tocar. */
const FILTER_OPS={is:"é",isnot:"não é",any:"é um de",before:"antes de",after:"depois de"};
function relDateISO(days){
  const d=new Date(); d.setDate(d.getDate()+days);
  return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
}
/* ponto do filtro = cor do item na paleta única (mesma do
   Relatório/Extrato/Select), buscada pelo id, não pelo rótulo */
function filterDot(cor){
  return `<span class="f-dot" style="background:${cor}"></span>`;
}
function filterValueIcon(cat,v,label){
  if(cat.date) return "";
  if(cat.id==="tipo") return `<span class="f-val-ic">${icon(v==="receita"?"arrow-up":v==="despesa"?"arrow-down":"arrow-left-right")}</span>`;
  if(cat.id==="status") return `<span class="f-val-ic">${icon(v==="efetivada"?"check":"clock")}</span>`;
  if(cat.id==="conta"){
    const n=normText(label);
    const ic=/dinheiro|carteira/.test(n)?"wallet":/reserva|poupanca/.test(n)?"piggy-bank":"landmark";
    return `<span class="f-val-ic">${icon(ic)}</span>`;
  }
  if(cat.id==="categoria")
    return filterDot(catColor(state.categories.find(c=>c.id===v)));
  return filterDot(divColor(state.divisions.find(d=>d.id===v)||{id:v}));
}
function filterCats(){
  return [
    {id:"tipo",label:"Tipo",icon:"arrow-left-right",values:[["receita","Receita"],["despesa","Despesa"],["transferencia","Transferência"]]},
    {id:"status",label:"Status",icon:"circle-dashed",values:[["efetivada","Efetivada"],["pendente","Pendente"]]},
    {id:"categoria",label:"Categoria",icon:"tag",values:state.categories.map(c=>[c.id,c.name])},
    {id:"divisao",label:"Divisão",icon:"chart-pie",values:state.divisions.map(d=>[d.id,d.name])},
    {id:"conta",label:"Conta",icon:"wallet",values:state.accounts.map(a=>[a.id,a.name])},
    {id:"data",label:"Data",icon:"calendar",date:true,values:[
      [relDateISO(0),"hoje · "+fmtDate(relDateISO(0))],
      [relDateISO(1),"amanhã · "+fmtDate(relDateISO(1))],
      [relDateISO(3),"em 3 dias · "+fmtDate(relDateISO(3))],
      [relDateISO(7),"em 1 semana · "+fmtDate(relDateISO(7))],
      [addMonthsISO(todayISO(),1),"em 1 mês · "+fmtDate(addMonthsISO(todayISO(),1))]]}
  ];
}
function matchFilters(m){
  for(const [catId,f] of Object.entries(ui.filters)){
    if(catId==="data"){
      const v=f.values[0];
      if(f.op==="before"&&!(m.date<v)) return false;
      if(f.op==="after"&&!(m.date>v)) return false;
      if((f.op==="is"||!f.op)&&m.date!==v) return false;
      if(f.op==="isnot"&&m.date===v) return false;
      continue;
    }
    let mine;
    if(catId==="tipo") mine=[m.type];
    else if(catId==="status") mine=[m.status];
    else if(catId==="categoria") mine=m.categoryId?[m.categoryId]:[];
    else if(catId==="divisao") mine=m.divisionId?[m.divisionId]:[];
    else if(catId==="conta") mine=[m.accountId,m.toAccountId].filter(Boolean);
    else mine=[];
    /* Sem categoria/divisão (receita): "é" não casa, "não é" casa. */
    if(!mine.length) { if(f.op==="isnot") continue; return false; }
    const hit=mine.some(x=>f.values.includes(x));
    if(f.op==="isnot"){ if(hit) return false; }
    else if(!hit) return false;
  }
  return true;
}
function filterTokenHTML(cat,f,last){
  const vals=cat.values.filter(([v])=>f.values.includes(v));
  const valInner=vals.length>1
    ? `<span class="f-stack">${vals.map(([v,l])=>filterValueIcon(cat,v,l)).join("")}</span>${vals.length} selecionados`
    : vals.length
      ? `${filterValueIcon(cat,vals[0][0],vals[0][1])}${esc(cat.date?fmtDate(vals[0][0]):vals[0][1])}`
      : "";
  return `<div class="f-token">
    <span class="f-seg f-cat">${icon(cat.icon)}${esc(cat.label)}</span>
    <button class="f-seg f-op" data-action="filter-token" data-cat="${cat.id}" data-part="op">${FILTER_OPS[f.op]}</button>
    <button class="f-seg f-val" data-action="filter-token" data-cat="${cat.id}" data-part="val">${valInner}</button>
    ${last?`<button class="f-seg f-x" data-action="filter-remove-last" aria-label="Remover último filtro">${icon("x")}</button>`:""}
  </div>`;
}
function filterBarHTML(){
  const active=Object.entries(ui.filters);
  const escopo=ui.extratoEscopo;
  if(!active.length&&!escopo) return ""; /* gatilho only-icon mora dentro da busca */
  const cats=filterCats();
  /* token do escopo ampliado (v0.48.0): removível, junto dos
     filtros — tirar volta pro mês navegado */
  const rotuloEscopo=escopo==="todos"?"Todos os meses"
    :escopo==="ate-mes"?`Até ${monthLabel(ui.month)}`:null;
  const tokenEscopo=rotuloEscopo?`<div class="f-token">
    <span class="f-seg f-cat">${icon("calendar")}${esc(rotuloEscopo)}</span>
    <button class="f-seg f-x" data-action="search-scope-off" aria-label="Voltar pro mês navegado">${icon("x")}</button>
  </div>`:"";
  const tokens=active.map(([catId,f],i)=>{
    const cat=cats.find(c=>c.id===catId);
    return ((i||tokenEscopo)?`<span class="f-chev">${icon("chevron-right")}</span>`:"")
      +filterTokenHTML(cat,f,i===active.length-1);
  }).join("");
  return `<div class="filter-bar">${tokenEscopo}${tokens}
    ${active.length?`<button class="filter-clear" data-action="filter-clear">Limpar</button>`:""}
    <button class="filter-add" data-action="filter-open" aria-label="Adicionar filtro">${icon("plus")}</button></div>`;
}
function scrollFilterBarEnd(){
  const bar=document.querySelector(".filter-bar");
  if(bar&&bar.scrollTo) bar.scrollTo({left:bar.scrollWidth,behavior:"smooth"});
}
let filterPopState=null; /* {kind:"main"|"values"|"ops", cat, query, hl, rect, place} */
function filterPopEl(){
  let pop=$("#filterPop");
  if(!pop){ pop=document.createElement("div"); pop.id="filterPop"; pop.className="filter-pop";
    document.body.appendChild(pop); }
  return pop;
}
let filterCloseTimer=null;
function closeFilterPop(){
  backStack.forget("filterPop");
  const pop=$("#filterPop");
  filterPopState=null;
  if(!pop||!pop.classList.contains("open")){ syncLayers(); return; }
  pop.classList.add("closing");
  clearTimeout(filterCloseTimer);
  filterCloseTimer=setTimeout(()=>{ pop.classList.remove("open","closing","mini"); pop.innerHTML=""; },120);
  syncLayers();
}
/* Posição estável: o retângulo da âncora é fotografado na abertura
   (ícone dentro da busca ou segmento do token) e a posição calculada
   é reusada em toda repintura. Sem isto, tocar numa categoria repinta
   o popover, o item tocado sai do DOM e o getBoundingClientRect()
   dele volta zerado — o submenu saltava pro topo esquerdo da tela. */
function captureFilterRect(anchor){
  const pop=$("#filterPop");
  const el=anchor&&anchor.isConnected!==false&&!(pop&&pop.contains(anchor))
    ? anchor
    : document.querySelector(".filter-in-search")||document.querySelector(".search-row");
  if(!el) return null;
  const r=el.getBoundingClientRect();
  return {top:r.top,bottom:r.bottom,left:r.left,right:r.right};
}
function openFilterPop(kind,catId,anchor){
  if(filterPopState&&filterPopState.kind===kind&&filterPopState.cat===(catId||null)){
    closeFilterPop(); return; /* clicar de volta fecha com animação */
  }
  /* Já aberto (principal→valores, valor→operador): mantém âncora e
     posição da abertura. Fechado: fotografa a âncora nova. */
  const prev=filterPopState;
  filterPopState={kind,cat:catId||null,query:"",hl:0,
    rect:prev?prev.rect:captureFilterRect(anchor),
    place:prev?prev.place:null};
  backStack.open("filterPop",closeFilterPop);
  paintFilterPop(anchor);
  syncLayers();
}
function placeFilterPop(pop){
  const st=filterPopState;
  if(st&&st.place){ /* repintura: mesmo lugar, sem recalcular */
    pop.style.top=st.place.top; pop.style.left=st.place.left;
    pop.style.transformOrigin=st.place.origin;
    return;
  }
  const r=(st&&st.rect)||captureFilterRect(null);
  if(!r) return;
  if(st) st.rect=r;
  pop.style.visibility="hidden"; pop.classList.add("open");
  const w=pop.offsetWidth||264, h=pop.offsetHeight||0;
  const vh=(window.visualViewport&&visualViewport.height)||window.innerHeight||800;
  const below=r.bottom+8+h<=vh-12;
  const place={
    top:((below?r.bottom+8:Math.max(12,r.top-8-h))+(window.scrollY||0))+"px",
    left:(Math.max(12,Math.min(r.left,(window.innerWidth||400)-w-12))+(window.scrollX||0))+"px",
    origin:(below?"top ":"bottom ")+"left"};
  if(st) st.place=place;
  pop.style.top=place.top; pop.style.left=place.left;
  pop.style.transformOrigin=place.origin;
  pop.style.visibility="";
}
function paintFilterPop(anchor){
  const pop=filterPopEl(), st=filterPopState;
  if(!st) return;
  const cats=filterCats();
  const cat=cats.find(c=>c.id===st.cat);
  const q=normText(st.query.trim());
  let items="", head="";
  if(st.kind==="main"){
    const list=cats.filter(c=>normText(c.label).includes(q));
    items=list.map((c,i)=>`${c.date&&!q&&i>0?'<div class="f-sep"></div>':""}
      <button class="f-item ${i===st.hl?"hl":""}" data-action="filter-cat" data-cat="${c.id}" data-label="${esc(c.label)}">
        ${icon(c.icon)}${esc(c.label)}</button>`).join("");
    head=`<div class="f-search"><input id="filterSearch" placeholder="Filtrar..." autocomplete="off" value="${esc(st.query)}"></div>`
      +(q?"":`<div class="f-sug">Sugestões</div>`);
    if(!list.length) items=`<div class="f-none">Nada encontrado.</div>`;
  }else if(st.kind==="values"&&cat){
    const sel=(ui.filters[cat.id]||{}).values||[];
    const match=cat.values.filter(([,l])=>normText(l).includes(q));
    const ordered=[...match.filter(([v])=>sel.includes(v)),
                   ...match.filter(([v])=>!sel.includes(v))];
    const selCount=ordered.filter(([v])=>sel.includes(v)).length;
    items=ordered.map(([v,l],i)=>{
      const isSel=sel.includes(v); let inner;
      if(cat.date) inner=`${esc(l)}${isSel?`<span class="f-check-right">${icon("check")}</span>`:""}`;
      else if(sel.length) inner=isSel
        ? `<span class="f-checkbox">${icon("check")}</span>${filterValueIcon(cat,v,l)}${esc(l)}`
        : `<span class="f-spacer"></span>${filterValueIcon(cat,v,l)}${esc(l)}`;
      else inner=`${filterValueIcon(cat,v,l)}${esc(l)}`;
      return `${i===selCount&&selCount&&i<ordered.length?'<div class="f-sep"></div>':""}
      <button class="f-item ${i===st.hl?"hl":""}" data-action="filter-value" data-cat="${cat.id}" data-v="${esc(v)}" data-label="${esc(l)}">${inner}</button>`;
    }).join("");
    head=`<div class="f-search"><input id="filterSearch" placeholder="${esc(cat.label)}" autocomplete="off" value="${esc(st.query)}"></div>`;
    if(!ordered.length) items=`<div class="f-none">Nada encontrado.</div>`;
  }else if(st.kind==="ops"&&cat){
    const f=ui.filters[cat.id]||{values:[]};
    const ops=cat.date?["is","before","after","isnot"]:(f.values.length>1?["any","isnot"]:["is","isnot"]);
    items=ops.map((op,i)=>`<button class="f-item ${i===st.hl?"hl":""}" data-action="filter-op" data-cat="${cat.id}" data-v="${op}" data-label="${FILTER_OPS[op]}">${FILTER_OPS[op]}</button>`).join("");
  }
  pop.classList.toggle("mini",st.kind==="ops");
  pop.innerHTML=head+items;
  clearTimeout(filterCloseTimer); /* repintar cancela o fechamento pendente */
  const wasOpen=pop.classList.contains("open");
  pop.classList.remove("closing");
  placeFilterPop(pop);
  if(!wasOpen) requestAnimationFrame(()=>{ if(filterPopState) pop.classList.add("open"); });
  const input=$("#filterSearch");
  if(input){
    input.addEventListener("input",()=>{
      st.query=input.value; st.hl=0;
      const pos=input.selectionStart;
      paintFilterPop(anchor);
      const n=$("#filterSearch");
      if(n){ n.focus(); try{ n.setSelectionRange(pos,pos); }catch(e){} }
    });
    input.addEventListener("keydown",e=>{
      const els=[...pop.querySelectorAll(".f-item")];
      if(!els.length) return;
      if(e.key==="ArrowDown"||e.key==="ArrowUp"){
        e.preventDefault();
        st.hl=(st.hl+(e.key==="ArrowDown"?1:-1)+els.length)%els.length;
        els.forEach((el,j)=>el.classList.toggle("hl",j===st.hl));
      }else if(e.key==="Enter"){
        e.preventDefault();
        if(els[st.hl]) els[st.hl].click();
      }
    });
    /* Teclado só ao tocar no campo; foco automático só com mouse. */
    if(window.matchMedia&&window.matchMedia("(pointer:fine)").matches&&document.activeElement!==input)
      input.focus();
  }
}
function refreshExtratoKeepingPop(anchor){
  const st=filterPopState;
  render();
  if(st){ filterPopState=st;
    const tokenBtn=document.querySelector(
      `[data-action="filter-token"][data-cat="${st.cat}"][data-part="val"]`);
    paintFilterPop(tokenBtn||anchor); }
}
/* Escolher valor, como no padrão: primeiro/adicionar/data fecha e
   vale na hora; desselecionar mantém a lista aberta; desselecionar
   o último remove o token. */
function pickFilterValue(catId,v,anchor){
  const cat=filterCats().find(c=>c.id===catId);
  if(!cat) return;
  let f=ui.filters[catId];
  if(cat.date){
    ui.filters[catId]={values:[v],op:f&&["is","before","after","isnot"].includes(f.op)?f.op:"is"};
    closeFilterPop(); render(); scrollFilterBarEnd(); return;
  }
  if(!f){
    ui.filters[catId]={values:[v],op:"is"};
    closeFilterPop(); render(); scrollFilterBarEnd(); return;
  }
  if(f.values.includes(v)){
    f.values=f.values.filter(x=>x!==v);
    if(!f.values.length){
      delete ui.filters[catId];
      closeFilterPop(); render(); scrollFilterBarEnd(); return;
    }
    if(f.values.length===1&&f.op==="any") f.op="is";
    refreshExtratoKeepingPop(anchor); return;
  }
  f.values.push(v);
  if(f.values.length>1&&f.op==="is") f.op="any";
  closeFilterPop(); render(); scrollFilterBarEnd();
}

/* Date Picker da biblioteca: folha de vencimento com atalhos e
   calendário com pontinho; roda de horário pros lembretes. */
function pickerOverlay(){
  let back=$("#pickerBack");
  if(!back){
    back=document.createElement("div"); back.id="pickerBack"; back.className="picker-back";
    back.innerHTML='<div class="picker-card" id="pickerCard"></div>';
    document.body.appendChild(back);
    back.addEventListener("click",e=>{ if(e.target===back) closePicker(); });
  }
  return back;
}
function closePicker(){
  backStack.forget("picker");
  const back=$("#pickerBack");
  if(back) back.classList.remove("open");
  syncLayers();
}
function openDatePicker(currentISO,onPick){
  const back=pickerOverlay(), card=$("#pickerCard");
  let draft=currentISO||todayISO();
  let view=draft.slice(0,7);
  const dots=new Set(state.movements.map(m=>m.date));
  function paint(){
    const [y,mo]=view.split("-").map(Number);
    const first=new Date(y,mo-1,1), days=new Date(y,mo,0).getDate();
    const startDow=first.getDay();
    let cells=["D","S","T","Q","Q","S","S"].map(d=>`<div class="dow">${d}</div>`).join("");
    for(let i=0;i<startDow;i++) cells+="<div></div>";
    for(let d=1;d<=days;d++){
      const iso=`${view}-${String(d).padStart(2,"0")}`;
      cells+=`<button class="p-day ${iso===draft?"sel":""} ${iso===todayISO()?"today":""}"
        data-pick-day="${iso}">${d}${dots.has(iso)?'<span class="p-dot"></span>':""}</button>`;
    }
    const shortcuts=[[0,"Hoje"],[1,"Amanhã"],[7,"Em 1 semana"],["mes","Em 1 mês"]];
    const shortcutISO=n=>n==="mes"?addMonthsISO(todayISO(),1):relDateISO(n);
    card.innerHTML=`<h2>Vencimento</h2>
      <div class="cal-head">
        <button class="nav-btn" data-pick-nav="-1" aria-label="Mês anterior">${icon("chevron-left")}</button>
        <div class="cal-month">${monthLabel(view)}</div>
        <button class="nav-btn" data-pick-nav="1" aria-label="Próximo mês">${icon("chevron-right")}</button>
      </div>
      <div class="cal p-cal">${cells}</div>
      <div class="shortcuts">${shortcuts.map(([n,l])=>
        `<button class="chip ${draft===shortcutISO(n)?"on":""}" data-pick-short="${n}">${l}</button>`).join("")}</div>
      <div class="picker-actions">
        <button class="ghost-btn" data-pick-cancel>Cancelar</button>
        <button class="pill-btn" data-pick-confirm>Confirmar</button>
      </div>`;
    card.querySelectorAll("[data-pick-day]").forEach(b=>b.onclick=()=>{ draft=b.dataset.pickDay; paint(); });
    card.querySelectorAll("[data-pick-nav]").forEach(b=>b.onclick=()=>{
      view=shiftMonth(view,Number(b.dataset.pickNav)); paint(); });
    card.querySelectorAll("[data-pick-short]").forEach(b=>b.onclick=()=>{
      draft=shortcutISO(b.dataset.pickShort); view=draft.slice(0,7); paint(); });
    card.querySelector("[data-pick-cancel]").onclick=closePicker;
    card.querySelector("[data-pick-confirm]").onclick=()=>{ closePicker(); onPick(draft); };
  }
  paint();
  backStack.open("picker",closePicker);
  requestAnimationFrame(()=>back.classList.add("open"));
  syncLayers();
}
function openTimeWheel(current,onPick){
  const back=pickerOverlay(), card=$("#pickerCard");
  let [hh,mm]=(current||"09:00").split(":").map(Number);
  card.innerHTML=`<h2>Horário</h2>
    <div class="wheel-wrap">
      <div class="wheel" id="wheelHour"></div>
      <div class="wheel-sep">:</div>
      <div class="wheel" id="wheelMin"></div>
    </div>
    <div class="picker-actions">
      <button class="ghost-btn" data-pick-cancel>Cancelar</button>
      <button class="pill-btn" data-pick-confirm>Confirmar</button>
    </div>`;
  function makeWheel(el,items,initial,onCenter){
    el.innerHTML='<div class="wheel-pad"></div>'+
      items.map((label,i)=>`<button data-i="${i}">${label}</button>`).join("")+
      '<div class="wheel-pad"></div>';
    const btns=[...el.querySelectorAll("button")];
    let timer=null;
    function center(){
      const i=Math.max(0,Math.min(items.length-1,Math.round(el.scrollTop/48)));
      btns.forEach((b,j)=>b.classList.toggle("center",j===i));
      onCenter(i);
    }
    el.addEventListener("scroll",()=>{ clearTimeout(timer); timer=setTimeout(center,60); });
    btns.forEach((b,i)=>b.onclick=()=>el.scrollTo({top:i*48,behavior:"smooth"}));
    requestAnimationFrame(()=>{ el.scrollTop=initial*48; center(); });
  }
  makeWheel(card.querySelector("#wheelHour"),
    Array.from({length:24},(_,i)=>String(i).padStart(2,"0")),hh,i=>{ hh=i; });
  makeWheel(card.querySelector("#wheelMin"),
    Array.from({length:60},(_,i)=>String(i).padStart(2,"0")),mm,i=>{ mm=i; });
  card.querySelector("[data-pick-cancel]").onclick=closePicker;
  card.querySelector("[data-pick-confirm]").onclick=()=>{
    closePicker();
    onPick(String(hh).padStart(2,"0")+":"+String(mm).padStart(2,"0"));
  };
  backStack.open("picker",closePicker);
  requestAnimationFrame(()=>back.classList.add("open"));
  syncLayers();
}

/* FAB speed dial: + ancorado à direita gira pra ×, fundo escurece,
   sobem Despesa/Receita/Transferência com rótulo. */
function fabDialEl(){
  let dial=$("#fabDial");
  if(!dial){
    dial=document.createElement("div"); dial.id="fabDial"; dial.className="fab-dial";
    dial.innerHTML=`<div class="fab-scrim" data-action="fab-close"></div>
      <div class="fab-actions">
        ${[["transferencia","Transferência","arrow-left-right"],["receita","Receita","plus"],["despesa","Despesa","minus"]]
          .map(([v,l,ic])=>`<button class="fab-action" data-action="fab-pick" data-v="${v}">
            <span class="fab-label">${l}</span><span class="fab-mini ${v}">${icon(ic)}</span></button>`).join("")}
      </div>`;
    document.body.appendChild(dial);
  }
  return dial;
}
function toggleFabDial(){
  const dial=fabDialEl(), fab=document.querySelector(".nav .fab");
  const open=dial.classList.toggle("open");
  if(open) backStack.open("fabDial",closeFabDial);
  else backStack.forget("fabDial");
  if(fab){ fab.classList.toggle("open",open); fab.setAttribute("aria-expanded",open); }
  syncLayers();
}
function closeFabDial(){
  backStack.forget("fabDial");
  const dial=$("#fabDial"), fab=document.querySelector(".nav .fab");
  if(dial) dial.classList.remove("open");
  if(fab){ fab.classList.remove("open"); fab.setAttribute("aria-expanded","false"); }
  syncLayers();
}

/* Tooltip da biblioteca: segurar 350ms nomeia o ícone sem quebrar o
   toque principal; ? de ajuda mostra no toque. */
let tipTimer=null, tipSuppressClick=false;
function showTip(anchor,text){
  let tip=$("#tooltip");
  if(!tip){ tip=document.createElement("div"); tip.id="tooltip"; tip.className="tooltip";
    document.body.appendChild(tip); }
  tip.textContent=text;
  const r=anchor.getBoundingClientRect();
  tip.classList.add("show");
  const w=tip.offsetWidth;
  tip.style.left=Math.max(8,Math.min(r.left+r.width/2-w/2,window.innerWidth-w-8))+"px";
  tip.style.top=(r.top-tip.offsetHeight-10<8?r.bottom+10:r.top-tip.offsetHeight-10)+"px";
  clearTimeout(tipTimer);
  tipTimer=setTimeout(hideTip,2600);
}
function hideTip(){ const tip=$("#tooltip"); if(tip) tip.classList.remove("show"); }
document.addEventListener("pointerdown",e=>{
  const el=e.target.closest("[data-tip]");
  if(!el) return;
  const t=setTimeout(()=>{ showTip(el,el.dataset.tip); tipSuppressClick=true; },350);
  const cancel=()=>clearTimeout(t);
  el.addEventListener("pointerup",cancel,{once:true});
  el.addEventListener("pointerleave",cancel,{once:true});
  el.addEventListener("pointercancel",cancel,{once:true});
});
document.addEventListener("click",e=>{
  if(tipSuppressClick){ tipSuppressClick=false;
    e.preventDefault(); e.stopPropagation(); return; }
  if(!e.target.closest("[data-tip]")) hideTip();
},true);

/* Tela de login v0.48.2 (protótipo C aprovado por ele): fundo
   limpo com só as ondas em camadas no topo, sem imagem de fundo
   e sem Cash; headline editorial à esquerda; Continuar sem login
   dominante e único; Google/Apple/e-mail "Em breve" desativados
   óbvios (transparente, tracejado, apagado, disabled de verdade).
   Continuar registra o aceite vigente e entra, sem checkbox. */
const GOOGLE_LOGO = `<svg class="login-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.9-.1-1.5-.3-2.2H12v4.3h6.5c-.1 1.1-.8 2.7-2.4 3.8l3.7 2.9c2.3-2.1 3.7-5.2 3.7-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.7-2.9c-1 .7-2.4 1.2-4.2 1.2-3.2 0-5.9-2.1-6.8-5l-3.9 3C3.3 21.3 7.3 24 12 24z"/><path fill="#FBBC05" d="M5.2 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.7.4-2.4l-3.9-3C.5 8.2 0 10 0 12s.5 3.8 1.3 5.4l3.9-3z"/><path fill="#EA4335" d="M12 4.7c1.8 0 3 .8 3.7 1.4l3.3-3.2C17.9 1.1 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.6l3.9 3c.9-2.8 3.6-4.9 6.8-4.9z"/></svg>`;
const APPLE_LOGO = `<svg class="login-logo" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.05 12.54c-.03-2.89 2.36-4.27 2.47-4.34-1.35-1.97-3.44-2.24-4.18-2.27-1.78-.18-3.47 1.05-4.37 1.05-.9 0-2.29-1.02-3.77-1-1.94.03-3.72 1.13-4.72 2.86-2.01 3.49-.51 8.66 1.45 11.5.96 1.39 2.1 2.94 3.6 2.88 1.45-.06 2-.93 3.74-.93s2.24.93 3.77.9c1.56-.02 2.55-1.41 3.5-2.81 1.1-1.61 1.56-3.17 1.58-3.25-.03-.01-3.04-1.17-3.07-4.59zM14.16 4.06c.8-.97 1.34-2.31 1.19-3.65-1.15.05-2.55.77-3.38 1.74-.74.86-1.39 2.23-1.22 3.55 1.29.1 2.6-.65 3.41-1.64z"/></svg>`;
function maybeLogin(){
  try{ if(localStorage.getItem(LOGIN_KEY)) return false; }catch(e){}
  limparToasts();
  let el=$("#login");
  if(el) el.remove();
  el=document.createElement("div"); el.id="login"; el.className="login entry";
  el.innerHTML=`<div class="entry-screen">
    <div class="entry-waves" aria-hidden="true"><svg viewBox="0 0 430 900" preserveAspectRatio="xMidYMin slice"><defs><linearGradient id="loginWaveGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#494fdf"/><stop offset=".6" stop-color="#2f7fe0"/><stop offset="1" stop-color="#00a87e"/></linearGradient></defs><path class="wave-1" d="M430 0 H40 C150 14 238 74 318 158 C368 210 406 238 430 248 Z"/><path class="wave-2" d="M430 0 H168 C256 16 326 68 384 134 C406 160 422 176 430 182 Z"/><path class="wave-3" fill="url(#loginWaveGrad)" d="M430 0 H292 C352 16 402 54 430 96 Z"/><path class="wave-line" d="M34 4 C146 18 236 80 316 164 C366 216 404 242 428 254"/></svg></div>
    ${entryTopHTML()}
    <div class="entry-stage"></div>
    <h1 class="entry-headline">Suas finanças<br>no seu controle</h1>
    <section class="entry-actions" aria-label="Formas de entrar">
      <button class="login-btn primary guest" type="button">Continuar sem login</button>
      <button class="login-btn soon" type="button" disabled>${GOOGLE_LOGO}Continuar com Google<span class="login-tag">Em breve</span></button>
      <button class="login-btn soon" type="button" disabled>${APPLE_LOGO}Continuar com Apple<span class="login-tag">Em breve</span></button>
      <button class="login-btn soon" type="button" disabled>${icon("mail")}Continuar com e-mail<span class="login-tag">Em breve</span></button>
    </section>
    ${entryLegalHTML("continuar")}
  </div>`;
  document.body.appendChild(el);
  wireEntry(el);
  const guest=el.querySelector(".login-btn.guest");
  guest.onclick=()=>{
    if(guest.disabled) return;
    entryLimparErro(el);
    entryFeliz(el);
    const destravar=entryTravar(el,guest);
    /* aceite no rodapé: continuar registra/confirma o vigente.
       LOGIN_KEY só depois do aceite persistido; se qualquer
       escrita falhar, fica no login com erro e tenta de novo —
       nada de entrar como se registrou. */
    let entrou=recordLegalAcceptance();
    if(entrou){
      try{ localStorage.setItem(LOGIN_KEY,"1");
        entrou=localStorage.getItem(LOGIN_KEY)==="1";
      }catch(e){ entrou=false; }
    }
    if(!entrou){
      destravar();
      entryErro(el,"Não consegui salvar sua entrada neste aparelho. "
        +"Libere espaço ou permita o armazenamento do navegador "
        +"e toque em Continuar de novo.");
      return;
    }
    /* Saída em dois tempos (fade a partir de 420ms, remoção aos
       680ms): onboarding pendente só depois que o login sai da
       tela — antes ele nascia atrás/inert. Com movimento
       reduzido, sai sem espera. */
    setTimeout(()=>el.classList.add("saindo"),semMotion()?0:420);
    setTimeout(()=>{ el.remove(); syncLayers(); maybeOnboarding(); },
      semMotion()?0:680);
  };
  requestAnimationFrame(()=>el.classList.add("open"));
  syncLayers();
  return true;
}

/* Onboarding (v0.48.8, protótipo aprovado por ele): começar
   registrando de verdade — passo 1 perfil (foto opcional, nome e
   nome de usuário obrigatórios no mínimo, sem Pular), passo 2
   saldo inicial + conta, passo 3 primeiro registro no Prompt Box
   real, chegada no Início real. Saldo e registro puláveis;
   Continuar com R$ 0,00 é aceito (começar sem saldo vale). Só na
   primeira abertura sem lançamentos; quem já usa ou importa backup
   não vê; apagar tudo volta a exibir (seed + login). Não promete
   lembrete desligado: os tipos nascem ligados no código. */
function concluirOnboarding(){
  const el=$("#onboarding")||document.getElementById("onboarding");
  if(!el) return false;
  state.onboarding.seen=true; save();
  clearScreenLayers();
  ui.screen="inicio"; window.scrollTo(0,0); render();
  el.classList.add("saindo");
  setTimeout(()=>{ el.remove(); syncLayers(); maybeTutorial(); },
    semMotion()?0:300);
  return true;
}
/* Mini tutorial guiado (protótipo aprovado por ele): primeiro
   contato depois do onboarding, uma vez; resto da tela escurecido
   e bloqueado, alvo destacado, balão indica onde clicar, Pular
   sempre visível. Rever pelo Perfil › Sobre › Tutorial. */
const TUTORIAL_PASSOS=[
  {sel:"#heroCard",titulo:"Seu saldo",
   texto:"Aqui mora o principal: saldo atual, quanto entrou e quanto saiu no mês. Toque no cartão pra abrir o extrato."},
  {sel:"#screen .prompt-box",titulo:"Registre escrevendo",
   texto:"Escreva descrição e valor, tipo “pizza 50”, e confirme. O Hermfy entende e lança pra você."},
  {sel:".fab",titulo:"Despesa ou receita",
   texto:"O botão + abre o lançamento completo: despesa, receita ou transferência, com categoria, conta e data."},
  {sel:'.tab[data-screen="extrato"]',titulo:"Extrato",
   texto:"Na aba Extrato você vê tudo que entrou e saiu, dia a dia, com o saldo depois de cada lançamento."},
  {sel:"#orcStack",titulo:"Orçamentos",
   texto:"Suas divisões do mês em pilha. Arraste ou use as setas pra trocar, toque pra consultar."},
  {sel:"#bellBtn",titulo:"Avisos do Cash",
   texto:"Vencimentos, atrasados e orçamento chegando no limite aparecem aqui. A configuração fica no Perfil."}
];
function maybeTutorial(force){
  if(!force&&(!state.tutorial||state.tutorial.seen)) return false;
  if(document.getElementById("tutorial")) return false;
  const passos=TUTORIAL_PASSOS.filter(p=>document.querySelector(p.sel));
  if(!passos.length) return false;
  const el=document.createElement("div");
  el.id="tutorial"; el.className="tutorial";
  el.setAttribute("role","dialog"); el.setAttribute("aria-modal","true");
  el.setAttribute("aria-label","Tutorial do Hermfy");
  el.innerHTML=`<div class="tour-bloqueio"></div>
    <div class="tour-buraco" aria-hidden="true"></div>
    <div class="tour-balao">
      <div class="tour-passo"></div>
      <h3 class="tour-titulo"></h3>
      <p class="tour-texto"></p>
      <div class="tour-acoes">
        <button type="button" class="tour-pular" data-tour="pular">Pular tutorial</button>
        <span class="tour-esp"></span>
        <button type="button" class="tour-voltar" data-tour="voltar">Voltar</button>
        <button type="button" class="tour-proximo" data-tour="proximo">Próximo</button>
      </div>
    </div>`;
  document.body.appendChild(el);
  let atual=0;
  const buraco=el.querySelector(".tour-buraco"), balao=el.querySelector(".tour-balao");
  const posicionar=()=>{
    const alvo=document.querySelector(passos[atual].sel);
    if(!alvo) return;
    const r=alvo.getBoundingClientRect(), folga=6;
    buraco.style.left=(r.left-folga)+"px";
    buraco.style.top=(r.top-folga)+"px";
    buraco.style.width=(r.width+folga*2)+"px";
    buraco.style.height=(r.height+folga*2)+"px";
    buraco.style.borderRadius=(r.height>90?26:999)+"px";
    const abaixo=r.bottom+18, altura=balao.offsetHeight||230;
    if(abaixo+altura<window.innerHeight-12){
      balao.style.top=abaixo+"px"; balao.style.bottom="auto";
    }else{
      balao.style.top="auto";
      balao.style.bottom=(window.innerHeight-r.top+18)+"px";
    }
  };
  const mostrar=n=>{
    atual=n;
    el.querySelector(".tour-passo").textContent=
      "PASSO "+(n+1)+" DE "+passos.length;
    el.querySelector(".tour-titulo").textContent=passos[n].titulo;
    el.querySelector(".tour-texto").textContent=passos[n].texto;
    el.querySelector(".tour-voltar").style.visibility=n===0?"hidden":"visible";
    el.querySelector(".tour-proximo").textContent=
      n===passos.length-1?"Terminar":"Próximo";
    const alvo=document.querySelector(passos[n].sel);
    if(alvo) alvo.scrollIntoView({block:"center",
      behavior:semMotion()?"auto":"smooth"});
    setTimeout(posicionar,320);
    posicionar();
  };
  const terminar=()=>{
    state.tutorial={seen:true}; save();
    window.removeEventListener("resize",posicionar);
    el.classList.add("saindo");
    setTimeout(()=>{ el.remove(); syncLayers(); },semMotion()?0:240);
  };
  el.addEventListener("click",e=>{
    const btn=e.target.closest?e.target.closest("[data-tour]"):null;
    if(!btn) return;
    const acao=btn.dataset.tour;
    if(acao==="pular") terminar();
    else if(acao==="voltar"){ if(atual>0) mostrar(atual-1); }
    else if(acao==="proximo"){
      if(atual<passos.length-1) mostrar(atual+1); else terminar();
    }
  });
  window.addEventListener("resize",posicionar);
  mostrar(0);
  syncLayers();
  return true;
}
function maybeOnboarding(){
  const o=state.onboarding;
  if(!o||o.seen||state.movements.length) return;
  let el=$("#onboarding");
  if(el) el.remove();
  el=document.createElement("div"); el.id="onboarding"; el.className="onboarding";
  el.setAttribute("role","dialog"); el.setAttribute("aria-modal","true");
  el.setAttribute("aria-label","Começo no Hermfy");
  let contaId=state.accounts.some(a=>a.id===state.defaultAccountId)
    ?state.defaultAccountId:(state.accounts[0]||{}).id;
  let saldoCents=state.initialBalance||0;
  const topo=passo=>`<div class="onb-topbar">
      <span class="onb-brand">Hermfy<i>.</i></span>
      <button type="button" class="onb-theme" data-onb="theme"
        aria-label="${state.theme==="dark"?"Usar tema claro":"Usar tema escuro"}">${icon(state.theme==="dark"?"sun":"moon")}</button>
    </div>
    <div class="onb-dots" aria-hidden="true"><i class="${passo===1?"on":""}"></i><i class="${passo===2?"on":""}"></i><i class="${passo===3?"on":""}"></i></div>`;
  el.innerHTML=`<div class="onb-screen">
    <section class="onb-step on" data-onb-step="1" aria-label="Passo 1: seu perfil">
      ${topo(1)}
      <div class="onb-stage onb-perfil">
        <h2 class="onb-headline">Seu perfil</h2>
        <button type="button" class="onb-foto" data-onb="foto"
          aria-label="Adicionar foto de perfil">
          <span class="onb-foto-iniciais" id="onbIniciais">${icon("user")}</span>
          <span class="onb-foto-cam">${icon("camera")}</span>
        </button>
        <input type="file" id="onbFotoInput" accept="image/*" hidden>
        <div class="onb-campo">
          <label for="onbNome">Nome</label>
          <input id="onbNome" type="text" autocomplete="name"
            value="${esc(state.userName||"")}" placeholder="Seu nome">
        </div>
        <div class="onb-campo">
          <label for="onbUsuario">Nome de usuário</label>
          <div class="onb-usuario"><span aria-hidden="true">@</span>
            <input id="onbUsuario" type="text" autocomplete="username"
              autocapitalize="none" spellcheck="false"
              value="${esc(state.username||"")}" placeholder="seu.usuario">
          </div>
        </div>
        <p class="onb-erro" id="onbPerfilErro" role="status"></p>
      </div>
      <div class="onb-actions">
        <button type="button" class="onb-btn onb-continuar" data-onb="continuar-perfil" disabled>Continuar</button>
      </div>
    </section>
    <section class="onb-step" data-onb-step="2" aria-label="Passo 2: saldo inicial" hidden>
      ${topo(2)}
      <div class="onb-back-row">
        <button type="button" class="onb-back" data-onb="voltar-perfil" aria-label="Voltar pro perfil">${icon("chevron-left")}</button>
      </div>
      <div class="onb-stage">
        <img class="onb-cash big" src="icons/login-cash-feliz.webp" alt="Cash, o mascote do Hermfy">
        <h2 class="onb-headline">Quanto você tem hoje?</h2>
        <p class="onb-sub">Esse é o saldo inicial da sua conta. R$ 0,00 também vale.</p>
        <div class="onb-money">
          <span class="onb-rs" aria-hidden="true">R$</span>
          <input id="onbSaldo" inputmode="numeric" autocomplete="off"
            value="${fmtCents(saldoCents)}" placeholder="0,00"
            aria-label="Saldo inicial em reais">
        </div>
        <div class="onb-accounts" role="radiogroup" aria-label="Conta do saldo inicial">
          ${state.accounts.map(a=>`<button type="button" class="onb-acc"
            role="radio" aria-checked="${a.id===contaId}" data-onb-conta="${esc(a.id)}">${esc(a.name)}</button>`).join("")}
        </div>
      </div>
      <div class="onb-actions">
        <button type="button" class="onb-btn onb-continuar" data-onb="continuar">Continuar</button>
        <button type="button" class="onb-btn onb-skip" data-onb="pular1">Pular</button>
      </div>
    </section>
    <section class="onb-step" data-onb-step="3" aria-label="Passo 3: primeiro registro" hidden>
      ${topo(3)}
      <div class="onb-back-row">
        <button type="button" class="onb-back" data-onb="voltar" aria-label="Voltar pro saldo inicial">${icon("chevron-left")}</button>
      </div>
      <div class="onb-stage">
        <img class="onb-cash mid" src="icons/login-cash-feliz.webp" alt="">
        <h2 class="onb-headline">Seu primeiro registro</h2>
        <p class="onb-sub">Escreve do seu jeito. O Hermfy entende.</p>
        <section class="prompt-box onb-prompt" aria-label="Prompt Box">
          <input id="onbQuickInput" type="text" autocomplete="off" enterkeyhint="send"
            placeholder="Descrição e valor" aria-label="Primeiro registro, exemplo: pizza 54,90">
          <button type="button" class="prompt-send" data-action="prompt-send" aria-label="Confirmar">${icon("check")}</button>
        </section>
        <div class="onb-examples">
          ${["pizza 54,90","salário 2.200","internet 99,90 dia 20"].map(x=>
            `<button type="button" class="onb-ex" data-onb-ex="${esc(x)}">${esc(x)}</button>`).join("")}
        </div>
      </div>
      <div class="onb-actions">
        <button type="button" class="onb-btn onb-skip" data-onb="pular2">Pular</button>
      </div>
    </section>
  </div>`;
  document.body.appendChild(el);
  const passo=n=>{
    el.querySelectorAll("[data-onb-step]").forEach(sec=>{
      const on=Number(sec.dataset.onbStep)===n;
      sec.classList.toggle("on",on); sec.hidden=!on;
    });
    const tela=el.querySelector(".onb-screen");
    if(tela) tela.scrollTop=0;
  };
  const nomeInput=el.querySelector("#onbNome");
  const usuarioInput=el.querySelector("#onbUsuario");
  const continuarPerfil=el.querySelector('[data-onb="continuar-perfil"]');
  const erroPerfil=el.querySelector("#onbPerfilErro");
  let fotoOnb=null;
  const validarPerfil=()=>{
    const partes=nomeInput.value.trim().split(/\s+/).filter(Boolean);
    el.querySelector("#onbIniciais").innerHTML=partes.length
      ?esc((partes[0][0]+(partes[1]?partes[1][0]:"")).toUpperCase())
      :icon("user");
    const nomeOk=nomeInput.value.trim().length>=2;
    const usuarioOk=/^[a-z0-9._]{3,}$/i.test(usuarioInput.value.trim().replace(/^@+/,""));
    continuarPerfil.disabled=!(nomeOk&&usuarioOk);
    erroPerfil.textContent=continuarPerfil.disabled&&(nomeInput.value||usuarioInput.value)
      ?(!nomeOk?"Preencha o nome.":"Usuário: 3+ letras, números, ponto ou _."):"";
  };
  nomeInput.addEventListener("input",validarPerfil);
  usuarioInput.addEventListener("input",validarPerfil);
  validarPerfil();
  el.querySelector("#onbFotoInput").addEventListener("change",e=>{
    const arq=e.target.files&&e.target.files[0];
    if(!arq) return;
    const img=new Image();
    img.onload=()=>{
      const c=document.createElement("canvas");
      const lado=Math.min(img.width,img.height);
      c.width=c.height=256;
      c.getContext("2d").drawImage(img,(img.width-lado)/2,(img.height-lado)/2,lado,lado,0,0,256,256);
      fotoOnb=c.toDataURL("image/jpeg",.85);
      const btn=el.querySelector(".onb-foto");
      btn.style.backgroundImage=`url(${fotoOnb})`;
      btn.classList.add("com-foto");
      URL.revokeObjectURL(img.src);
    };
    img.src=URL.createObjectURL(arq);
  });
  const saldoInput=el.querySelector("#onbSaldo");
  /* milhão inteiro na tela: a fonte desce e o campo alarga conforme
     o comprimento (1.234.567,89 cabe em 390 e 320, claro/escuro) */
  const ajustarSaldo=()=>{
    const len=saldoInput.value.length;
    const base=(window.innerWidth||390)<=360?34:40;
    const fonte=len<=7?base:len<=9?base-5:len<=11?base-9:Math.max(20,base-12);
    saldoInput.style.fontSize=fonte+"px";
    saldoInput.style.width=Math.round(Math.max(150,(len+0.5)*fonte*0.58))+"px";
  };
  ajustarSaldo();
  saldoInput.addEventListener("input",()=>{
    const digitos=saldoInput.value.replace(/\D/g,"").slice(0,12);
    saldoCents=digitos?parseInt(digitos,10):0;
    /* zero é saldo válido: apagar tudo volta pra 0,00 e o
       Continuar segue habilitado */
    saldoInput.value=fmtCents(saldoCents);
    ajustarSaldo();
  });
  saldoInput.addEventListener("keydown",e=>{
    if(e.key==="Enter") el.querySelector('[data-onb="continuar"]').click();
  });
  const quick=el.querySelector("#onbQuickInput");
  const send=el.querySelector(".prompt-send");
  quick.addEventListener("input",()=>
    send.classList.toggle("ready",!!quick.value.trim()));
  el.addEventListener("click",e=>{
    const chip=e.target.closest?e.target.closest("[data-onb-conta]"):null;
    if(chip){
      contaId=chip.dataset.onbConta;
      el.querySelectorAll("[data-onb-conta]").forEach(x=>
        x.setAttribute("aria-checked",String(x.dataset.onbConta===contaId)));
      return;
    }
    const ex=e.target.closest?e.target.closest("[data-onb-ex]"):null;
    if(ex){
      quick.value=ex.dataset.onbEx;
      send.classList.add("ready");
      quick.focus();
      return;
    }
    const btn=e.target.closest?e.target.closest("[data-onb]"):null;
    if(!btn) return;
    const acao=btn.dataset.onb;
    if(acao==="theme"){
      state.theme=state.theme==="dark"?"light":"dark";
      save(); render();
      el.querySelectorAll('[data-onb="theme"]').forEach(b=>{
        b.innerHTML=icon(state.theme==="dark"?"sun":"moon");
        b.setAttribute("aria-label",
          state.theme==="dark"?"Usar tema claro":"Usar tema escuro");
      });
    }
    else if(acao==="continuar"){
      /* saldo inicial gravado de verdade, zero incluso; a conta
         escolhida vira a padrão e recebe o saldo inicial */
      state.initialBalance=saldoCents;
      state.defaultAccountId=contaId;
      save(); passo(3); quick.focus();
    }
    else if(acao==="pular1"){
      /* pular não grava o valor digitado; a conta escolhida segue
         como padrão do primeiro registro */
      state.defaultAccountId=contaId;
      save(); passo(3);
    }
    else if(acao==="voltar") passo(2);
    else if(acao==="voltar-perfil") passo(1);
    else if(acao==="foto") el.querySelector("#onbFotoInput").click();
    else if(acao==="continuar-perfil"){
      state.userName=nomeInput.value.trim();
      state.username=usuarioInput.value.trim().replace(/^@+/,"");
      if(fotoOnb) state.photo=fotoOnb;
      save(); render(); passo(2);
    }
    else if(acao==="pular2") concluirOnboarding();
  });
  requestAnimationFrame(()=>el.classList.add("open"));
  syncLayers();
}

function renderNav(){
  const navEl=$("#nav");
  const tabs=[["inicio","Início","home"],["extrato","Extrato","list"],
              ["plano","Planejamento","sliders-horizontal"],["evolucao","Relatório","chart-column"]];
  const ativa=ui.screen==="plano-expand"?"plano"
    :CAMPO_SCREENS.includes(ui.screen)||ui.screen==="divisao"?"inicio":ui.screen;
  if(!navEl.dataset.pronto){
    navEl.dataset.pronto="1";
    const tabHTML=n=>`<button class="tab" data-action="go" data-screen="${n[0]}" aria-label="${n[1]}">${icon(n[2])}<span class="rotulo">${n[1]}</span>${n[0]==="extrato"?'<span class="tab-badge" id="tabBadge" hidden></span>':""}</button>`;
    navEl.innerHTML=`<div class="barra">${tabs.map(tabHTML).join("")}</div>
      <button class="fab" data-action="fab" aria-label="Novo lançamento" aria-haspopup="menu" aria-expanded="false">${icon("plus")}</button>`;
  }
  navEl.querySelectorAll(".tab").forEach(t=>
    t.classList.toggle("on",t.dataset.screen===ativa));
  const badge=navEl.querySelector("#tabBadge");
  if(badge){ const n=state.movements.filter(isOverdue).length;
    /* pílula com 0 só polui (print dele): some, só aparece com número */
    badge.hidden=!n; badge.textContent=n?(n>99?"99+":String(n)):""; }
}
function captureSwitches(root){
  const map={};
  (root||document).querySelectorAll("[data-switch-id]").forEach(el=>{
    map[el.dataset.switchId]=el.getAttribute("aria-checked")==="true";
  });
  return map;
}
function animateSwitches(prev,root){
  if(!prev) return;
  (root||document).querySelectorAll("[data-switch-id]").forEach(el=>{
    const id=el.dataset.switchId, sw=el.querySelector(".switch");
    if(!sw||!(id in prev)) return;
    const agora=el.getAttribute("aria-checked")==="true";
    if(prev[id]===agora) return;
    sw.classList.toggle("on",prev[id]);
    void sw.offsetWidth;
    requestAnimationFrame(()=>sw.classList.toggle("on",agora));
  });
}
function render(){
  closeSelect(false,true);
  const prevSwitches=captureSwitches($("#screen"));
  document.documentElement.dataset.theme=state.theme;
  const [my,mmo]=ui.month.split("-").map(Number);
  const mn=$("#monthName"), myr=$("#monthYear");
  if(mn) mn.textContent=new Date(my,mmo-1,1)
    .toLocaleDateString("pt-BR",{month:"long"}).toUpperCase();
  if(myr) myr.textContent=my;
  const mp=$("#monthPrev"), mx=$("#monthNext"), bell=$("#bellBtn");
  if(mp&&!mp.innerHTML) mp.innerHTML=icon("chevron-left");
  if(mx&&!mx.innerHTML) mx.innerHTML=icon("chevron-right");
  if(bell&&!bell.innerHTML.includes("<svg")) bell.innerHTML=icon("bell")+bell.innerHTML;
  const badge=$("#bellBadge");
  if(badge){ const n=notifUnread();
    badge.textContent=n?(n>99?"99+":String(n)):"";
    badge.classList.toggle("zero",!n);
    badge.hidden=!n;
    bell.setAttribute("aria-label",n
      ? `Notificações, ${n} não lida${n>1?"s":""}`:"Notificações"); }
  const tb=$("#themeBtn");
  /* Ícones criados uma vez só: recriar a cada render mata a transição
     do swap-rotate. Na troca, força reflow antes de alternar a classe. */
  if(!tb.querySelector(".swap-ico"))
    tb.innerHTML=`<span class="swap-ico sun">${icon("sun")}</span><span class="swap-ico moon">${icon("moon")}</span>`;
  const dark=state.theme==="dark";
  if(tb.dataset.swapReady&&tb.classList.contains("dark")!==dark){
    void tb.offsetWidth;
    requestAnimationFrame(()=>tb.classList.toggle("dark",dark));
  }else tb.classList.toggle("dark",dark);
  tb.dataset.swapReady="1";
  tb.setAttribute("aria-label",state.theme==="dark"?"Tema claro":"Tema escuro");
  const pb=$("#profileBtn");
  pb.innerHTML=state.photo?`<img src="${state.photo}" alt="">`:esc(initials(state.userName));
  const fullPage=ui.screen==="perfil"||ui.screen==="perfil-detalhe"
    ||ui.screen==="divisao"||CAMPO_SCREENS.includes(ui.screen);
  document.body.classList.toggle("fullpage-open",fullPage);
  const screens={inicio:screenInicio,extrato:screenExtrato,plano:screenPlano,divisao:screenDivisao,
                 evolucao:screenEvolucao,perfil:screenPerfil,"perfil-detalhe":screenPerfilDetalhe,
                 "campo-orcamentos":screenCampoOrcamentos,"campo-evolucao":screenCampoEvolucao,
                 "campo-despesas":screenCampoDespesas,"campo-proximos":screenCampoProximos,
                 "plano-expand":screenPlanoExpand};
  const screenEl=$("#screen");
  screenEl.innerHTML=(screens[ui.screen]||screenInicio)();
  animateSwitches(prevSwitches,screenEl);
  if(ui.lastScreen!==ui.screen){ ui.lastScreen=ui.screen;
    screenEl.classList.remove("screen-in"); void screenEl.offsetWidth;
    screenEl.classList.add("screen-in"); }
  renderNav();
  initPlanoPilha();
  initOrcPilha();
  initEvolucaoAba();
  runTickers();
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    document.querySelectorAll(".flow-bar i[data-w]")
      .forEach(i=>i.style.width=i.dataset.w+"%");
  }));
  syncLayers();
  if(window.LeFlowPush) window.LeFlowPush.onRender();
  const qi=$("#quickInput"), qs=$("#quickSend");
  if(qi&&qs) qi.addEventListener("input",()=>
    qs.classList.toggle("ready",!!qi.value.trim()));
  const si=$("#searchInput");
  if(si) si.addEventListener("input",e=>{ ui.query=e.target.value;
    if(!ui.query.trim()&&ui.extratoEscopo==="todos") ui.extratoEscopo=null;
    const pos=e.target.selectionStart; render();
    const n=$("#searchInput"); n.focus(); n.setSelectionRange(pos,pos); });
}
/* Swipe das linhas de lançamento (folha dele item 5, defaults
   recomendados por Muse e aprovados por ele): direita Efetivar,
   esquerda Excluir, em toda lista que usa rowHTML — Extrato,
   consulta de Orçamentos, Últimas despesas e full page,
   Vencimentos do Relatório, Próximos compromissos e prévia da
   Início. Intenção horizontal trava sem roubar a rolagem
   vertical (touch-action:pan-y + trava por eixo); toque simples
   segue abrindo a edição; arraste que moveu suprime o clique ao
   soltar; uma linha por vez (as outras assentam); rerender não
   deixa linha presa porque o transform mora no elemento que sai. */
let swipeAtual=null, swipeSuppressClick=false;
function swipeAssentar(front){
  front.classList.remove("arrastando");
  front.style.transform="";
  const wrap=front.closest(".swipe-row");
  if(wrap){ delete wrap.dataset.swipeDir;
    wrap.querySelectorAll(".swipe-bg").forEach(bg=>{
      bg.style.filter="";
      const acao=bg.querySelector(".swipe-acao");
      if(acao){ acao.style.transform=""; acao.style.opacity=""; } }); }
}
/* Pintura do gesto aprimorado (v0.43.0): círculo+rótulo acompanham
   a revelação (inteiros já no limiar, nunca cortados esperando),
   escala cresce com a revelação e o fundo satura ao passar do
   limiar — o dedo lê "vai executar" antes de soltar. */
function swipePintar(sw,aplicado,largura){
  const limiar=Math.max(72,largura*0.4);
  const p=Math.min(Math.abs(aplicado)/limiar,1);
  const reveal=Math.min(Math.abs(aplicado)/150,1);
  [[".swipe-bg-pay",aplicado>0],[".swipe-bg-del",aplicado<0]]
  .forEach(([sel,ativo])=>{
    const bg=sw.wrap.querySelector(sel);
    if(!bg) return;
    const acao=bg.querySelector(".swipe-acao");
    if(!ativo||!aplicado){ bg.style.filter="";
      if(acao){ acao.style.transform=""; acao.style.opacity=""; } return; }
    bg.style.filter=p>=1?"saturate(1.35) brightness(1.06)":"";
    if(acao){
      const falta=Math.max(0,acao.offsetWidth+18-Math.abs(aplicado));
      acao.style.opacity=reveal;
      acao.style.transform=`translateX(${(aplicado>0?-1:1)*falta}px) scale(${0.88+0.12*reveal+(p>=1?0.05:0)})`;
    }
  });
}
document.addEventListener("pointerdown",e=>{
  if(e.button>0||swipeAtual) return;
  const front=e.target.closest?e.target.closest(".swipe-front"):null;
  if(!front) return;
  if(e.target.closest("[data-action='pay']")) return;
  const wrap=front.closest(".swipe-row");
  if(!wrap) return;
  document.querySelectorAll(".swipe-front").forEach(f=>{
    if(f!==front&&f.style.transform) swipeAssentar(f); });
  swipeAtual={id:wrap.dataset.swipeId,
    pendente:wrap.dataset.swipeStatus==="pendente",
    front,wrap,pointerId:e.pointerId,
    x0:e.clientX,y0:e.clientY,dx:0,locked:null,
    lastX:e.clientX,lastT:performance.now(),vel:0,moved:false};
});
document.addEventListener("pointermove",e=>{
  const sw=swipeAtual;
  if(!sw||e.pointerId!==sw.pointerId) return;
  const dx=e.clientX-sw.x0, dy=e.clientY-sw.y0;
  if(!sw.locked){
    if(Math.hypot(dx,dy)<8) return;
    sw.locked=Math.abs(dx)>Math.abs(dy)*1.15?"x":"y";
    if(sw.locked==="y"){ swipeAtual=null; return; }
    sw.front.classList.add("arrastando");
    try{ sw.front.setPointerCapture(e.pointerId); }catch(err){}
  }
  e.preventDefault();
  const agora=performance.now(), dt=Math.max(1,agora-sw.lastT);
  sw.vel=sw.vel*0.7+((e.clientX-sw.lastX)/dt)*0.3;
  sw.lastX=e.clientX; sw.lastT=agora;
  sw.dx=dx; sw.moved=Math.abs(dx)>8;
  const largura=sw.wrap.offsetWidth||320;
  const aplicado=Math.max(-largura,
    Math.min(largura,swipeDeslocamento(dx,sw.pendente)));
  sw.front.style.transform=`translateX(${aplicado}px)`;
  sw.wrap.dataset.swipeDir=dx>4?"direita":dx<-4?"esquerda":"";
  swipePintar(sw,aplicado,largura);
},{passive:false});
function swipeSoltar(e){
  const sw=swipeAtual;
  if(!sw||e.pointerId!==sw.pointerId) return;
  swipeAtual=null;
  if(sw.locked!=="x"||!sw.moved){ swipeAssentar(sw.front); return; }
  /* Arraste que moveu não abre edição ao soltar. */
  swipeSuppressClick=true;
  setTimeout(()=>{ swipeSuppressClick=false; },350);
  const largura=sw.wrap.offsetWidth||320;
  const decisao=e.type==="pointercancel" ? null
    : swipeDecisao(sw.dx,largura,sw.vel,sw.pendente);
  if(!decisao){ swipeAssentar(sw.front); return; }
  const reduzido=window.matchMedia
    &&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  sw.front.classList.remove("arrastando");
  sw.front.style.transform=
    `translateX(${decisao==="efetivar"?largura:-largura}px)`;
  const id=sw.id;
  setTimeout(()=>{
    if(decisao==="efetivar") efetivar(id);
    else excluirLancamento(id);
  },reduzido?0:170);
}
document.addEventListener("pointerup",swipeSoltar);
document.addEventListener("pointercancel",swipeSoltar);
document.addEventListener("click",e=>{
  if(swipeSuppressClick){ swipeSuppressClick=false; return; }
  const el=e.target.closest("[data-action]"); if(!el) return;
  const a=el.dataset.action, id=el.dataset.id;
  if(a==="go"){ closeFabDial(); closeFilterPop();
    const destino=el.dataset.screen;
    if(destino==="plano"&&ui.screen==="campo-orcamentos"){
      /* Planejar de dentro de Orçamentos: voltar retorna pra full
         page, com a rolagem dela. */
      ui.planoFrom="campo-orcamentos";
      const y=window.scrollY||0;
      ui.screen="plano"; window.scrollTo(0,0); render();
      backStack.open("plano-campo",()=>{
        ui.planoFrom=null; ui.screen="campo-orcamentos";
        render(); restoreScroll(y);
      });
    }else if(destino==="perfil"&&ui.screen!=="perfil"&&ui.screen!=="perfil-detalhe"){
      ui.prevScreen=ui.screen;
      const y=window.scrollY||0, origem=ui.screen;
      ui.screen="perfil"; window.scrollTo(0,0); render();
      backStack.open("perfil",()=>{
        ui.screen=origem||"inicio"; render(); restoreScroll(y);
      });
    }else{
      /* Aba (ou Perfil já aberto): origem velha não sobrevive —
         voltar não pode cair numa full page deixada pelas abas. */
      if(destino!=="perfil") clearScreenLayers();
      if(destino==="evolucao"&&ui.screen!=="evolucao")
        ui.relAnim={kind:"enter",dir:0};
      ui.screen=destino;
      window.scrollTo(0,0); render();
    } }
  else if(a==="brand-home"){ closeFabDial(); closeFilterPop();
    const cash=$("#cashBtn");
    if(cash){ cash.classList.remove("pulou"); void cash.offsetWidth;
      cash.classList.add("pulou");
      setTimeout(()=>cash.classList.remove("pulou"),700);
      if(cashBlinkFn) setTimeout(cashBlinkFn,600); }
    clearScreenLayers();
    ui.screen="inicio"; window.scrollTo(0,0); render(); }
  else if(a==="perfil-back"){
    if(!backStack.dismiss("perfil")){
      ui.screen=ui.prevScreen||"inicio"; window.scrollTo(0,0); render(); } }
  else if(a==="detalhe-back"){
    if(!backStack.dismiss("perfil-detalhe")){
      ui.screen="perfil"; window.scrollTo(0,0); render(); } }
  else if(a==="tutorial-open"){
    ui.screen="inicio"; window.scrollTo(0,0); render();
    setTimeout(()=>maybeTutorial(true),60);
  }
  else if(a==="perfil-open"){ ui.perfilPage=el.dataset.v;
    const y=window.scrollY||0, pagina=el.dataset.v;
    ui.screen="perfil-detalhe"; window.scrollTo(0,0); render();
    backStack.open("perfil-detalhe",()=>{
      ui.screen="perfil"; render(); restoreScroll(y);
      const row=document.querySelector(
        `[data-action="perfil-open"][data-v="${pagina}"]`);
      if(row&&row.focus) row.focus({preventScroll:true});
    }); }
  else if(a==="legal-open") openLegalOverlay(el.dataset.v,el);
  else if(a==="edit-profile") openEditProfile();
  else if(a==="cam-menu"){ e.stopPropagation(); toggleCamMenu(el); }
  else if(a==="photo-camera"){ closeCamMenu(); $("#photoCamera").click(); }
  else if(a==="photo-gallery"){ closeCamMenu(); $("#photoGallery").click(); }
  else if(a==="photo-adjust"){ closeCamMenu(); adjustCurrentPhoto(); }
  else if(a==="crop-cancel") closeCrop();
  else if(a==="crop-confirm") confirmCrop();
  else if(a==="photo-remove"){ closeCamMenu();
    applyDraftPhoto(null,"Foto removida.",true); }
  else if(a==="edit-save"){
    if(!editDirty()) return;
    const inp=$("#usernameInput"), nomeInp=$("#nameInput");
    const v=(inp?inp.value:ui.editDraft.username).trim().replace(/^@+/,"");
    if(!v){ toastWarn("Informe um nome de usuário."); if(inp) inp.focus(); return; }
    ui.editDraft.username=v;
    ui.editDraft.name=(nomeInp?nomeInp.value:ui.editDraft.name||"").trim();
    state.userName=ui.editDraft.name;
    state.username=v; state.photo=ui.editDraft.photo;
    save(); render(); syncEditSave(); toast("Perfil salvo."); }
  else if(a==="save-initial"){
    const campo=$("#initialBalance");
    if(state.hide&&campo&&!campo.value.trim()
       &&campo.dataset.revealed!=="1"){
      toast("Saldo inicial mantido — toque no campo para editar.",{info:true});
      return; }
    state.initialBalance=parseMoney(campo.value);
    save(); render(); toast("Saldo inicial salvo."); }
  else if(a==="logout"){
    confirmModal({titulo:"Sair?",tipo:"neutro",icone:"log-out",
      texto:"Você volta para a tela de login. Nada é apagado. Se os lembretes estiverem ativados, eles continuam chegando neste aparelho.",
      confirmar:"Sair",
      onConfirm:()=>{ limparToasts();
        try{ localStorage.removeItem(LOGIN_KEY); }catch(e){}
        clearScreenLayers();
        ui.screen="inicio"; window.scrollTo(0,0); render(); maybeLogin(); }}); }
  else if(a==="month"){ const delta=Number(el.dataset.delta);
    const y=window.scrollY||0, noRel=ui.screen==="evolucao";
    ui.month=shiftMonth(ui.month,delta);
    ui.extratoEscopo=null; /* trocar de mês encerra o escopo ampliado; busca/filtros ficam */
    ui.calDay=null; ui.evoFaixa=null; ui.evoDia=null;
    ui.evoSaldoDia=null; ui.evoRitmoDia=null;
    ui.catSelDesp=null; ui.catSelRec=null;
    /* trocar mês no Relatório: conteúdo transiciona na direção
       do mês, rolagem fica onde estava (sem saltar) */
    if(noRel) ui.relAnim={kind:"month",dir:delta>0?1:-1};
    render(); if(noRel) restoreScroll(y); }
  else if(a==="month-home"){ const y=window.scrollY||0, noRel=ui.screen==="evolucao";
    const dir=ui.month===thisMonth()?0:ui.month<thisMonth()?1:-1;
    ui.month=thisMonth();
    ui.extratoEscopo=null; /* voltar pro mês atual também encerra o escopo ampliado */
    ui.calDay=null; ui.evoFaixa=null; ui.evoDia=null;
    ui.evoSaldoDia=null; ui.evoRitmoDia=null;
    ui.catSelDesp=null; ui.catSelRec=null;
    if(noRel&&dir!==0) ui.relAnim={kind:"month",dir};
    render(); if(noRel) restoreScroll(y); }
  else if(a==="campo-open"){ closeDropdown();
    openCampo(el.dataset.v,ui.screen==="evolucao"?"evolucao":"inicio"); }
  else if(a==="campo-back") campoBack();
  else if(a==="evo-faixa"||a==="evo-dia"){
    if(a==="evo-faixa") ui.evoFaixa=Number(el.dataset.v);
    else ui.evoDia=Number(el.dataset.v)+1;
    render();
    const alvo=document.querySelector(
      `rect[data-action="${a}"][data-v="${el.dataset.v}"]`);
    /* Só teclado (clique sintético, detail 0) refoca a faixa: no
       toque, refocar disparava focus-visible e a caixa azul em
       volta da coluna (print dele). Toque não deixa foco na faixa. */
    if(e.detail===0){ if(alvo&&alvo.focus) alvo.focus({preventScroll:true}); }
    else if(document.activeElement&&document.activeElement.blur)
      document.activeElement.blur();
  }
  else if(a==="toggle-hide"){ state.hide=!state.hide; save(); render(); }
  else if(a==="cell-extrato"){ clearScreenLayers(); ui.screen="extrato";
    /* J-02/J-05: destino fiel ao número — busca antiga limpa em
       todos, e pendente exclui transferência (a pílula não conta
       transferência, o destino também não mostra). */
    const F={completo:{},
      pendente:{status:{values:["pendente"],op:"is"},
        tipo:{values:["transferencia"],op:"isnot"}},
      receita:{tipo:{values:["receita"],op:"is"}},
      despesa:{tipo:{values:["despesa"],op:"is"}}};
    ui.filters=F[el.dataset.v]||{};
    ui.query="";
    /* Previsto conta pendentes até o mês (atrasadas anteriores
       incluídas): o destino mostra exatamente esse conjunto */
    ui.extratoEscopo=el.dataset.v==="pendente"?"ate-mes":null;
    window.scrollTo(0,0); render(); }
  else if(a==="prompt-send"){ const box=el.closest?el.closest(".prompt-box"):null;
    submitPrompt(box?box.querySelector("input"):null); }
  else if(a==="prompt-pick") pickPrompt(el.dataset.v);
  else if(a==="prompt-close") closeModal();
  else if(a==="toggle-theme"){ state.theme=state.theme==="dark"?"light":"dark"; save(); render(); }
  else if(a==="add") openForm(null);
  else if(a==="fab") toggleFabDial();
  else if(a==="fab-pick"){ closeFabDial(); openForm(null,el.dataset.v); }
  else if(a==="edit"){ if(e.target.closest("[data-action='pay']")) return;
    openForm(state.movements.find(m=>m.id===id)); }
  else if(a==="pay"){ e.stopPropagation(); efetivar(id); }
  else if(a==="orc-prev") orcTrocaAtalho(-1,'[data-action="orc-prev"]');
  else if(a==="orc-next") orcTrocaAtalho(1,'[data-action="orc-next"]');
  else if(a==="orc-consulta") openConsulta(id);
  else if(a==="div-back"){
    if(!backStack.dismiss("divisao")){
      ui.screen="inicio"; window.scrollTo(0,0); render(); } }
  else if(a==="consulta-planejar") consultaPlanejar();
  else if(a==="orc-pick"){
    const i=state.divisions.findIndex(d=>d.id===id);
    if(i>=0){
      ui.orcIdx=i;
      anunciarOrc(planAnuncio(state.divisions[i],totals().receitasPrev));
      /* volta pra pilha neste orçamento, foco na pilha (não no expand) */
      ui.campoFocusReturn="#orcStack";
    }
    campoBack();
  }
  else if(a==="notif-open") openNotifInbox();
  else if(a==="notif-close") closeNotifInbox();
  else if(a==="notif-config") openNotifConfig();
  else if(a==="notif-expand"){
    const card=el.closest(".notif-card");
    const aberto=card&&card.classList.toggle("expanded");
    el.setAttribute("aria-expanded",aberto?"true":"false");
    el.textContent=aberto?"Ver menos":"Ver mais";
    if(!aberto) requestAnimationFrame(medirVerMais); }
  else if(a==="notif-read-all"){
    syncInbox();
    (state.notifications||[]).forEach(n=>{ n.read=true; });
    save(); render();
    document.querySelectorAll(".notif-card.unread").forEach(card=>{
      card.classList.remove("unread");
      const dot=card.querySelector(".notif-dot"); if(dot) dot.remove();
      const main=card.querySelector(".notif-main");
      if(main) main.setAttribute("aria-label",
        main.getAttribute("aria-label").replace(/^Não lida\. /,""));
    });
    const tools=document.querySelector(".notif-tools");
    if(tools) tools.remove();
    requestAnimationFrame(medirVerMais);
    const x=document.querySelector('[data-action="notif-close"]');
    if(x) x.focus({preventScroll:true}); }
  else if(a==="notif-item"){
    const n=(state.notifications||[]).find(x=>x.key===id);
    if(!n) return;
    n.read=true; save(); render();
    openNotifDestination(n); }
  else if(a==="close-sheet") closeSheet();
  else if(a==="modal-cancel") closeModal();
  else if(a==="modal-confirm"){ const fn=modalConfirmFn; closeModal(); if(fn) fn(); }
  else if(a==="form-status"){ const sw=el.querySelector(".switch");
    if(sw){ sw.classList.toggle("on"); el.setAttribute("aria-checked",sw.classList.contains("on"));
      /* ligar Efetivada desliga Sem vencimento na hora */
      if(el.dataset.switchId==="form-status"&&sw.classList.contains("on")){
        const nd=$("#fNoDue"), ndBtn=nd&&nd.closest?nd.closest("[data-action='form-status']"):null;
        if(nd) nd.classList.remove("on");
        if(ndBtn) ndBtn.setAttribute("aria-checked","false");
      } } }
  else if(a==="desc-sug-pick") pickDescSug(id);
  else if(a==="desc-sug-hide") hideDescSugItem(id);
  else if(a==="form-amount") openCalculator();
  else if(a==="sel-open") openSelect(id,el);
  else if(a==="sel-pick") pickSelect(el.dataset.v);
  else if(a==="sel-create") selCreate();
  else if(a==="sel-clear-search"){ if(selOpen){ selOpen.query="";
      paintSelPop(false); positionSelPop();
      const n=$("#selSearch"); if(n) n.focus(); } }
  else if(a==="acc-save"){
    const name=$("#accName").value.trim();
    if(!name){ toastWarn("Informe um nome para a conta."); return; }
    if(state.accounts.some(x=>nomeChave(x.name)===nomeChave(name))){
      toastWarn(`Já existe uma conta chamada ${name}.`); return; }
    const nova={id:uid(),name};
    state.accounts.push(nova); save();
    ui.accReturnForm=false;
    if(ui.formDraft) ui.formDraft[ui.accReturnField==="fToAccount"?"toAccountId":"accountId"]=nova.id;
    reopenFormFromDraft();
    toast("Conta criada."); }
  else if(a==="form-save") saveForm();
  else if(a==="form-delete"){ excluirLancamento(ui.editingId); }
  else if(a==="search-clear"){ ui.query=""; ui.extratoEscopo=null; render();
    const n=$("#searchInput"); if(n) n.focus(); }
  else if(a==="search-all"){ ui.extratoEscopo="todos"; render();
    const n=$("#searchInput"); if(n) n.focus(); }
  else if(a==="search-scope-off"){ ui.extratoEscopo=null; render(); }
  else if(a==="cal-day"){ ui.calDay=el.dataset.v;
    const y=window.scrollY||0; render(); restoreScroll(y); }
  else if(a==="rel-tab"){ if(ui.relTab!==el.dataset.v){
      const de=ui.relTab;
      ui.relAnim={kind:"tab",from:de,
        dir:REL_TABS.indexOf(el.dataset.v)>REL_TABS.indexOf(de)?1:-1};
      ui.relTab=el.dataset.v;
      const y=window.scrollY||0; render(); restoreScroll(y); }
    const b=document.querySelector(`[data-action="rel-tab"][data-v="${el.dataset.v}"]`);
    if(b) b.focus({preventScroll:true}); }
  else if(a==="cat-rel"){
    if(el.dataset.grupo==="receitas") ui.catSelRec=el.dataset.v;
    else ui.catSelDesp=el.dataset.v;
    const y=window.scrollY||0; render(); restoreScroll(y);
    const b=document.querySelector(
      `[data-cat-grupo="${el.dataset.grupo}"] button[data-action="cat-rel"][data-v="${el.dataset.v}"]`);
    if(b&&e.detail===0) b.focus({preventScroll:true}); }
  else if(a==="plan-prev") planTrocaAtalho(-1,'[data-action="plan-prev"]');
  else if(a==="plan-next") planTrocaAtalho(1,'[data-action="plan-next"]');
  else if(a==="plan-step"){
    if(ui.planSuppressStepUntil&&Date.now()<ui.planSuppressStepUntil) return;
    planStep(id,Number(el.dataset.delta),
      `[data-action="plan-step"][data-delta="${el.dataset.delta}"]`); }
  else if(a==="plan-value-edit"){ ui.planEditId=id; render(); }
  else if(a==="plan-sheet") openPlanSheet(id,el.dataset.from);
  else if(a==="plan-sheet-step") planSheetStep(Number(el.dataset.delta));
  else if(a==="plan-sheet-save"){
    const d=state.divisions.find(x=>x.id===id); if(!d) return;
    const nome=($("#planName").value||"").trim();
    /* nome vazio/duplicado mantém a folha e a pendência da nova */
    if(!nome){ toastWarn("A divisão precisa de um nome."); return; }
    if(state.divisions.some(x=>x.id!==id&&normText(x.name)===normText(nome))){
      toastWarn(`Já existe uma divisão chamada ${nome}.`); return; }
    const pendente=ui.planNovaPendente&&ui.planNovaPendente.id===id
      ?ui.planNovaPendente:null;
    /* Desfazer de salvar a nova volta ao antes da criação */
    const snap=pendente?pendente.snap:planSnapshot(), y=window.scrollY||0;
    d.name=nome; save();
    if(pendente) ui.planNovaPendente=null; /* limpa antes de fechar */
    closeSheet();
    anunciarPlano(planAnuncio(d,totals().receitasPrev));
    render(); restoreScroll(y); planFolhaRetorno(id);
    planToast("Divisão salva.",snap); }
  else if(a==="plan-add"){
    const cor=corLivre(new Set(state.divisions.map(d=>divColor(d))));
    const nova={id:uid(),name:"Nova divisão",percent:0,color:cor};
    /* nasce pendente: só o Salvar da folha confirma a criação */
    ui.planNovaPendente={id:nova.id,snap:planSnapshot(),
      planIdx:ui.planIdx,orcIdx:ui.orcIdx};
    /* entra manual em 0% antes da restante (que continua a última) */
    state.divisions.splice(Math.max(0,state.divisions.length-1),0,nova);
    normalizeDivisionPercents();
    ui.planIdx=state.divisions.findIndex(d=>d.id===nova.id);
    save();
    anunciarPlano(planAnuncio(nova,totals().receitasPrev));
    render();
    openPlanSheet(nova.id,"pilha");
    const input=$("#planName");
    if(input){ input.focus(); if(input.select) input.select(); } }
  else if(a==="plan-delete"){
    if(ui.planNovaPendente&&ui.planNovaPendente.id===id) return;
    if(state.divisions.length<=1){ toastWarn("Precisa de pelo menos uma divisão."); return; }
    const div=state.divisions.find(d=>d.id===id); if(!div) return;
    const cats=state.categories.filter(c=>c.divisionId===id);
    const restante=state.divisions[state.divisions.length-1];
    const snap=planSnapshot();
    let consequencia="";
    if(div.id!==restante.id)
      consequencia=` e os ${div.percent}% voltam pra ${restante.name}`;
    else if(div.id===restante.id){
      const penultima=state.divisions[state.divisions.length-2];
      const somaOutras=state.divisions.slice(0,-2)
        .reduce((a,d)=>a+(Number(d.percent)||0),0);
      consequencia=` e ${penultima.name} vira a restante, fechando os 100%`
        +` (de ${penultima.percent}% pra ${100-somaOutras}%)`;
    }
    confirmModal({titulo:"Excluir divisão?",
      texto:`${div.name} sai do planejamento${consequencia}.`
        +(cats.length?` ${cats.length} categoria${cats.length>1?"s ficam":" fica"} sem divisão (${cats.map(c=>c.name).join(", ")}).`:"")
        +" O histórico continua no extrato.",
      confirmar:"Excluir",
      onConfirm:()=>{
        const indice=state.divisions.findIndex(d=>d.id===id);
        const y=window.scrollY||0;
        state.divisions=state.divisions.filter(d=>d.id!==id);
        /* restante absorve; se era ela, a penúltima vira a restante */
        normalizeDivisionPercents();
        planIdxAtual();
        save(); closeSheet();
        anunciarPlano(planAnuncio(state.divisions[ui.planIdx],totals().receitasPrev));
        /* do expand, a lista atualiza no lugar (pilha atrás idem,
           mesmo estado) e o foco cai no lápis de quem ocupou o lugar */
        render(); restoreScroll(y); planFolhaRetorno(id,indice);
        planToast("Divisão excluída.",snap); }}); }
  else if(a==="plan-expand") openPlanExpand();
  else if(a==="plan-expand-back") closePlanExpand();
  else if(a==="plan-pick"){
    const i=state.divisions.findIndex(d=>d.id===id);
    if(i>=0) ui.planIdx=i;
    closePlanExpand();
    anunciarPlano(planAnuncio(state.divisions[ui.planIdx],totals().receitasPrev));
    const live=$("#planLive"); if(live){ live.textContent=ui.planAnnounce; ui.planAnnounce=""; } }
  else if(a==="plan-transfer-remove"){
    const doMes=state.budgetTransfers.filter(t=>t.month===ui.month&&(t.fromId===id||t.toId===id));
    const ultima=doMes[doMes.length-1]; if(!ultima) return;
    const snap=planSnapshot();
    state.budgetTransfers=state.budgetTransfers.filter(t=>t.id!==ultima.id);
    save(); render();
    planToast("Transferência removida.",snap); }
  else if(a==="cat-move"){
    const i=state.categories.findIndex(c=>c.id===id);
    const j=i+Number(el.dataset.delta);
    if(i<0||j<0||j>=state.categories.length) return;
    const [c]=state.categories.splice(i,1);
    state.categories.splice(j,0,c);
    save(); render(); openCatEdit(id);
    toast(`${c.name} ${Number(el.dataset.delta)<0?"subiu":"desceu"} na lista.`); }
  else if(a==="cat-edit") openCatEdit(id);
  else if(a==="cat-icon"){
    ui.catIcon=id;
    document.querySelectorAll(".icon-pick").forEach(b=>b.classList.toggle("on",b.dataset.id===id)); }
  else if(a==="cat-save"){
    const name=$("#catName").value.trim();
    if(!name){ toastWarn("A categoria precisa de um nome."); return; }
    if(state.categories.some(x=>x.id!==ui.catEditId
       &&nomeChave(x.name)===nomeChave(name))){
      toastWarn(`Já existe uma categoria chamada ${name}.`); return; }
    const divisionId=$("#catDivision").value;
    let savedCat=null;
    if(ui.catEditId){
      const c=state.categories.find(x=>x.id===ui.catEditId); if(!c) return;
      c.name=name; c.divisionId=divisionId; c.icon=ui.catIcon||guessCatIcon(c);
      savedCat=c;
    }else{
      const nc={id:uid(),name,divisionId,
        color:corLivre(new Set(state.categories.map(c=>catColor(c))))};
      nc.icon=(ui.catIcon&&ui.catIcon!=="tag")?ui.catIcon:guessCatIcon(nc);
      state.categories.push(nc);
      savedCat=nc;
    }
    save();
    if(ui.catReturnForm){
      ui.catReturnForm=false;
      if(ui.formDraft){ ui.formDraft.categoryId=savedCat.id;
        ui.formDraft.divisionId=savedCat.divisionId; }
      reopenFormFromDraft();
      toast("Categoria criada.");
    }else{ closeSheet(); render();
      toast(ui.catEditId?"Categoria salva.":"Categoria criada."); } }
  else if(a==="cat-delete"){
    const c=state.categories.find(x=>x.id===ui.catEditId); if(!c) return;
    if(state.categories.length<=1){ toastWarn("Precisa de pelo menos uma categoria."); return; }
    const snap=JSON.stringify(state.categories);
    state.categories=state.categories.filter(x=>x.id!==c.id);
    save(); closeSheet(); render();
    toast("Categoria excluída.",{undo:()=>{ state.categories=JSON.parse(snap); save(); render(); }}); }
  else if(a==="cat-new") openCatEdit(null);
  else if(a==="sort-open") openSort(el.dataset.v,el);
  else if(a==="sort-pick"){
    if(ui.sortWhich==="extrato") ui.sortExtrato=el.dataset.v;
    else ui.sortCompromissos=el.dataset.v;
    closeDropdown(); render(); }
  else if(a==="budget-transfer"){
    const fromId=$("#btFrom").value,toId=$("#btTo").value,amount=parseMoney($("#btAmount").value);
    if(fromId===toId){ toastWarn("Escolha divisões diferentes."); return; }
    if(amount<=0){ toastWarn("Informe um valor maior que zero."); return; }
    const base=totals().receitasPrev;
    const excesso=transferenciaExcesso(fromId,amount,base);
    const origem=state.divisions.find(d=>d.id===fromId);
    const destino=state.divisions.find(d=>d.id===toId);
    const aplicar=()=>{
      const snap=planSnapshot();
      state.budgetTransfers.push({id:uid(),month:ui.month,fromId,toId,amount,date:todayISO()});
      save();
      ui.planIdx=state.divisions.findIndex(d=>d.id===toId);
      anunciarPlano(planAnuncio(destino,base));
      render();
      planToast(`Transferidos ${money(amount)} pra ${destino.name}.`,snap); };
    if(excesso>0)
      confirmModal({titulo:"Passa do livre",
        texto:`${origem.name} tem ${money(Math.max(0,amount-excesso))} livres. Transferir ${money(amount)} deixa o limite dela ${money(excesso)} abaixo do já gasto e comprometido.`,
        confirmar:"Transferir mesmo assim",onConfirm:aplicar});
    else aplicar(); }
  else if(a==="reminder-open") openReminderSheet(el.dataset.v);
  else if(a==="reminder-toggle"){
    const d=ui.reminderDraft; d[el.dataset.v]=!d[el.dataset.v]; renderReminderSheet(); }
  else if(a==="reminder-antes"){ ui.reminderDraft.before=el.dataset.v; renderReminderSheet(); }
  else if(a==="reminder-switch"){
    const campo=REMINDER_KINDS[el.dataset.v].campo;
    state.notif[campo]=!state.notif[campo]; save(); render(); }
  else if(a==="quiet-toggle"){ state.notif.quiet=!state.notif.quiet; save(); render(); }
  else if(a==="reminder-apply"){
    const kind=ui.reminderKind,d=ui.reminderDraft,n=state.notif;
    n[REMINDER_KINDS[kind].campo]=d.on;
    if(kind==="vencimento"){ n.dueBefore=d.before; n.overdue=d.overdue; n.dueTime=d.time; }
    else if(kind==="receita"){ n.receivableBefore=d.before; n.receivableTime=d.time; }
    else if(kind==="orcamento") n.budgetPct=d.budgetPct;
    else if(kind==="saldo") n.projectedTime=d.time;
    else if(kind==="diario") n.dailyTime=d.time;
    else if(kind==="backup") n.backupTime=d.time;
    save(); closeSheet(); render(); toast("Lembrete atualizado."); }
  else if(a==="default-account"){ state.defaultAccountId=id; save(); render();
    toast(`${accName(id)} é a conta padrão.`); }
  else if(a==="account-add"){
    const name=$("#newAccountName").value.trim();
    if(!name){ toastWarn("Informe um nome para a conta."); return; }
    if(state.accounts.some(x=>nomeChave(x.name)===nomeChave(name))){
      toastWarn(`Já existe uma conta chamada ${name}.`); return; }
    state.accounts.push({id:uid(),name}); save(); render(); toast("Conta criada."); }
  else if(a==="account-edit"){
    const conta=state.accounts.find(x=>x.id===id); if(!conta) return;
    openSheet(`<h2>Renomear conta</h2>
      <div class="field"><label for="accRename">Nome</label>
      <input id="accRename" value="${esc(conta.name)}"></div>
      <button class="primary" data-action="acc-rename-save" data-id="${conta.id}">Salvar</button>
      ${state.accounts.length>1
        ?`<button class="danger-link" data-action="account-delete" data-id="${conta.id}">Excluir conta</button>`
        :`<p class="small" style="text-align:center;margin-top:12px">É a única conta — crie outra antes de excluir esta.</p>`}`);
    const inp=$("#accRename"); if(inp&&inp.focus) inp.focus(); }
  else if(a==="acc-rename-save"){
    const conta=state.accounts.find(x=>x.id===id); if(!conta) return;
    const name=$("#accRename").value.trim();
    if(!name){ toastWarn("Informe um nome para a conta."); return; }
    if(state.accounts.some(x=>x.id!==id&&nomeChave(x.name)===nomeChave(name))){
      toastWarn(`Já existe uma conta chamada ${name}.`); return; }
    conta.name=name; save(); closeSheet(); render();
    toast("Conta renomeada."); }
  else if(a==="account-delete"){
    const conta=state.accounts.find(x=>x.id===id); if(!conta) return;
    if(state.accounts.length<=1){
      toastWarn("Precisa de pelo menos uma conta."); return; }
    const movs=movimentosDaConta(id);
    const eraPadrao=state.defaultAccountId===id;
    if(!movs.length){
      const destino=state.accounts.find(x=>x.id!==id);
      confirmModal({titulo:"Excluir conta?",
        texto:`${conta.name} não tem lançamentos e sai da lista.`
          +(eraPadrao?` ${destino.name} vira a conta padrão e recebe o saldo inicial.`:""),
        confirmar:"Excluir",
        onConfirm:()=>{
          const r=excluirConta(id,destino.id); if(!r) return;
          save(); closeSheet(); render();
          toast("Conta excluída.",{undo:()=>{
            restaurarConta(r.snap); save(); render(); }});
        }});
      return;
    }
    const outras=state.accounts.filter(x=>x.id!==id);
    openSheet(`<h2>Excluir ${esc(conta.name)}?</h2>
      <p class="small" style="font-size:14px;margin-bottom:14px">${movs.length} lançamento${movs.length===1?"":"s"} ${movs.length===1?"move":"movem"} pra conta destino — nenhum some. Transferências entre as duas ficam registradas na conta destino.${eraPadrao?" A conta destino vira a padrão e recebe o saldo inicial.":""}</p>
      ${selField({icone:"landmark",label:"Mover lançamentos para",id:"accDestino",
        variant:"field",options:outras.map(x=>[x.id,x.name,money(accountBalance(x.id))]),
        value:outras[0].id})}
      <button class="danger-link" data-action="account-delete-confirm" data-id="${conta.id}">Excluir e mover</button>
      <button class="ghost-btn" data-action="close-sheet" style="width:100%;margin-top:8px">Cancelar</button>`); }
  else if(a==="account-delete-confirm"){
    const destinoId=$("#accDestino")?$("#accDestino").value:"";
    const r=excluirConta(id,destinoId); if(!r) return;
    save(); closeSheet(); render();
    toast(`Conta excluída. Lançamentos movidos pra ${r.destino.name}.`,
      {undo:()=>{ restaurarConta(r.snap); save(); render(); }}); }
  else if(a==="export") exportBackup();
  else if(a==="import") $("#importFile").click();
  else if(a==="fab-close") closeFabDial();
  else if(a==="filter-open"){
    if(filterPopState) closeFilterPop(); /* clicar de volta fecha */
    else openFilterPop("main",null,el); }
  else if(a==="filter-cat") openFilterPop("values",el.dataset.cat,el);
  else if(a==="filter-token"){
    const part=el.dataset.part;
    openFilterPop(part==="op"?"ops":"values",el.dataset.cat,el); }
  else if(a==="filter-value") pickFilterValue(el.dataset.cat,el.dataset.v,el);
  else if(a==="filter-op"){
    const f=ui.filters[el.dataset.cat];
    if(f) f.op=el.dataset.v;
    closeFilterPop(); render(); }
  else if(a==="filter-remove-last"){
    const ids=Object.keys(ui.filters);
    if(ids.length) delete ui.filters[ids[ids.length-1]];
    closeFilterPop(); render(); }
  else if(a==="filter-clear"){ ui.filters={}; closeFilterPop(); render(); }
  else if(a==="form-date"){
    openDatePicker(ui.formDate||todayISO(),iso=>{
      ui.formDate=iso;
      const lbl=$("#fDateLabel"); if(lbl) lbl.textContent=fmtDate(iso)+"/"+iso.slice(0,4);
    }); }
  else if(a==="reminder-time"){
    openTimeWheel(ui.reminderDraft.time||"09:00",hhmm=>{
      ui.reminderDraft.time=hhmm;
      renderReminderSheet(); }); }
  else if(a==="delete-account") confirmDeleteData();
});
/* Saldo inicial oculto: valor só aparece após foco explícito no
   campo; sair sem editar re-mascara. */
document.addEventListener("focusin",e=>{
  const c=e.target;
  if(!c||c.id!=="initialBalance"||!state.hide) return;
  if(c.dataset.revealed==="1") return;
  c.dataset.revealed="1";
  c.value=(state.initialBalance/100).toFixed(2).replace(".",",");
  if(c.select) c.select();
});
document.addEventListener("focusout",e=>{
  const c=e.target;
  if(!c||c.id!=="initialBalance"||!state.hide) return;
  const atual=(state.initialBalance/100).toFixed(2).replace(".",",");
  if(c.value.trim()===atual){ c.value=""; delete c.dataset.revealed; }
});
document.addEventListener("keydown",e=>{
  if(e.key==="Tab"){
    const topo=topLayer();
    if(topo){
      e.preventDefault();
      /* Desfazer vivo circula junto, sem vazar pro fundo */
      const els=cicloTrap(focusaveis(topo.el),toastUndoBotoes());
      if(!els.length){ focarPrimeiro(topo); return; }
      const atual=els.indexOf(document.activeElement);
      els[proximoFoco(els.length,atual,e.shiftKey)].focus({preventScroll:true});
      return;
    }
  }
  if(e.target&&e.target.id==="planValueInput"&&e.key==="Enter"){ e.preventDefault(); commitPlanValue(); return; }
  if(e.target&&e.target.id==="planValueInput"&&e.key==="Escape"){
    ui.planEditId=null; ui.planFocus='[data-action="plan-value-edit"]'; render(); return; }

  if(e.key==="Enter"&&e.target&&(e.target.id==="quickInput"||e.target.id==="onbQuickInput")){
    e.preventDefault(); submitPrompt(e.target); }
  if(["ArrowLeft","ArrowRight","Home","End"].includes(e.key)
     &&e.target&&e.target.closest&&e.target.closest('[role="tab"][data-action="rel-tab"]')){
    e.preventDefault();
    const tabs=[...document.querySelectorAll('[role="tab"][data-action="rel-tab"]')];
    const i=tabs.indexOf(e.target.closest('[role="tab"]'));
    const alvo=e.key==="Home"?tabs[0]:e.key==="End"?tabs[tabs.length-1]
      :tabs[(i+(e.key==="ArrowRight"?1:-1)+tabs.length)%tabs.length];
    if(alvo) alvo.click();
    return; }
  /* J-09: gráfico é um controle só — setas movem seleção e foco,
     Home/End vão às pontas, Enter/Espaço confirma pelo toque. */
  if(["ArrowLeft","ArrowRight","Home","End"].includes(e.key)
     &&e.target&&e.target.closest){
    const alvo=e.target.closest('rect[data-action="evo-faixa"],rect[data-action="evo-dia"]');
    if(alvo){
      e.preventDefault();
      const acao=alvo.dataset.action;
      const n=acao==="evo-faixa"?faixasDoMes(ui.month).length
        :new Date(Number(ui.month.slice(0,4)),Number(ui.month.slice(5,7)),0).getDate();
      let i=acao==="evo-faixa"?(ui.evoFaixa??Number(alvo.dataset.v))
        :(ui.evoDia?ui.evoDia-1:Number(alvo.dataset.v));
      i=e.key==="Home"?0:e.key==="End"?n-1
        :Math.max(0,Math.min(n-1,i+(e.key==="ArrowRight"?1:-1)));
      if(acao==="evo-faixa") ui.evoFaixa=i; else ui.evoDia=i+1;
      render();
      const novo=document.querySelector(`rect[data-action="${acao}"][data-v="${i}"]`);
      if(novo&&novo.focus) novo.focus({preventScroll:true});
      return;
    }
  }
  /* role=button sem clique nativo (rect SVG da faixa/dia do
     gráfico): Enter/Espaço disparam o
     clique de verdade, detail 0, pelo mesmo handler do toque.
     e.target.click() não existe no rect SVG deste Chromium — a
     ativação era engolida em silêncio (revisão da v0.35.1). */
  if((e.key==="Enter"||e.key===" ")&&e.target&&e.target.closest){
    const alvo=e.target.closest('[role="button"][data-action]');
    if(alvo&&alvo===e.target
       &&!/^(button|a|input|select|textarea)$/i.test(alvo.tagName)){
      e.preventDefault();
      alvo.dispatchEvent(new MouseEvent("click",
        {bubbles:true,cancelable:true,detail:0}));
      return; } }
  if(handleSelKey(e)) return;
  if(e.key==="Escape"){
    const topoEsc=topLayer();
    if(topoEsc&&["login","legalAccept","onboarding"].includes(topoEsc.id)
       &&!backStack.ids().length) return;
    /* Uma camada por vez, a de cima da pilha — mesma ordem do
       voltar do Android. Veto (descartar alterações) mantém tudo. */
    if(!backStack.dismiss()) backFallbackScreen();
  }
});
document.addEventListener("click",e=>{
  /* Repintar o popover remove o item tocado do DOM no meio do clique:
     alvo solto não é clique fora. Sem isto o popover fechava no mesmo
     toque em que abria os valores (fantasma transparente no aparelho). */
  if(e.target&&e.target.isConnected===false) return;
  if(e.target.id==="modalBack") closeModal();
  /* clique no toast não fecha camada leve por baixo dele */
  if(e.target.closest&&e.target.closest("#toastPilha")) return;
  const camMenu=$("#camMenu");
  if(camMenu&&camMenu.classList.contains("open")
     &&!e.target.closest("#camMenu")&&!e.target.closest("[data-action='cam-menu']")) closeCamMenu();
  const dd=$("#dropdown");
  if(dd&&dd.classList.contains("open")&&!e.target.closest("#dropdown")
     &&!e.target.closest("[data-action='sort-open']")) closeDropdown();
  const fp=$("#filterPop");
  if(fp&&fp.classList.contains("open")&&!e.target.closest("#filterPop")
     &&!e.target.closest("[data-action='filter-open'],[data-action='filter-token'],[data-action='filter-cat'],[data-action='filter-value'],[data-action='filter-op'],[data-action='filter-remove-last'],[data-action='filter-clear']")) closeFilterPop();
});
document.addEventListener("input",e=>{
  if(e.target&&e.target.id==="fDesc") renderDescSug();
  if(e.target&&e.target.id==="selSearch"&&selOpen){
    const pos=e.target.selectionStart;
    selOpen.query=e.target.value;
    paintSelPop(false); positionSelPop();
    const n=$("#selSearch");
    if(n){ n.focus(); try{ n.setSelectionRange(pos,pos); }catch(err){} }
  }
});
document.addEventListener("pointerdown",e=>{
  /* tocar no toast (Desfazer) não é tocar fora: não fecha o
     popover nem consome o clique */
  if(e.target.closest&&e.target.closest("#toastPilha")) return;
  const topo=topLayer();
  if(!topo||!POPOVER_LAYERS.includes(topo.id)) return;
  const trigger=layerTrigger(topo.id);
  const dentro=topo.el.contains(e.target)
    ||(trigger&&trigger.contains&&trigger.contains(e.target))
    ||(topo.id==="filterPop"&&e.target.closest
       &&e.target.closest("[data-action='filter-open'],[data-action='filter-token']"));
  if(dentro) return;
  e.preventDefault(); e.stopPropagation();
  layerSuppressClick=true;
  closePopoverLayer(topo.id);
},true);
document.addEventListener("click",e=>{
  if(!layerSuppressClick) return;
  layerSuppressClick=false;
  e.preventDefault(); e.stopPropagation();
},true);
document.addEventListener("scroll",()=>{ if(selOpen) positionSelPop(); },true);
window.addEventListener("resize",()=>{ if(selOpen) positionSelPop();
  if(document.querySelector(".notif-sheet.open")) requestAnimationFrame(medirVerMais);
  /* painel do Planejamento: a janela de pontinhos segue a largura
     nova sem re-render da tela (scroll/foco/edição intactos) */
  const pontos=document.querySelector(".plan-panel .plan-dots");
  if(pontos) pontos.innerHTML=planDotsHTML(planIdxAtual()); });
/* Voltar do Android: a pilha fecha só a camada de cima (modal/
   calculadora/picker/select/popover > folha > full page > aba),
   pula entrada velha de camada já fechada pela tela e não sai do
   app com camada aberta. */
window.addEventListener("popstate",()=>{
  if(backStack.pop().action==="exit"){
    const topo=topLayer();
    /* login/aceite/onboarding bloqueiam: voltar não navega atrás */
    if(topo&&["login","legalAccept","onboarding"].includes(topo.id)) return;
    backFallbackScreen();
  }
});


let sheetDrag=null;
document.addEventListener("pointerdown",e=>{
  if(!e.target.closest(".sheet-grab")||e.target.closest(".sheet-x")) return;
  const sheet=$("#sheet"); if(!sheet.classList.contains("open")) return;
  sheetDrag={startY:e.clientY,dy:0,lastY:e.clientY,lastT:performance.now(),vel:0};
  sheet.style.transition="none";
  e.preventDefault();
});
document.addEventListener("pointermove",e=>{
  if(!sheetDrag) return;
  const now=performance.now(), dt=Math.max(1,now-sheetDrag.lastT);
  sheetDrag.vel=(e.clientY-sheetDrag.lastY)/dt;
  sheetDrag.lastY=e.clientY; sheetDrag.lastT=now;
  sheetDrag.dy=e.clientY-sheetDrag.startY;
  const dy=sheetDrag.dy;
  $("#sheet").style.transform=dy>=0
    ? `translate(-50%,${dy}px)`
    : `translate(-50%,${-Math.min(90,-dy*0.5)}px)`;
  e.preventDefault();
});
function endSheetDrag(){
  if(!sheetDrag) return;
  const {dy,vel}=sheetDrag; sheetDrag=null;
  const sheet=$("#sheet");
  sheet.style.transition="transform .45s cubic-bezier(.22,1.35,.36,1)";
  if((dy>(Number(sheet.dataset.dragClose)||110)||vel>0.55)&&!editDirty()){
    sheet.style.transform="translate(-50%,calc(100% + 24px))";
    setTimeout(()=>{ closeSheet(); sheet.style.transform=""; sheet.style.transition=""; },220);
  }else{
    if(dy>(Number(sheet.dataset.dragClose)||110)||vel>0.55) closeSheet(); /* modal pergunta */
    sheet.style.transform="";
    setTimeout(()=>{ sheet.style.transition=""; },460);
  }
}
document.addEventListener("pointerup",endSheetDrag);
document.addEventListener("pointercancel",endSheetDrag);

let dragState=null;
document.addEventListener("pointerdown",e=>{
  const handle=e.target.closest("[data-drag]"); if(!handle) return;
  const list=$("#catList"); if(!list) return;
  const rows=[...list.querySelectorAll(".cat-row")];
  const row=handle.closest(".cat-row");
  const index=rows.indexOf(row);
  dragState={rows,row,index,target:index,startY:e.clientY,
             rowH:row.getBoundingClientRect().height};
  row.classList.add("dragging");
  rows.forEach(r=>{ if(r!==row) r.style.transition="transform .16s ease"; });
  e.preventDefault();
});
document.addEventListener("pointermove",e=>{
  if(!dragState) return;
  const {rows,row,index,rowH,startY}=dragState;
  const dy=e.clientY-startY;
  row.style.transform=`translateY(${dy}px)`;
  const target=Math.max(0,Math.min(rows.length-1,index+Math.round(dy/rowH)));
  dragState.target=target;
  rows.forEach((r,i)=>{
    if(r===row) return;
    let shift=0;
    if(index<target&&i>index&&i<=target) shift=-rowH;
    else if(index>target&&i<index&&i>=target) shift=rowH;
    r.style.transform=shift?`translateY(${shift}px)`:"";
  });
  e.preventDefault();
});
function endDrag(){
  if(!dragState) return;
  const {index,target}=dragState; dragState=null;
  if(target!==index){
    const [moved]=state.categories.splice(index,1);
    state.categories.splice(target,0,moved);
    save(); toast(`${moved.name} agora é a ${target+1}ª categoria.`);
  }
  render();
}
document.addEventListener("pointerup",endDrag);
document.addEventListener("pointercancel",endDrag);

["#photoCamera","#photoGallery"].forEach(sel=>{
  const input=$(sel); if(!input) return;
  input.addEventListener("change",e=>{ handlePhotoFile(e.target.files[0]); e.target.value=""; });
});
$("#importFile").addEventListener("change",e=>{
  const file=e.target.files[0]; if(!file) return;
  file.text().then(txt=>{
    e.target.value="";
    let data;
    try{ data=JSON.parse(txt);
      if(!data||typeof data!=="object"||Array.isArray(data)
         ||!Array.isArray(data.movements)) throw new Error("formato");
    }catch(err){ toastWarn("Esse arquivo não é um backup do Hermfy.");
      return; }
    /* Confirmação antes de substituir: quantidades dos dois lados.
       Cancelar (ou arquivo inválido acima) não toca em nada. */
    const qtd=n=>`${n} lançamento${n===1?"":"s"}`;
    const atual=state.movements.length, novo=data.movements.length;
    confirmModal({titulo:"Substituir pelos dados do backup?",
      texto:(novo===0
        ?`O backup está vazio: importar zera os ${qtd(atual)} deste aparelho. `
        :`Este aparelho tem ${qtd(atual)}; o backup tem ${qtd(novo)}. `)
        +"Importar substitui os dados atuais pelos do arquivo. "
        +"Não é possível desfazer.",
      confirmar:"Importar e substituir",
      onConfirm:()=>{
        const estadoAnterior=state;
        let persistidoAnterior=null;
        try{ persistidoAnterior=localStorage.getItem(KEY); }catch(e){}
        try{
          const backupAnterior=state.lastBackup;
          const inboxAnterior=state.notifications;
          const anchorAnterior=state.inboxBackupAnchor;
          const aceiteAnterior=state.legalAcceptance;
          state=data; normalizeState(); delete state.seedData;
          if(!state.lastBackup&&backupAnterior)
            state.lastBackup=backupAnterior;
          if(!Array.isArray(data.notifications)&&inboxAnterior)
            state.notifications=inboxAnterior;
          if(!state.inboxBackupAnchor&&anchorAnterior)
            state.inboxBackupAnchor=anchorAnterior;
          /* aceite é deste aparelho: backup não aceita por você */
          state.legalAcceptance=aceiteAnterior||null;
          (state.movements||[]).forEach(m=>delete m.notes);
          /* quem importa backup não vê onboarding, mesmo vazio */
          state.onboarding={seen:true};
          if(state.onboarding){ delete state.onboarding.divisions;
            delete state.onboarding.reminders;
            delete state.onboarding.backup;
            delete state.onboarding.legacy; }
          ui.month=thisMonth(); ui.screen="perfil-detalhe";
          ui.perfilPage="backup";
          render(); /* render antes de persistir: se quebrar, rollback */
          if(!save())
            toastWarn("Backup lido, mas não consegui salvar neste aparelho.");
          else toast("Backup importado.");
          maybeLegalAcceptance();
        }catch(err){ state=estadoAnterior;
          try{ if(persistidoAnterior==null)
              localStorage.removeItem(KEY);
            else localStorage.setItem(KEY,persistidoAnterior);
          }catch(e){}
          render();
          toastWarn("Esse arquivo não é um backup do Hermfy."); }
      }});
  });
});

/* Cash vivo completo no cabeçalho (v0.22.5): piscar com timing variado
   e piscada dupla ocasional, olhar pose a pose com antecipação do corpo
   e follow through — portado do mascote-vivo, escalas pros 46px.
   Inicializa uma vez só (cabeçalho é estático); reduced-motion desliga. */
let cashBlinkFn = null;
function initCashVivo(){
  const cash = $("#cashBtn");
  if(!cash || cash.dataset.vivo) return;
  cash.dataset.vivo = "1";
  const gaze = cash.querySelector(".cash-gaze"),
        blink = cash.querySelector(".cash-blink"),
        lean = cash.querySelector(".cash-lean");
  if(!gaze || !blink || !lean || typeof blink.animate !== "function") return;
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const rand = (a,b)=>a + Math.random()*(b-a);
  const later = (fn,ms)=>{ const t = setTimeout(fn,ms); if(t && t.unref) t.unref(); return t; };
  function doBlink(){
    blink.animate([
      { transform:"scaleY(1)",   offset:0 },
      { transform:"scaleY(.07)", offset:.38 },
      { transform:"scaleY(.07)", offset:.52 },
      { transform:"scaleY(1)",   offset:1 }
    ], { duration:300, easing:"cubic-bezier(.45,0,.3,1)" });
  }
  cashBlinkFn = doBlink;
  (function scheduleBlink(){
    later(()=>{
      doBlink();
      if(Math.random() < .22) later(doBlink, 330);
      scheduleBlink();
    }, rand(2600, 4600));
  })();
  const poses = [0,-1,0,1,0,1,0,-.65,0,-1,0,.65];
  let i = 0, curX = 0, curY = 0;
  function look(){
    const dir = poses[i % poses.length]; i++;
    /* unidade relativa aos 46px: olhar perceptível sem caricatura */
    const unit = Math.max(1.6, cash.clientWidth * .045);
    const x = dir * unit;
    const y = dir === 0 ? 0 : rand(-.8, .7);
    const leanFrom = dir === 0 ? 0 : -dir * 1;
    const leanTo = dir * .55;
    lean.animate([
      { transform:"rotate(0deg)",            offset:0 },
      { transform:"rotate("+leanFrom+"deg)", offset:.32 },
      { transform:"rotate("+leanTo+"deg)",   offset:.72 },
      { transform:"rotate(0deg)",            offset:1 }
    ], { duration:820, easing:"ease-in-out" });
    later(()=>{
      gaze.animate([
        { transform:"translate("+curX+"px,"+curY+"px)", offset:0 },
        { transform:"translate("+(x*1.14)+"px,"+y+"px)", offset:.68 },
        { transform:"translate("+x+"px,"+y+"px)", offset:1 }
      ], { duration:360, easing:"cubic-bezier(.22,1,.36,1)", fill:"forwards" });
      curX = x; curY = y;
    }, 190);
    const hold = dir === 0 ? rand(1200, 2200) : rand(850, 1600);
    later(look, 560 + hold);
  }
  later(look, 900);
}

save(); render(); initCashVivo(); maybeEntryGate();
