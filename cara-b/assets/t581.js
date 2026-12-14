/* t581 — visor de fotos para «Marca, personal» (vista previa). Toca o haz clic en una foto del relato: se abre a pantalla completa; Esc, clic o «Cerrar» la cierra; flechas o deslizar para pasar. */
(()=>{const imgs=[...document.querySelectorAll('[data-z] img')];if(!imgs.length||!window.HTMLDialogElement)return;
const d=document.createElement('dialog');d.className='t581-lb';d.setAttribute('aria-label','Fotografía ampliada');
d.innerHTML='<img alt=""><button type="button" class="t581-lb-x">Cerrar</button><button type="button" class="t581-lb-p" aria-label="Foto anterior">← Anterior</button><button type="button" class="t581-lb-n" aria-label="Foto siguiente">Siguiente →</button>';
document.body.appendChild(d);const im=d.querySelector('img');let i=0,op=null,x0=null;
const best=el=>{const s=el.getAttribute('srcset');if(!s)return el.currentSrc||el.src;const c=s.split(',').map(v=>v.trim().split(/\s+/)).sort((a,b)=>parseInt(b[1])-parseInt(a[1]));return new URL(c[0][0],location.href).href};
const show=k=>{i=(k+imgs.length)%imgs.length;const el=imgs[i];im.src=best(el);im.alt=el.alt};
imgs.forEach((el,k)=>{el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label','Ampliar foto: '+el.alt);
 el.addEventListener('click',()=>{op=el;show(k);d.showModal()});
 el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}})});
d.querySelector('.t581-lb-x').addEventListener('click',()=>d.close());
d.querySelector('.t581-lb-p').addEventListener('click',()=>show(i-1));
d.querySelector('.t581-lb-n').addEventListener('click',()=>show(i+1));
d.addEventListener('click',e=>{if(e.target===d||e.target===im)d.close()});
d.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(i+1);else if(e.key==='ArrowLeft')show(i-1)});
d.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
d.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50){show(dx<0?i+1:i-1)}},{passive:true});
d.addEventListener('close',()=>{im.removeAttribute('src');if(op)op.focus({preventScroll:true})});
})();
