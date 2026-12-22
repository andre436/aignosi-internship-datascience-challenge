(()=>{
const dlg=document.createElement('dialog')
dlg.id='slidesView'
dlg.setAttribute('aria-label','Apresentação sobre sílica')
dlg.innerHTML='<div class="topBar"><b>Flotação &nbsp; / &nbsp; Apresentação</b><a download href="Flotacao-Aignosi.pptx">↓ Baixar PPTX</a><button aria-label="Fechar apresentação">×</button></div><div id="screen"><img alt="Carregando apresentação"></div><div class="bottomBar"><button aria-label="Slide anterior">←</button><output aria-live="polite"></output><button aria-label="Próximo slide">→</button><input type="range" min="1" max="24" aria-label="Escolher slide"><button id="expand" aria-label="Tela cheia" title="Tela cheia">⛶</button></div>'
document.body.append(dlg)
const find=s=>dlg.querySelector(s),pic=find('img'),range=find('input'),[close,prev,next,full]=dlg.querySelectorAll('button')
let i=0,x=0
function show(n){
 const slides=window.slidesAignosi
 if(!slides)return
 i=Math.min(slides.length-1,Math.max(n,0));range.value=i+1;range.max=slides.length
 pic.alt=slides[i][0];pic.src=slides[i][1];prev.disabled=i===0;next.disabled=i===slides.length-1
 find('output').textContent=(i+1)+' / '+slides.length
}
function openSlides(){
 dlg.showModal()
 if(window.slidesAignosi)return show(i)
 const s=document.createElement('script');s.src='slides.js';s.onload=()=>show(0);s.onerror=()=>{pic.alt='Não foi possível carregar os slides. Baixe o PPTX ou tente novamente.'};document.body.append(s)
}
document.querySelector('#openSlides').onclick=openSlides
close.onclick=()=>dlg.close()
dlg.onclose=()=>{if(location.hash==='#slides')history.replaceState(null,'',location.pathname+location.search)}
prev.onclick=()=>show(i-1);next.onclick=()=>show(i+1);range.oninput=()=>show(+range.value-1)
dlg.onkeydown=e=>{if(e.target===range)return;let n={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:23}[e.key];if(n!==undefined){e.preventDefault();show(n)}}
pic.ontouchstart=e=>x=e.touches[0].clientX
pic.ontouchend=e=>{const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>45)show(i-Math.sign(dx))}
full.onclick=()=>dlg.classList.toggle('expanded')
window.addEventListener('hashchange',()=>{if(location.hash==='#slides'&&!dlg.open)openSlides()})
if(location.hash==='#slides')openSlides()
})()
