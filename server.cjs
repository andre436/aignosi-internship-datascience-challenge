const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
process.env.LOCAL_PANEL='1'
const chat=require('./api/chat.js')
const types={'paginas.js':'text/javascript','slides.js':'text/javascript','leitor.js':'text/javascript','index.html':'text/html; charset=utf-8','app.js':'text/javascript','chat.js':'text/javascript','dados.js':'text/javascript','analise.py':'text/plain; charset=utf-8','requirements.txt':'text/plain','Flotacao-Aignosi.pptx':'application/vnd.openxmlformats-officedocument.presentationml.presentation'}
http.createServer(async(req,res)=>{
 res.setHeader('X-Content-Type-Options','nosniff')
 if(!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.headers.host||''))return res.writeHead(403).end()
 const route=req.url.split('?')[0]
 if(route==='/api/chat'){
  res.status=code=>{res.statusCode=code;return res}
  res.json=data=>{res.setHeader('Content-Type','application/json');res.end(JSON.stringify(data))}
  try{
   let raw=''
   req.setEncoding('utf8')
   for await(const chunk of req){raw+=chunk;if(raw.length>8192)return res.writeHead(413).end()}
   req.body=JSON.parse(raw||'{}')
   req.headers['x-real-ip']=req.socket.remoteAddress
   return await chat(req,res)
  }catch{return res.writeHead(400).end()}
 }
 const file=route==='/'?'index.html':route.slice(1)
 if(!Object.hasOwn(types,file))return res.writeHead(404).end()
 res.setHeader('Content-Type',types[file])
 fs.createReadStream(path.join(__dirname,file)).on('error',()=>res.writeHead(404).end()).pipe(res)
}).listen(8080,process.env.IN_CONTAINER==='1'?'0.0.0.0':'127.0.0.1',()=>console.log('Painel em http://localhost:8080'))


