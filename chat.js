(()=>{
const facts=[["resultado conclusao melhor venceu compara desempenho erro modelo sensores previsao referencia mae","O modelo com sensores errou 0,908 ponto percentual em média, contra 0,897 da mediana fixa. O erro ficou 1,2% maior. Repetir o teor de uma hora antes teve o menor erro (0,443 p.p.), se o laudo já estivesse disponível.","painel","Teste de 820 horas"],["atraso atrasos demora tempo laboratorio laudo horas simulador espera","Simulamos a repetição do último laudo disponível. O erro médio absoluto foi 0,443 p.p. com 1 h, 0,575 com 2 h, 0,773 com 4 h, 0,964 com 8 h e 1,076 com 24 h. Até 4 h, nos cenários testados, repetir o laudo superou a mediana fixa (0,897 p.p.). O atraso real é desconhecido.","painel","Simulador de atraso"],["objetivo problema negocio projeto pesquisa estudo resumo mineracao flotacao aignosi silica concentrado","A pesquisa avalia se 21 medidas da alimentação e da flotação permitem estimar a sílica no concentrado ao fim da hora, antes de o laboratório liberar o laudo. Não é uma previsão da próxima hora.","painel","Pergunta do estudo"],["dados base dataset kaggle tamanho registros leituras colunas linhas periodo quantidade horas variaveis origem","A base de Eduardo Magalhães no Kaggle tem 737.453 linhas e 24 colunas, de 10 de março a 9 de setembro de 2017. As medianas por horário geraram 4.097 horas distintas.","dados","Auditoria das leituras"],["ausentes faltantes nulos lacunas duplicadas duplicados repetidas limpeza tratamento qualidade inconsistencias","Não há células vazias no CSV, mas faltam 318 horas na grade. Preservamos as lacunas e as 1.171 linhas repetidas, que podem refletir estabilidade. Em 310 horas há mais de um valor de sílica.","dados","Auditoria das leituras"],["mediana baseline constante fixa agregacao agrupar agrupamento media picos","A mediana por hora reduz a influência de picos, mas pode ocultar desvios breves. A mediana do treino (2,01%) minimiza o erro absoluto entre previsões constantes nesse conjunto. A série inteira tem mediana de 2,00%.","metodo","Mediana por hora"],["outliers extremos atipicos tukey quartil quartis aiq limites estatistica amplitude","Os quartis foram 1,44% e 3,01%. A amplitude interquartil foi 1,57 p.p. A regra de Tukey dá limite superior de 3,01 + 1,5 × 1,57 = 5,365%. Mantivemos as 25 horas acima dele para investigar. Esse limite não é uma especificação industrial.","metodo","Quartis e Tukey"],["spearman correlacao associacoes forte sensor vazao ar nivel relacao importancia","No treino, a vazão de ar da coluna 1 teve a maior correlação de Spearman em magnitude com a sílica (−0,241), seguida pelos níveis das colunas 5 (−0,230) e 4 (−0,216). São associações fracas, sem evidência de causa e efeito.","dados","Associações no treino"],["autocorrelacao historico ciclo sazonalidade persistencia anterior defasagem","A autocorrelação de Pearson foi 0,775 após 1 h, 0,505 após 4 h, 0,200 após 24 h e 0,033 após uma semana. Há persistência de curto prazo e pouca evidência de um ciclo semanal. Usamos apenas pares com horas válidas.","dados","Autocorrelação"],["treino teste corte divisao separacao temporal validacao vazamento leakage tempo treinamento","O treino reuniu as primeiras 3.277 horas. As 820 seguintes formaram o teste, a partir de 06/08/2017 às 20h. Tratamos a mesma hora como uma unidade e excluímos o ferro do concentrado, que pode depender do próprio laudo.","metodo","Validação temporal"],["floresta random forest randomforestregressor arvores parametros machine learning algoritmo modelo regressao semente folhas","A floresta aleatória combina as estimativas de 120 árvores para captar interações entre sensores. Cada folha tem pelo menos 10 amostras. A semente 42 permite repetir o ajuste. O scikit-learn usa duas tarefas em paralelo.","codigo","analise.py · linhas 34–40"],["mae absoluto formula matematica calcular calculo exemplo metricas erro percentual pontos","MAE é a soma dos erros absolutos dividida pelo número de horas. Em 06/08 às 20h, o valor observado foi 2,240% e a estimativa foi 2,475%. O erro foi |2,475 − 2,240| = 0,235 ponto percentual. No teste completo, o MAE do modelo foi 0,908 p.p.","metodo","Erro absoluto médio"],["mensal meses mes marco abril maio junho julho agosto setembro tendencia evolucao subiu caiu","As medianas mensais de sílica foram 2,240% em março, 2,465% em abril, 2,090% em maio, 1,820% em junho, 1,660% em julho, 2,040% em agosto e 2,455% em setembro. Março e setembro são parciais.","dados","Medianas mensais"],["semanas semanal estabilidade ganhou perdeu","Os sensores superaram a mediana em duas das quatro semanas completas, de 14 a 20 de agosto e de 28 de agosto a 3 de setembro. A comparação geral também considera as duas semanas parciais.","dados","Erros semanais"],["bibliotecas linguagem python pandas scikit sklearn pathlib matplotlib codigo programacao ferramentas pacotes","Usamos pathlib para localizar arquivos, pandas para ler o CSV e calcular as medianas, Matplotlib para gerar gráficos e scikit-learn para treinar a floresta e conferir o erro absoluto médio.","codigo","analise.py · linhas 1–16"],["executar rodar instalar reproducao reproduzir baixar arquivo vscode requisitos","Baixe analise.py e requirements.txt na página de código. Com Python 3.14, instale as bibliotecas com python -m pip install -r requirements.txt. Extraia o CSV original do Kaggle na subpasta dados e execute python analise.py.","codigo","Reprodução da análise"],["proximos passos limitacoes recomendacao implantar producao piloto decisao melhorar melhorias operacao futuro","Recomendamos manter o controle laboratorial e registrar horários de coleta e liberação. Em novas semanas, compare o modelo com o último laudo realmente disponível e a mediana fixa. Combine com a operação um limite crítico e avalie também os picos perdidos.","painel","Recomendação"],["entradas features variaveis ferro atributos sinais preditores exclusao","As 21 entradas incluem ferro e sílica na alimentação, duas vazões de reagentes, três medidas da polpa, sete vazões de ar e sete níveis. O ferro do concentrado saiu por possível dependência do laudo. Também excluímos o alvo e as contagens de auditoria.","codigo","analise.py · linhas 30–33"],["distribuicao faixa acima porcentagem frequencia","Em 2.061 das 4.097 horas, o teor foi de até 2%. Em 106 horas passou de 5%. O limite de qualidade que exige intervenção precisa ser definido pela operação.","dados","Horas por faixa"],["silica conceito dioxido silicio quartzo flotacao","A sílica é o dióxido de silício (SiO₂), presente em minerais como o quartzo. Na concentração do minério de ferro, a flotação ajuda a separar o quartzo dos minerais de ferro. O teor de sílica indica quanto desse composto permanece no concentrado.","painel","O que é sílica?"]]
const el=id=>document.getElementById(id),dlg=el('dialog'),box=el('messages'),form=el('chatForm'),input=form.querySelector('textarea'),send=form.querySelector('button')
let previous=null,turn=0
const scroll=()=>box.scrollTop=box.scrollHeight
function msg(s,css=''){const t=document.createElement('div');t.className=css;t.textContent=s;box.append(t);scroll();return t}
function start(){
 turn++;previous=null;box.replaceChildren();send.disabled=false;input.value=''
 msg('Olá! Sou o assistente de IA do painel de flotação. Posso explicar os dados da Aignosi, ajudar com Python e matemática ou conversar sobre outros assuntos. O que você gostaria de saber?')
 for(const q of ['Qual método teve o menor erro?','E se o laudo levar 8 horas?','Como foi calculado o MAE?','O que você pode fazer?']){
 const b=document.createElement('button');b.type='button';b.textContent=q;b.onclick=()=>{if(!send.disabled){input.value=q;form.requestSubmit()}};box.append(b)}
}
start()
el('ask').onclick=()=>{dlg.showModal();input.focus();scroll()}
el('clear').onclick=()=>{start();input.focus()}
el('closechat').onclick=()=>dlg.close()
dlg.onclick=e=>{if(e.target===dlg&&e.clientX<dlg.getBoundingClientRect().left)dlg.close()}
function local(q){
 const s=q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 if(/\b(1|2|4|8|24)\s*(h|hora|horas)\b|atraso|laudo/.test(s))return [1]
 if(/o que (e|significa) (a )?silica|quartzo|dioxido/.test(s))return [19]
 if(/menor erro|melhor metodo|qual modelo venceu/.test(s))return [0]
 if(/\bmae\b|calcular o erro/.test(s))return [11]
 const terms=[...new Set(s.match(/[a-z0-9]+/g)||[])].filter(x=>x.length>2)
 const ranked=facts.map(([keys],i)=>[i,terms.filter(x=>keys.split(' ').includes(x)).length]).sort((a,b)=>b[1]-a[1])
 return ranked[0][1]?[ranked[0][0]]:[]
}
input.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();form.requestSubmit()}}
form.onsubmit=async e=>{
 e.preventDefault()
 const q=input.value.trim();if(!q||send.disabled)return
 input.value=''
 if(/gsk_|sk-proj-|bearer\s|[\w.+-]+@[\w.-]+\.[a-z]+/i.test(q)){msg('Remova credenciais e endereços de e-mail antes de perguntar.');return}
 const id=++turn;send.disabled=true;msg(q,'mine')
 if(/^(oi+|ol[aá]|opa|oie+|bom dia|boa tarde|boa noite|hey|hello|e a[ií]|tudo bem)([\s!.,?]+(tudo bem|como vai|tudo bom))?[\s!.,?]*$/i.test(q)){
 const hello='Olá! Sou o assistente de IA deste painel de flotação. Posso explicar os gráficos e as previsões de sílica, tirar dúvidas de Python ou conversar sobre assuntos gerais. Quer explorar a pesquisa ou falar de outra coisa?'
 msg(hello);previous=[q,hello];send.disabled=false;input.focus();return}
 const pending=msg('Pensando…')
 let ids,answer,source='Groq · Conversa geral'
 try{
 const r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q,previous}),signal:AbortSignal.timeout(16000)})
 if(!r.ok)throw Error()
 const result=await r.json()
 ids=result.ids.filter(i=>Number.isInteger(i)&&facts[i]);answer=result.answer
 if(ids.length)source='Groq · Pesquisa de flotação'
 }catch{source='Busca local · Groq indisponível';ids=local(q)}
 if(id!==turn)return
 pending.remove();send.disabled=false
 const t=msg(''),tag=document.createElement('small');tag.textContent=source;t.append(tag)
 if(answer){t.append(answer);previous=[q,answer]}
 else if(!ids.length)t.append('A Groq está indisponível no momento. A busca local pode consultar os dados da flotação. Para outros assuntos, tente novamente em instantes.')
 ids.forEach((i,j)=>{const [,body,target,label]=facts[i];if(!answer)t.append((j?'\n':'')+body);const link=document.createElement('a');link.href='#'+target;link.textContent='Ver fonte · '+label;link.onclick=()=>{dlg.close();if(location.hash==='#'+target)window.scrollTo(0,0)};t.append(link)})
 scroll();if(dlg.open)input.focus()
}
})()
