import http from 'node:http'
import {readFileSync} from 'node:fs'
import isNumber from 'is-number'
const tasks=JSON.parse(readFileSync('tareas.json','utf8'))
http.createServer(async(req,res)=>{
 if(req.url==='/'){res.setHeader('Content-Type','text/html');return res.end(readFileSync('index.html'))}
 res.setHeader('Content-Type','application/json')
 if(req.url==='/health')return res.end(JSON.stringify({ok:tasks.every(x=>isNumber(x.id))}))
 if(req.method==='POST'&&req.url==='/api/filtro'){
  let raw='';for await(const chunk of req)raw+=chunk
  try{const {estado}=JSON.parse(raw);return res.end(JSON.stringify(tasks.filter(x=>x.estado===estado)))}catch{res.statusCode=400;return res.end('{}')}
 }
 res.statusCode=404;res.end('{}')
}).listen(Number(process.env.PORT||8080),process.env.RENDER==='true'?'0.0.0.0':'127.0.0.1')