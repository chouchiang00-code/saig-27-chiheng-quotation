/* 导出的报价与复核页不需要运行脚本。所有外部字符串先转义再进入 HTML。 */
(function(root,factory){
 if(typeof module==='object'&&module.exports)module.exports=factory(require('./engine.js'),require('./files.js'),require('./i18n.js'));
 else root.ChiOutput=factory(root.ChiHeng,root.ChiFiles,root.ChiLang);
})(globalThis,function(E,F,L){
 'use strict';
 const t=L.t,h=F.esc,m=E.cash;
 // The bundled four-sheet workbook is accepted by the importer in every UI language.
 const template=()=>globalThis.ChiTemplates?.[L.code]||'sample.xlsx';
 function exportSheet(project,sheet){
   const cols={...E.columns[sheet]};
   if(sheet==='declared'&&!String(project.declared.rate??'').trim())delete cols.rate;
   const rows=sheet==='declared'?[project.declared]:project[sheet];
   return F.csv([Object.values(cols).map(v=>t(v)),...rows.map(row=>Object.keys(cols).map(k=>k==='unit'?L.unit(row[k]):row[k]))]);
 }
 function issueRows(a,sample){
   return [F.issueRows(a)[0].map(k=>t(k)),...a.issues.map(raw=>{
     const x=L.issue(raw,sample,a.ledger);
     return [x.kind,x.spot,x.sku,x.where,x.label,x.actual,x.expected,x.diff,x.reason,x.advice,x.effects.join(L.separator())];
   })];
 }
 function quoteRows(data,a,sample){
   const rows=F.quoteRows(data,a);
   rows[0]=rows[0].map(k=>t(k));
   a.lines.forEach((r,i)=>{
     const cells=rows[i+1];
     cells[1]=L.name(r.place,sample);cells[3]=L.name(r.name,sample);
     cells[4]=L.spec(r);cells[6]=L.unit(r.unit);
   });
   rows.at(-2)[0]=t('合计');rows.at(-1)[0]=t('人民币大写');
   return rows;
 }
 function ledgerRows(a,sample){
   const rows=F.ledgerRows(a);
   rows[0]=rows[0].map(k=>t(k));rows.at(-1)[0]=t('合计');
   const groups=Array.from(a.ledger.values());
   for(let i=1;i<rows.length;i++){
     const entry=groups[i-1],cells=rows[i];
     if(entry){
       cells[2]=entry.line?L.name(entry.line.name,sample):t('无对应需求');
       cells[3]=entry.indices.length?entry.indices.map(n=>n+1).join(L.code==='en'?', ':'、'):t('缺失');
     }
     for(let j=4;j<cells.length;j++)if(cells[j]==='无法计算')cells[j]=t(cells[j]);
   }
   return rows;
 }
 const extra=`
 body{font-family:"Segoe UI","Yu Gothic UI","Microsoft JhengHei UI","Microsoft YaHei",sans-serif}
 .sumline,.totals{flex-wrap:wrap}thead{display:table-header-group}th{line-height:1.35}
 table{word-break:normal}td,th{overflow-wrap:break-word}td.n{font-variant-numeric:tabular-nums}
 .scroll{overflow-x:auto}.audit td:nth-child(4),.bill td.n{white-space:nowrap}
 @media screen and (max-width:760px){main{margin:0;padding:20px}table{min-width:700px}h1{font-size:23px}.totals{gap:14px}.totals b{font-size:18px}}
 @media print{
 .scroll{overflow:visible}th,td{font-size:8.6pt;padding:5px 4px}td small,th,small{font-size:7.8pt}
 .audit td:nth-child(4),.bill td.n{white-space:normal;overflow-wrap:anywhere}
 table.bill th:first-child{width:15%}table.bill th:nth-child(2){width:23%}table.bill th:nth-child(3){width:6%}
 table.audit th:first-child{width:21%}table.audit th:nth-child(4){width:14%}table.audit th:last-child{width:32%}
 .totals b{font-size:12pt}footer{margin-top:10px}aside{font-size:8.6pt}h2{font-size:11pt}
 }`;
 function report(data,mode,before,sample=false,projectName=data.name){
   if(L.code==='zh-CN')return F.report(data,mode,before);
   const a=E.audit(data);
   if(a.errors.length)throw Error(t('请先完善清单依据和项目设置'));
   const bill=mode==='quote',title=t(bill?'物料报价单':'报价差异清单');
   const status=a.ok?t('当前核对通过'):t('当前有 {0} 处待复核',a.issues.length);
   const line=(values,tag='td',numeric=false)=>'<tr>'+values.map((v,i)=>'<'+tag+(numeric&&i>=2?' class="n"':'')+'>'+v+'</'+tag+'>').join('')+'</tr>';
   const grid=(cls,cols,rows)=>`<div class="scroll"><table class="${cls}"><thead>${line(cols.map(k=>t(k)),'th',cls==='bill')}</thead><tbody>${rows.join('')}</tbody></table></div>`;
   const money=v=>L.currency()+' '+m(v);
   function quote(){
     const cols=['点位','物料 / 规格','数量','未税单价','未税金额','税额','含税金额'];
     const rows=a.lines.map(r=>line([
       h(r.spot)+'<small>'+h(L.name(r.place,sample))+'</small>',
       h(L.name(r.name,sample))+'<small>'+h(r.sku)+' · '+h(L.spec(r))+'</small>',
       h(r.qty),h(r.price)+'<small>'+t('元')+' / '+h(L.unit(r.unit))+'</small>',
       m(r.net),m(r.tax),'<b>'+m(r.total)+'</b>'
     ],'td',true));
     return '<h2>'+t('按点位与标准价目核算')+'</h2>'+grid('bill',cols,rows);
   }
   function differences(result,label){
     const head='<h2>'+t(label)+' · '+t('{0} 处',result.issues.length)+'</h2>';
     if(result.ok)return head+'<p>'+t('明细、税额、票面小写和大写均与依据一致。')+'</p>';
     const rows=result.issues.map(row=>{
       const x=L.issue(row,sample,result.ledger);
       return line(['<b class="warn">'+h(x.kind)+'</b>'+(x.kind===x.label?'':' · '+h(x.label))+'<small>'+h(x.where)+'<br>'+h([x.spot,x.sku].filter(Boolean).join(' / '))+'</small>',
         h(x.actual),h(x.expected),h(x.diff),h(x.reason)+'<small>'+h(x.advice)+(x.effects.length?'<br>'+h(x.effects.join(L.separator())):'')+'</small>']);
     });
     return head+grid('audit',['位置 / 字段','原值','应有值','原减应','判定与处理建议'],rows);
   }
   function compare(result,source,label){
     const delta=result.quoteTotal==null?null:result.quoteTotal-result.sums.total;
     const rate=String(source.declared.rate??'').trim()?t('，票面税率 {0}',result.invoiceRate==null?h(source.declared.rate):E.clean(result.invoiceRate,2)+'%'):'';
     const stated=result.declared==null?h(source.declared.total)||t('未填'):m(result.declared);
     const diff=delta==null?t('无法计算'):t('{0} 元',(delta>0n?'+':'')+m(delta));
     return '<p>'+t('{0}票面小写 ¥{1}，大写 {2}{3}。',t(label),stated,h(source.declared.upper)||t('未填'),rate)+'</p><p>'+
       t('明细 ¥{0}（税额 ¥{1}），应算 ¥{2}，明细减应算 {3}。',m(result.quoteTotal),m(result.quoteTax),m(result.sums.total),'<b>'+diff+'</b>')+'</p>';
   }
   function review(){
     const old=before?E.audit(before):a;
     return compare(old,before||data,before?'修正前':'当前')+(before?differences(old,'修正前差异'):'')+
       (before&&!a.ok?compare(a,data,'当前'):'')+differences(a,before?'当前复核结果':'当前差异');
   }
   const date=new Date().toLocaleString(L.languageTag(),{hour12:false});
   return `<!doctype html><html lang="${L.code}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'"><title>${h(projectName)} · ${title}</title><style>${F.styles+extra}</style></head><body><main>
   <header><span>${t('尺衡')}　/　${title}</span><span>${t('人民币 · 元')}</span></header>
   <h1>${h(projectName)}</h1><p>${t('共 {0} 条需求，{1} 个点位',a.lines.length,new Set(a.lines.map(r=>r.spot)).size)} · <strong class="${a.ok?'':'warn'}">${status}</strong></p>
   <div class="totals"><div>${t('应算未税金额')}<b>${money(a.sums.net)}</b></div><div>${t('税额（{0}）',E.clean(a.rate,2)+'%')}<b>${money(a.sums.tax)}</b></div><div>${t('应算含税合计')}<b>${money(a.sums.total)}</b></div></div>
   <div class="sumline"><b>${t('人民币大写')}　<span lang="zh-CN">${a.upper}</span></b><small>${t('含税合计')}</small></div>${bill?quote():review()}
   <section class="end"><aside><b>${t('核算口径')}</b><p>${t('单价未税。按面积以宽（米）× 高（米）× 数量 × 未税单价计，按件以数量 × 未税单价计。1 米为 1,000 毫米。行金额先四舍五入至分，再乘税率取分，逐行合计。差额按原值减应有值计算，已由输入变化解释的税额与合计归入联动影响。')}</p>
   <p>${t(a.ok?'结果供人工复核，正式使用前请确认现场规格、单价与税率。':'尚有差异。应算金额按清单依据计算，请核实原始报价后再定稿。')}</p></aside>
   <footer><span>${t('尺衡物料报价核算　·　本地生成')}</span><span>${h(date)}</span></footer></section></main></body></html>`;
 }
 return {template,exportSheet,quoteRows,issueRows,ledgerRows,report};
});
