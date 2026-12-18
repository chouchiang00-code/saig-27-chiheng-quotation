/* 可选回环服务器。普通使用直接打开 index.html 即可。 */
'use strict';
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const allowed=new Set(['index.html','languages.css','languages.js','i18n.js','output.js','sample-zh-TW.xlsx','sample-en.xlsx','sample-ja.xlsx','style.css','mark.svg','engine.js','app.js','icons.js','files.js','samples.js','sample.xlsx','vendor/jszip.min.js','workbook.js']);
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.xlsx':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'};
function start(port=8027) {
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
    fs.readFile(path.join(__dirname,name),(error,body)=>{
      if(error){res.writeHead(404);res.end();return;}
      res.writeHead(200,{'Content-Type':mime[path.extname(name)],'Content-Length':body.length});
      res.end(req.method==='HEAD'?undefined:body);
    });
  });
  server.on('error',error=>{
    if(error.code==='EADDRINUSE'&&port!==0){
      console.warn('端口已占用，自动选择空闲回环端口。');port=0;server.listen(0,'127.0.0.1');
    }else{console.error('启动失败，请直接打开 index.html。');process.exitCode=1;}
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
