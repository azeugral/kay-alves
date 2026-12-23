(()=>{
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('js');
/* a camera: cada foto sai por baixo da faixa e se revela */
{const fotos=$$('.foto'),hero=$('.hero'),pe=matchMedia('(orientation:portrait)'),E='cubic-bezier(.16,.84,.32,1)';
const H=n=>`img/hero/${n}.webp`,O=n=>`img/obras/${n}.webp`;
const rolo=[[[H('anjo1'),'Não escuta'],[H('anjo2'),'Não fala'],[H('anjo3'),'Não vê']],[[H('cor1'),'O olhar'],[H('cor2'),'O cigarro'],[H('cor3'),'A dança']],[[O('tigre'),'Tigre'],[O('aguia'),'Águia'],[O('leao'),'Leão']],[[O('cuphead'),'Cuphead'],[O('chicana'),'Chicana'],[O('lobo'),'Lobo']]];
let vez=0,visivel=true,ocupado=true;new IntersectionObserver(e=>{visivel=e[0].isIntersecting}).observe(hero);
const sai=(f,d)=>{const p=$('.papel',f),t=$('.tela i',f);
  p.animate([{transform:'translateY(-101%)'},{transform:'none'}],{duration:620,delay:d,easing:E,fill:'backwards'});
  return t.animate([{opacity:1},{opacity:1,offset:.25},{opacity:0}],{duration:1500,delay:d,easing:'ease-out',fill:'backwards'}).finished};
const lote=n=>pe.matches?[rolo.flat()[n%12]]:rolo[n%rolo.length];
const carrega=u=>{const i=new Image;i.src=u;return i.decode().then(()=>true,()=>false)};
const troca=async()=>{if(ocupado||!visivel||document.hidden)return;ocupado=true;const l=lote(vez+1);
  if((await Promise.all(l.map(x=>carrega(x[0])))).every(Boolean)){vez++;
    await Promise.all(l.map((_,i)=>$('.papel',fotos[i]).animate([{transform:'none',opacity:1},{transform:'translateY(9%)',opacity:0}],{duration:300,delay:i*70,easing:'ease-in',fill:'forwards'}).finished));
    await Promise.all(l.map(async([u,t],i)=>{const m=$('.tela img',fotos[i]);m.src=u;m.alt='Tatuagem: '+t;$('figcaption',fotos[i]).textContent=t;await m.decode().catch(()=>{});$('.papel',fotos[i]).getAnimations().forEach(a=>a.cancel());return sai(fotos[i],i*130)}))}
  ocupado=false};
if(!calmo){fotos.forEach((f,i)=>sai(f,120+i*150));setTimeout(()=>{ocupado=false},2000);let t=0;setInterval(()=>{if(++t%(pe.matches?3:5)===0)troca()},1100)}
pe.addEventListener('change',()=>{vez=0;rolo[0].forEach(([u,t],i)=>{$('.tela img',fotos[i]).src=u;$('figcaption',fotos[i]).textContent=t})});}
/* imagens abaixo da dobra entram logo depois da abertura */
const solta=()=>{$$('[data-src]').forEach(e=>{e.src=e.dataset.src;e.removeAttribute('data-src')})};
addEventListener('load',()=>setTimeout(solta,1500));['pointerdown','scroll','keydown'].forEach(e=>addEventListener(e,solta,{once:true,passive:true}));
const nav=$('.nav');addEventListener('scroll',()=>{nav.classList.toggle('desceu',scrollY>30);nav.classList.toggle('passou',scrollY>$('.camera').offsetHeight-70)},{passive:true});
const ob=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');ob.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});$$('.sobe').forEach(e=>ob.observe(e));
/* menu */
const menu=$('#menu'),abre=$('.abre');const fm=v=>{menu.hidden=!v;abre.setAttribute('aria-expanded',v);abre.textContent=v?'Fechar':'Menu';document.body.style.overflow=v?'hidden':''};
abre.onclick=()=>fm(menu.hidden);menu.onclick=e=>{if(e.target.closest('a'))fm(false)};
/* grade */
const grade=$('.grade'),obras=$$('.obra');let vis=obras;
const corta=()=>{vis.forEach((o,i)=>o.classList.toggle('resto',i>=12));$('#mais').parentElement.hidden=grade.classList.contains('tudo')||vis.length<=12};corta();
$('#mais').onclick=()=>{grade.classList.add('tudo');corta()};
$$('.filtros button').forEach(b=>b.onclick=()=>{$$('.filtros button').forEach(x=>x.setAttribute('aria-pressed',x===b));vis=obras.filter(o=>{const s=!b.dataset.f||o.dataset.e.split(' ').includes(b.dataset.f);o.hidden=!s;o.classList.remove('entra');return s});void grade.offsetWidth;vis.forEach(o=>o.classList.add('entra'));corta()});
/* ampliar */
const luz=$('#luz'),li=$('img',luz),lc=$('figcaption',luz);let at=0,volta;
const poe=i=>{at=(i+vis.length)%vis.length;const o=vis[at];li.src=o.dataset.g;li.alt=o.dataset.t;lc.textContent=o.dataset.t};
const fecha=()=>{luz.hidden=true;document.body.style.overflow='';volta&&volta.focus({preventScroll:true})};
obras.forEach(o=>o.onclick=()=>{volta=o;poe(vis.indexOf(o));luz.hidden=false;document.body.style.overflow='hidden';$('.fecha').focus()});
$('.fecha').onclick=fecha;$('.ant').onclick=()=>poe(at-1);$('.prox').onclick=()=>poe(at+1);luz.onclick=e=>{if(e.target===luz)fecha()};
addEventListener('keydown',e=>{if(luz.hidden){if(e.key==='Escape'&&!menu.hidden)fm(false);return}if(e.key==='Escape')fecha();if(e.key==='ArrowLeft')poe(at-1);if(e.key==='ArrowRight')poe(at+1);if(e.key==='Tab'){const f=$$('button',luz),i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
let tx;luz.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});luz.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)poe(at+(d<0?1:-1))});
/* pedido */
const form=$('#form'),ideia=$('#ideia');const vai=(t,est)=>{ideia.value=t;if(est){const r=$(`[name=tema][value="${est}"]`);if(r)r.checked=true}form.classList.add('vis');form.scrollIntoView({behavior:calmo?'auto':'smooth',block:'start'})};
$('#assim').onclick=()=>{const t=vis[at].dataset.t;fecha();vai(`Quero uma tattoo no estilo da peça "${t}".`)};

const nome=$('#nome'),erro=$('#erro');nome.oninput=()=>{erro.hidden=true;nome.removeAttribute('aria-invalid')};
form.onsubmit=e=>{e.preventDefault();const d=new FormData(form),v=k=>(d.get(k)||'').trim();if(!v('nome')){erro.hidden=false;nome.setAttribute('aria-invalid','true');nome.focus();return}
const m=[`Olá, Roney! Sou *${v('nome')}* e quero um orçamento.`,''];[['Estilo','tema'],['Cobertura','cob'],['Local','local'],['Tamanho','tam'],['Melhor dia','disp'],['Ideia','ideia']].forEach(([r,k])=>{if(v(k))m.push(`*${r}:* ${v(k)}`)});m.push('','(pedido enviado pelo site)');
window.open('https://wa.me/5511927335131?text='+encodeURIComponent(m.join('\n')),'_blank','noopener')};
$$('[data-quero]').forEach(b=>b.addEventListener('click',()=>{$('#ideia').value=`Quero uma tattoo no estilo da peça "${b.dataset.quero}".`;$('#form').scrollIntoView({behavior:calmo?'auto':'smooth'})}));
})();
