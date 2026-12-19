/* 可选回环服务器。普通使用直接打开 index.html 即可。 */
'use strict';
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const allowed=new Set(['index.html','languages.css','languages.js','i18n.js','output.js','sample-zh-TW.xlsx','sample-en.xlsx','sample-ja.xlsx','style.css','mark.svg','engine.js','app.js','icons.js','files.js','samples.js','sample.xlsx','vendor/jszip.min.js','workbook.js']);
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.xlsx':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'};
function start(port=8027) {
  // Only the fictional quote templates cross this boundary. No upload or write API.
  const {DatabaseSync}=require('node:sqlite');
  const db=new DatabaseSync(path.join(__dirname,'quotes27.sqlite3'));
  db.exec(`PRAGMA busy_timeout=5000;
    CREATE TABLE IF NOT EXISTS quote_templates(
      code TEXT PRIMARY KEY, title TEXT NOT NULL, rate TEXT NOT NULL,
      details TEXT NOT NULL CHECK(json_valid(details))) STRICT;
    BEGIN IMMEDIATE;`);
  try {
    const add=db.prepare('INSERT INTO quote_templates VALUES(?,?,?,?) ON CONFLICT(code) DO NOTHING');
    for(const [key,{name,rate,...data}] of Object.entries(require('./samples.js')))
      add.run(key,name,rate,JSON.stringify(data));
    db.exec('COMMIT');
  }catch(e){db.exec('ROLLBACK');db.close();throw e}
  const rows=db.prepare('SELECT * FROM quote_templates ORDER BY rowid');
  const server=http.createServer((req,res)=>{
    res.setHeader('Cache-Control','no-store');
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('Referrer-Policy','no-referrer');
    res.setHeader('Cross-Origin-Resource-Policy','same-origin');
    res.setHeader('X-Frame-Options','DENY');
    if (req.headers.host!=='127.0.0.1:'+server.address().port) {res.writeHead(403);res.end();return;}
    if (!['GET','HEAD'].includes(req.method)) {res.writeHead(405);res.end();return;}
    const name=req.url==='/'?'index.html':req.url.slice(1);
    if(!allowed.has(name)){res.writeHead(404);res.end();return;}
    if(name==='samples.js'){
      const samples=Object.fromEntries(rows.all().map(r=>[r.code,{name:r.title,rate:r.rate,...JSON.parse(r.details)}]));
      const body=Buffer.from('globalThis.ChiSamples='+JSON.stringify(samples)+';');
      res.writeHead(200,{'Content-Type':mime['.js'],'Content-Length':body.length});
      res.end(req.method==='HEAD'?undefined:body);return;
    }
    fs.readFile(path.join(__dirname,name),(error,body)=>{
      if(error){res.writeHead(404);res.end();return;}
      res.writeHead(200,{'Content-Type':mime[path.extname(name)],'Content-Length':body.length});
      res.end(req.method==='HEAD'?undefined:body);
    });
  });
  server.on('error',error=>{
    if(['EADDRINUSE','EACCES'].includes(error.code)&&port!==0&&port!==48927){
      port=port>=49000||port%100!==27?8027:port+100;
      server.listen(port,'127.0.0.1');
    }else{console.error('启动失败，请直接打开 index.html。');process.exitCode=1;}
  });
  server.once('close',()=>db.close());
  if(require.main===module&&process.argv.includes('--open'))server.once('listening',()=>{
    require('node:child_process').execFile('explorer.exe',['http://127.0.0.1:'+server.address().port+'/']);
  });
  server.on('listening',()=>console.log('尺衡已启动 http://127.0.0.1:'+server.address().port+'/  按 Ctrl+C 结束。'));
  server.listen(port,'127.0.0.1');
  return server;
}
if(require.main===module) {
  const v=process.argv[2]??'8027';
  if(!/^\d+$/.test(v)||Number(v)>65535) throw Error('端口应为 0 至 65535 的整数');
  start(Number(v));
}
module.exports={start};
