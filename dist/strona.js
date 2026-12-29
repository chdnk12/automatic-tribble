const q = s=>document.querySelector(s);
const toggle=q('#toggle'),menu=q('nav');
function closeMenu(){menu.classList.remove('show');toggle.setAttribute('aria-expanded','false')}
toggle.onclick=()=>toggle.setAttribute('aria-expanded',menu.classList.toggle('show'));
document.addEventListener('click',e=>{if(!toggle.contains(e.target))closeMenu()});
const samples=[[4,'Od której karty zacząć?'],[11,'Mruczenie przechodzi w „ma”'],[20,'Mapa czy mata?'],[23,'Pierwsze zdanie']];
let index=0;
const reader=q('#reader'),zoom=q('.zoom');
function render(){
 const [page,title]=samples[index];
 for(const img of document.querySelectorAll('.sheet img,.zoom img')){
 img.src='img/'+page+'.webp';img.alt=title}
 document.querySelectorAll('.controls span').forEach(el=>el.textContent='Strona '+page+' · '+(index+1)+' z 4');
 zoom.classList.remove('big');zoom.scrollTo(0,0)
}
function step(n){index=(index+n+samples.length)%samples.length;render()}
for(const c of document.querySelectorAll('.controls')){
 c.innerHTML='<button aria-label="Poprzednia strona">←</button><span aria-live="polite"></span><button aria-label="Następna strona">→</button>';
 c.firstChild.onclick=()=>step(-1);c.lastChild.onclick=()=>step(1)
}
reader.firstElementChild.insertAdjacentHTML('beforeend','<button aria-label="Zamknij podgląd">×</button>');
q('#reader button:last-child').onclick=()=>reader.close();
q('.sheet').onclick=()=>{render();reader.showModal()};
zoom.onclick=()=>zoom.classList.toggle('big');
document.onkeydown=e=>{
 if(e.key==='Escape')closeMenu();
 if(reader.open&&['ArrowLeft','ArrowRight'].includes(e.key))step(e.key==='ArrowRight'?1:-1)
};
render();
const cfg=oferta;
function url(s){try{return new URL(s).protocol==='https:'}catch{return false}}
const price=Number.isFinite(cfg.cena)&&cfg.cena>0;
if(price)q('#price').textContent=cfg.cena.toLocaleString('pl-PL',{style:'currency',currency:'PLN'});
function field(id,label,value,href){
 const el=document.createElement(href?'a':'span');
 el.textContent=label+(value?' · '+value:href?'':' · do uzupełnienia');
 if(href)el.href=href;
 q(id).append(el)
}
field('#dane','Sprzedawca',cfg.sprzedawca);
field('#dane','Kontakt',cfg.email,cfg.email?'mailto:'+cfg.email:null);
const docs=[['Regulamin sklepu',cfg.regulamin],['Polityka prywatności',cfg.prywatnosc],['Prawa konsumenta',cfg.prawaKonsumenta]];
docs.forEach(([label,link])=>field('#prawo',label,'',url(link)?link:null));
const ready=price&&url(cfg.koszyk)&&cfg.dostawa.trim()&&cfg.sprzedawca.trim()&&cfg.email.includes('@')&&docs.every(d=>url(d[1]));
document.querySelectorAll('.delivery').forEach(el=>el.textContent=ready?cfg.dostawa:'Wersja demonstracyjna. Sprzedaż jest wyłączona. Sposób dostarczenia pliku po płatności wymaga potwierdzenia.');
q('#buy').onclick=()=>ready?location.assign(cfg.koszyk):q('#demo').showModal();
q('#demo button').onclick=()=>q('#demo').close();
