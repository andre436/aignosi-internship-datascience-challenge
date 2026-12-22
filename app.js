const $=s=>document.querySelector(s),fmt=(x,n=3)=>x.toFixed(n).replace('.',','),app=$('#app'),green='#007a70',coral='#c35e32'
const hero=(title,desc)=>'<div class="row"><div><div class="eyebrow">Mineração &nbsp; / &nbsp; Análise de processo</div><h1>'+title+'</h1><p>'+desc+'</p></div><span class="tag">10 mar — 09 set 2017</span></div>'
const bar=(name,v,max,color,txt)=>'<div><div class="row"><span>'+name+'</span><strong>'+(txt??fmt(v))+'</strong></div><div class="track"><i style="width:'+100*v/max+'%;background:'+color+'"></i></div></div>'
const block=(t,p)=>'<article><h2>'+t+'</h2>'+p+'</article>'
const formula=(t,f,p)=>block(t,'<div class="formula">'+f+'</div><p>'+p+'</p>')
const list=(names,vals,max,n=3)=>'<div class="bars">'+names.map((s,i)=>bar(s,vals[i],max,green,fmt(vals[i],n))).join('')+'</div>'
const date=i=>new Date(Date.UTC(2017,2,10+i)).toLocaleDateString('pt-BR',{day:'2-digit',month:'short',timeZone:'UTC'}).replace(' de ',' ')
let start=0,end=D.days.length-1,cursor=0
function draw(){
 const c=$('canvas');if(!c)return
 const w=c.clientWidth,h=c.clientHeight,r=window.devicePixelRatio||1;c.width=w*r;c.height=h*r
 const g=c.getContext('2d');g.scale(r,r);const X=i=>36+(w-51)*(i-start)/(end-start),Y=v=>h-34-v*(h-51)/7
 g.font='12px Segoe UI, Arial';g.fillStyle='#59706f';g.textAlign='right'
 for(let a=0;a<=7;a++){g.fillText(a+'%',28,Y(a)+4);g.strokeStyle='#e5ebe8';g.beginPath();g.moveTo(36,Y(a));g.lineTo(w-15,Y(a));g.stroke()}
 let ticks=w<490?3:5;for(let j=0;j<=ticks;j++){let i=Math.round(start+(end-start)*j/ticks);g.textAlign=j===ticks?'right':j?'center':'left';g.fillText(date(i),X(i),h-8)}
 let a=start;while(a<=end){if(D.days[a][1]==null){a++;continue}let b=a;while(b<end&&D.days[b+1][1]!=null)b++
 g.beginPath();for(let i=a;i<=b;i++)g.lineTo(X(i),Y(D.days[i][2]));for(let i=b;i>=a;i--)g.lineTo(X(i),Y(D.days[i][0]));g.closePath();g.fillStyle='#c1eadf';g.fill()
 g.beginPath();for(let i=a;i<=b;i++)g.lineTo(X(i),Y(D.days[i][1]));g.strokeStyle=green;g.lineWidth=2.2;g.stroke();a=b+1}
 function line(i,col){g.beginPath();g.strokeStyle=col;g.lineWidth=1.4;g.setLineDash([4,4]);g.moveTo(X(i),Y(7));g.lineTo(X(i),Y(0));g.stroke();g.setLineDash([])}
 if(start<=149&&end>=149)line(149,coral)
 line(cursor,'#718f8c');let [lo,m,hi]=D.days[cursor]
 if(m!=null){g.beginPath();g.arc(X(cursor),Y(m),5,0,7);g.fillStyle=green;g.fill();g.lineWidth=2;g.strokeStyle='white';g.stroke()}
 $('#readout').textContent=date(cursor)+'  ·  '+(m==null?'Sem observações': 'Mediana '+fmt(m,2)+'%   ·   Faixa central '+fmt(lo,2)+'% a '+fmt(hi,2)+'%')
}
function sim(i){
 let v=[.443,.575,.773,.964,1.076][i]
 document.querySelectorAll('.controls button').forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-pressed',i===j)})
 $('#comparison').innerHTML=bar('Último laudo',v,1.1,'#8de6ca')+bar('Mediana fixa',.897,1.1,'#afc4d1')+bar('Modelo com sensores',.908,1.1,'#ffc18f')
 $('#insight').textContent=(v<.897?'O último laudo':'A mediana fixa')+' teve o menor erro, com vantagem de '+fmt(Math.abs(.897-v))+' p.p. sobre '+(v<.897?'a mediana fixa.':'o último laudo.')
}
function panel(){
 app.innerHTML=hero('Sílica no concentrado','Os sensores conseguem estimar a qualidade do minério antes da chegada do laudo?')+
"<section class=\"intro\"><div><h2>O que é sílica?</h2><p>A sílica é o dióxido de silício (SiO₂), presente em minerais como o quartzo. Na concentração do minério de ferro, a flotação ajuda a separar o quartzo dos minerais de ferro. O teor de sílica indica quanto desse composto permanece no concentrado.</p><a href=\"https://www.jstage.jst.go.jp/article/ijsmer/25/1/25_122/_article\">Estudo sobre a remoção de sílica por flotação ↗</a></div><div><h2>Qual é o objetivo?</h2><p>Estimar o teor de sílica ao fim de cada hora, antes de receber o laudo. Para saber se os sensores ajudam, comparamos o erro do modelo com duas alternativas simples, a mediana do treino e o último laudo disponível.</p><p><b>Exemplo</b> &nbsp; Um teor de 2% equivale a 20 kg de sílica em uma tonelada de concentrado, em base mássica.</p></div></section>"+
 '<div class="metrics">'+[['Leituras da planta','737.453'],['Horas observadas','4.097'],['Sílica mediana','2,00%'],['Horas de teste','820']].map(x=>'<div><span>'+x[0]+'</span><b>'+x[1]+'</b></div>').join('')+'</div>'+
 '<div class="grid"><div class="card"><div class="row"><h2>Teor de sílica por dia</h2><select aria-label="Período do gráfico"><option>Todo o período</option><option>Últimos 90 dias</option><option>Últimos 30 dias</option></select></div><div class="legend"><span style="--ink:#007a70">Mediana</span><span style="--ink:#b8e7db">50% centrais</span><span style="--ink:#c35e32">Início do teste</span></div><canvas tabindex="0" aria-label="Sílica diária em porcentagem. Use as setas para consultar cada dia."></canvas><div id="readout" aria-live="polite"></div></div>'+
 '<div class="card dark"><small>Simulador de atraso</small><h2>Quando chega o laudo?</h2><p>Escolha um atraso hipotético e compare o erro médio absoluto em pontos percentuais.</p><div class="controls">'+[1,2,4,8,24].map(h=>'<button>'+h+' h</button>').join('')+'</div><div class="bars" id="comparison"></div><p id="insight" aria-live="polite"></p></div></div>'+
 '<article class="flow"><div class="eyebrow">Recomendação para a operação</div><h2>Registrar a hora de liberação dos laudos</h2><p>O modelo com sensores teve erro 1,2% maior que a mediana fixa. Repetir o laudo anterior funcionou melhor com atrasos simulados de até quatro horas. O prazo real é desconhecido. A próxima etapa é validar os métodos em novas semanas, mantendo o controle laboratorial.</p><p><a href="#dados">Comparar os resultados por semana →</a></p></article>'
 start=0;cursor=end;sim(0);draw()
 document.querySelectorAll('.controls button').forEach((b,i)=>b.onclick=()=>sim(i))
 $('select').onchange=e=>{start=[0,end-89,end-29][e.target.selectedIndex];cursor=end;draw()}
 const c=$('canvas');c.onpointermove=c.onpointerdown=e=>{cursor=Math.min(end,Math.max(start,Math.round(start+(end-start)*(e.offsetX-36)/(c.clientWidth-51))));draw()}
 c.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();cursor=Math.min(end,Math.max(start,cursor+(e.key==='ArrowLeft'?-1:1)));draw()}}
}
function explore(){
 app.innerHTML=hero('Explorar os dados','Cada hora tem o mesmo peso. As lacunas permanecem sem preenchimento.')+'<section class="duo">'+
 block('Mediana mensal de sílica (%)',list(['Março','Abril','Maio','Junho','Julho','Agosto','Setembro'],[2.24,2.465,2.09,1.82,1.66,2.04,2.455],2.6)+'<p>Março e setembro são parciais. A mediana caiu de abril a julho e voltou a subir em agosto.</p>')+
 block('Horas por faixa de sílica',list(['Até 1%','Acima de 1% até 2%','Acima de 2% até 3%','Acima de 3% até 4%','Acima de 4% até 5%','Acima de 5%'],D.bins,2000,0)+'<p>Em 106 horas, a sílica passou de 5%. A regra estatística de Tukey sinalizou 25 horas acima de 5,365%.</p>')+
 block('Semanas completas de teste','<p>Erro absoluto médio em p.p. Quanto menor, melhor.</p><div class="bars">'+['7 a 13 ago','14 a 20 ago','21 a 27 ago','28 ago a 3 set'].map((d,i)=>'<b>'+d+'</b>'+bar('Mediana',D.weekly.mediana[i],1.4,'#8297a6')+bar('Sensores',D.weekly.sensores[i],1.4,green)).join('')+'</div><p>Os sensores venceram em duas semanas. A avaliação global também inclui as duas semanas parciais.</p>')+
 block('Autocorrelação da sílica',list(['1 hora','2 horas','4 horas','8 horas','24 horas','7 dias'],D.acf,1)+'<p>Horas próximas tendem a ter teores semelhantes. A correlação de 0,033 após uma semana oferece pouca evidência de repetição semanal.</p>')+
 block('Associações no treino','<p>Magnitude de Spearman entre cada entrada e a sílica. As quatro relações mais fortes foram negativas.</p>'+list(['Vazão de ar 01','Nível 05','Nível 04','Vazão de ar 03'],D.rho,1)+'<p>As associações são fracas e não justificam alterar a vazão da planta.</p>')+
 block('Auditoria das leituras','<p>O CSV tem 24 colunas e nenhuma célula vazia, mas faltam 318 horas na grade do período.</p><p>Mantivemos 1.171 repetições integrais porque podem refletir estabilidade. Em 310 horas, registramos mais de um valor de sílica. A mediana pode ocultar picos breves.</p><p><a href="#metodo">Entender os cálculos →</a></p>')+'</section>'
}
function math(){
app.innerHTML=hero('Base matemática','Do agrupamento das leituras à comparação de estimativas nas mesmas 820 horas.')+'<section class="duo">'+
formula('Mediana por hora','yₜ = mediana(sₜ₁, …, sₜₙ)','Ordenamos as leituras da hora e usamos o valor central ou a média dos dois centrais. A mediana reduz o peso de picos isolados. A mediana do treino foi 2,01% e a da série completa, 2,00%.')+
formula('Quartis e regra de Tukey','AIQ = 3,01 − 1,44 = 1,57 p.p.<br>Limite superior = 3,01 + 1,5 × 1,57 = 5,365%','Os quartis delimitam a metade central da série. O limite inferior foi −0,915%. Mantivemos as 25 horas atípicas para investigação. Esses limites não definem a especificação da planta.')+
formula('Correlação de Spearman','ρ = corr(postos de X, postos de Y)','Calculamos a correlação de Pearson sobre as posições ordenadas no treino, usando posições médias nos empates. Uma associação negativa indica tendência a variar em direções opostas.')+
formula('Histórico disponível','rₖ = corr(yₜ, yₜ₋ₖ) &nbsp; · &nbsp; ŷₜ = yₜ₋ₖ','Comparamos pares válidos separados por k horas de relógio. No simulador, repetimos o valor anterior em cinco cenários. Não há horário de liberação registrado.')+
formula('Floresta aleatória','ŷ = (T₁(x) + … + T₁₂₀(x)) ÷ 120','Cada árvore divide amostras para reduzir o erro quadrático e estima a média de uma folha com pelo menos dez amostras. As 21 entradas excluem o ferro do concentrado porque pode depender do mesmo laudo.')+
formula('Erro absoluto médio','MAE = Σ |yₜ − ŷₜ| ÷ n','Às 20h de 6 de agosto, a planta registrou 2,240% e o modelo estimou 2,475%. A diferença absoluta foi 0,235 ponto percentual. A média desses erros no teste foi 0,908 p.p.')+
formula('Validação temporal','4.097 = 3.277 de treino + 820 de teste','O teste começou em 06/08/2017 às 20h. A previsão usa as entradas da hora encerrada, supondo que já estejam disponíveis. Um único corte temporal limita a generalização.')+
formula('Ganho relativo','100 × (1 − MAE do modelo ÷ MAE da mediana)','O ganho foi −1,2%. O modelo errou cerca de 0,011 p.p. a mais que a referência. A mediana minimiza a soma dos desvios absolutos entre previsões constantes no treino.')+'</section>'}
function code(){
const lines=D.src.split('\n'),escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
app.innerHTML=hero('Código Python','Explore o programa original por etapa ou baixe o arquivo completo para o VS Code.')+'<section class="duo">'+block('Preparação dos dados','<p><b>pathlib</b> localiza os arquivos a partir da pasta do programa. <b>pandas</b> lê a vírgula decimal, agrupa por hora e calcula as estatísticas.</p>')+block('Modelo e visualização','<p><b>scikit-learn</b> treina a floresta e verifica o erro. <b>Matplotlib</b> exporta os gráficos sem exigir uma janela gráfica.</p>')+'</section><article><div class="row"><h2>analise.py</h2><a download class="download" href="analise.py">↓ Baixar Python</a></div><p>Use o CSV original do Kaggle na pasta dados e instale as dependências de <a href="requirements.txt" download>requirements.txt</a>. Execute python analise.py com Python 3.14.</p><br>'+
[[1,16,'Bibliotecas e caminhos'],[17,29,'Leitura e auditoria'],[30,40,'Treino e previsão'],[41,55,'Atrasos, erros e correlações'],[56,78,'Gráficos'],[79,95,'Quartis e resultados'],[96,lines.length,'Relatório e execução']].map(([a,b,label])=>'<details '+(a===30?'open':'')+'><summary>'+label+' · '+a+'–'+b+'</summary><pre>'+lines.slice(a-1,b).map((s,i)=>'<em>'+String(i+a).padStart(3)+'  </em>'+escape(s)).join('\n')+'</pre></details>').join('')+'</article>'}
function downloads(){app.innerHTML=hero("Downloads","Escolha como quer executar ou estudar o projeto.")+'<article class="flow"><h2>Apresentação do estudo</h2><a class="download" href="#slides">Ver os 18 slides</a> <a class="download" download href="Flotacao-Aignosi.pptx">Baixar PowerPoint</a></article><section class="duo">'+block("Rodar com Docker",'<p>Inclui o site, a função do chat, o PowerPoint e um serviço opcional para executar a análise em Python.</p><div class="formula">docker compose up --build</div><p>Extraia o ZIP e rode o comando na pasta do arquivo compose.yaml. Abra http://localhost:8080 no navegador.</p><br><a class="download" href="https://aignosi-flotacao-436.vercel.app/Flotacao-Docker.zip" download>↓ Baixar Docker (.zip)</a>')+block("Projeto completo",'<p>Inclui o código Python, as dependências, os arquivos do site, os resultados em CSV, os gráficos, o PowerPoint e as instruções de execução.</p><p>Para abrir o painel sem Docker, extraia o ZIP e abra index.html. Para usar a Groq, execute o servidor com Node.js e configure sua própria chave.</p><br><a class="download" href="https://aignosi-flotacao-436.vercel.app/Flotacao-Projeto.zip" download>↓ Baixar projeto (.zip)</a>')+'</section>'+block("Dados e credenciais",'<p>Os pacotes já mostram os resultados calculados. Para repetir a análise, baixe a <a href="https://www.kaggle.com/datasets/edumagalhaes/quality-prediction-in-a-mining-process">base original no Kaggle</a> e extraia o CSV em dados/. A chave da Groq não está nos arquivos. Sem ela, o chat usa uma busca local.</p>')}
function route(){let k=location.hash.slice(1);if(!['dados','metodo','codigo','downloads'].includes(k)) k='painel';document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+k));({painel:panel,dados:explore,metodo:math,codigo:code,downloads})[k]();window.scrollTo(0,0)}
window.onhashchange=route;window.onresize=draw;route()
