// Bütün deneylerin listesi. Yeni deney eklerken sadece buraya bir satır yaz.
const DENEY=[
['kara-delik','Kara deliğe düş','Işığın nasıl büküldüğünü gör'],
['kar-tanesi','Sonsuz kar tanesi','Kenarına yaklaş, bitmesin'],
['4-boyut','4 boyutlu küp','Odandan geçir, şekil değiştirsin'],
['3n1','3n + 1','Sayını 1’e düşür'],
['','6174','Kaçamadığın sayı'],
['riemann','Riemann’ın sıfırları','Eğriyi merkeze düşür'],
['0999','0,999… = 1 mi?','Araya bir sayı sokabilir misin?'],
['gezegen','Gizli gezegeni bul','Teleskop yok, sadece hesap'],
['dogum-gunu','Doğum günü paradoksu','23 kişilik oda kur'],
['galois','Galois’nın kökleri','Bir tur at, kökler yer değiştirsin'],
['june-huh','Harita boyama','June Huh’un kuralını sına'],
['pi','Pi’yi kanunla değiştir','3,2 yap, tekerlek bozulsun'],
['fermat','Fermat’nın ıskaları','Tam sayı çıkarmayı dene'],
['de-moivre','De Moivre’ın çanı','Bilyeleri bırak'],
['gauss','Gauss’un hilesi','1’den istediğin sayıya topla'],
['dantzig','Dantzig’in köşeleri','En çok kârı bul']];
(()=>{const here=location.pathname.replace(/index\.html$/,'').replace(/^\/|\/$/g,''),h=document.querySelector('header'),s=document.getElementById('snd');
const c=document.createElement('style');c.textContent=`.hr{display:flex;align-items:center;gap:6px}#mb{width:44px;height:44px;margin-right:-10px;border:0;background:none;display:grid;place-items:center}#mb svg{width:24px;height:24px;stroke:var(--w);stroke-width:1.8;stroke-linecap:round;fill:none}
#menu{position:fixed;inset:0;z-index:9;width:100%;height:100%;max-width:none;max-height:none;border:0;margin:0;padding:0;background:#05080D;color:var(--w);overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}#menu::backdrop{background:none}
#menu .w{max-width:560px;margin:0 auto;padding:calc(14px + env(safe-area-inset-top)) 18px calc(28px + env(safe-area-inset-bottom))}#menu .t{display:flex;justify-content:space-between;align-items:center;min-height:44px;position:sticky;top:0;background:linear-gradient(#05080d 70%,transparent)}
#menu h2{font-weight:300;font-size:26px;letter-spacing:-.01em}#menu button{width:44px;height:44px;margin-right:-10px;border:0;background:none;display:grid;place-items:center}#menu button svg{width:22px;height:22px;stroke:var(--w);stroke-width:1.8;stroke-linecap:round}
#menu nav{margin-top:6px}#menu nav a{display:block;padding:13px 0;border-bottom:1px solid rgba(159,220,255,.14);text-decoration:none;font-size:18px;line-height:1.3}#menu nav a span{display:block;font-size:14px;color:var(--st);margin-top:2px}#menu nav a[aria-current]{color:var(--gold)}#menu nav a:active{color:var(--gold)}@media(hover:hover){#menu nav a:hover{color:var(--gold)}}`;document.head.append(c);
const r=document.createElement('div');r.className='hr';s.replaceWith(r);r.append(s);r.insertAdjacentHTML('beforeend','<button id="mb" aria-label="Deneyler listesi"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg></button>');
const d=document.createElement('dialog');d.id='menu';d.setAttribute('aria-label','Deneyler');d.innerHTML='<div class="w"><div class="t"><h2>Deneyler</h2><button aria-label="Kapat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div><nav>'+DENEY.map(([u,a,b])=>`<a href="/${u?u+'/':''}"${u==here?' aria-current="page"':''}>${a}<span>${b}</span></a>`).join('')+'</nav></div>';document.body.append(d);
document.getElementById('mb').onclick=()=>d.showModal();d.querySelector('button').onclick=()=>d.close();d.querySelector('[aria-current]')?.addEventListener('click',e=>{e.preventDefault();d.close()})})();
