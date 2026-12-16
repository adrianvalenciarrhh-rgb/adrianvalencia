/* t594 — Gabinete: visor de fotos y entrada escalonada de la biblioteca de roles. */
(()=>{const imgs=[...document.querySelectorAll('[data-z] img')];if(!imgs.length||!window.HTMLDialogElement)return;
const d=document.createElement('dialog');d.className='t594-lb';d.setAttribute('aria-label','Imagen ampliada');
d.innerHTML='<img alt=""><button type="button" class="x">Cerrar</button><button type="button" class="p" aria-label="Imagen anterior">← Anterior</button><button type="button" class="n" aria-label="Imagen siguiente">Siguiente →</button>';
document.body.appendChild(d);const im=d.querySelector('img');let i=0,op=null,x0=null;
const best=el=>{const s=el.getAttribute('srcset');if(!s)return el.currentSrc||el.src;const c=s.split(',').map(v=>v.trim().split(/\s+/)).sort((a,b)=>parseInt(b[1])-parseInt(a[1]));return new URL(c[0][0],location.href).href};
const show=k=>{i=(k+imgs.length)%imgs.length;const el=imgs[i];im.src=best(el);im.alt=el.alt};
imgs.forEach((el,k)=>{el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label','Ampliar imagen: '+el.alt);
 el.addEventListener('click',()=>{op=el;show(k);d.showModal()});
 el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}})});
d.querySelector('.x').addEventListener('click',()=>d.close());
d.querySelector('.p').addEventListener('click',()=>show(i-1));
d.querySelector('.n').addEventListener('click',()=>show(i+1));
d.addEventListener('click',e=>{if(e.target===d||e.target===im)d.close()});
d.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(i+1);else if(e.key==='ArrowLeft')show(i-1)});
d.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
d.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50)show(dx<0?i+1:i-1)},{passive:true});
d.addEventListener('close',()=>{im.removeAttribute('src');if(op)op.focus({preventScroll:true})});
})();
(()=>{const c=document.querySelector('.t594-cloud');if(!c||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
[...c.children].forEach((li,i)=>li.style.setProperty('--i',i));c.classList.add('cv');
const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){c.classList.add('on');o.disconnect()}},{threshold:.25});o.observe(c)})();

/* t602 — Gabinete en móvil: los siete campos sin puntos (≤820) y contador en el visor. */
(()=>{const q=matchMedia("(max-width:1100px)");const f=m=>{document.querySelectorAll(".t594-lex .nw").forEach(e=>{const t=e.firstChild;if(!t||t.nodeType!==3)return;if(m){if(/ ·$/.test(t.nodeValue)){t.nodeValue=t.nodeValue.slice(0,-2);e.setAttribute("data-d","")}}else if(e.hasAttribute("data-d")){t.nodeValue+=" ·";e.removeAttribute("data-d")}})};f(q.matches);q.addEventListener?q.addEventListener("change",e=>f(e.matches)):q.addListener(e=>f(e.matches))})();
(()=>{const d=document.querySelector(".t594-lb");if(!d)return;const imgs=[...document.querySelectorAll("[data-z] img")];const im=d.querySelector("img");const c=document.createElement("span");c.className="c";c.setAttribute("aria-live","polite");d.appendChild(c);
const p=n=>String(n).padStart(2,"0");const u=()=>{const k=imgs.findIndex(e=>e.alt===im.alt);if(k>-1)c.textContent=p(k+1)+" / "+p(imgs.length)};new MutationObserver(u).observe(im,{attributes:true,attributeFilter:["src"]})})();
/* t604 — en móvil, solo «soy yo.» va en cursiva dentro de «El experto humano: soy yo.»; en escritorio y tableta el texto queda sin envolver. */
(()=>{const k=document.querySelector(".t594-k");if(!k)return;const q=matchMedia("(max-width:1100px)");const f=m=>{const w=k.querySelector(".t604-sy");if(m&&!w){const t=k.firstChild;if(!t||t.nodeType!==3)return;const i=t.nodeValue.lastIndexOf("soy yo.");if(i<0)return;const s=document.createElement("span");s.className="t604-sy";s.textContent=t.nodeValue.slice(i);t.nodeValue=t.nodeValue.slice(0,i);k.appendChild(s)}else if(!m&&w){k.replaceChild(document.createTextNode(w.textContent),w);k.normalize()}};f(q.matches);q.addEventListener?q.addEventListener("change",e=>f(e.matches)):q.addListener(e=>f(e.matches))})();
/* t607 — en móvil, la frase de portada pasa a redonda (clase en el párrafo); en escritorio y tableta no se toca. */
(()=>{const d=document.querySelector(".t594-dek");if(!d)return;const q=matchMedia("(max-width:1100px)");const f=m=>d.classList.toggle("t607-r",m);f(q.matches);q.addEventListener?q.addEventListener("change",e=>f(e.matches)):q.addListener(e=>f(e.matches))})();
/* t611 — las tres conversiones de texto del móvil (siete campos sin puntos, «soy yo.» en cursiva, frase de portada en redonda) se aplican también en tableta: consulta ≤1100 px. */
