/* 本地 JSON、CSV 与独立打印网页。禁止将用户输入拼入可执行内容。 */
(function(root, factory) {
  if (typeof module==='object' && module.exports) module.exports=factory(require('./engine.js'));
  else root.ChiFiles=factory(root.ChiHeng);
})(globalThis, function(E) {
  'use strict';
  const esc = x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const MAX_ROWS=E.MAX_ROWS;
  const sheets=['prices','needs','quotes'];
  const str=(x,desc)=>{
    if (x==null) return '';
    if (typeof x!=='string' && !(typeof x==='number' && Number.isFinite(x) && Math.abs(x)<=Number.MAX_SAFE_INTEGER)) throw Error(desc+' 需要文本或有限数字，大额请用字符串');
    if (String(x).length>180) throw Error(desc+' 超过 180 个字符');
    return String(x);
  };
  function record(sheet,row,index) {
    if (!row || typeof row!=='object' || Array.isArray(row)) throw Error(E.sheetNames[sheet]+'第 '+(index+1)+' 行格式错误');
    const result=Object.fromEntries(Object.entries(E.columns[sheet]).map(([k,n])=>[k,str(row[k],n)]));
    if(sheet==='declared' && result.rate==='') delete result.rate;
    return result;
  }
  function validate(data) {
    if (!data || typeof data!=='object' || typeof data.name==='undefined' || typeof data.rate==='undefined') throw Error('项目缺少 name 或 rate，请使用本工具导出的项目文件');
    const out=record('project',data,0);
    for(const t of sheets) {
      if (!Array.isArray(data[t])) throw Error('缺少 '+t+' 数据表');
      if (data[t].length>MAX_ROWS) throw Error(E.sheetNames[t]+'超出 '+MAX_ROWS+' 行，请拆单导入');
      out[t]=data[t].map((r,i)=>record(t,r,i));
    }
    out.declared=record('declared',data.declared||{},0);
    return out;
  }
  function parseProject(text) {
    let raw;
    try {
      // 支持 context.source 的浏览器保留数字的十进制原文，防止先转成浮点数丢失分位。
      raw=JSON.parse(text.replace(/^\uFEFF/,''),(k,v,c)=>{
        if(typeof v!=='number') return v;
        if(c?.source) return c.source;
        if(!Number.isFinite(v) || Math.abs(v)>Number.MAX_SAFE_INTEGER || String(v).replace(/\D/g,'').length>14) {
          throw new RangeError('此浏览器不支持精确读取长数字，请把金额和编号用双引号包起来');
        }
        return String(v);
      });
    } catch(e) { if(e instanceof RangeError) throw e;throw Error('JSON 内容损坏，请检查文件或重新导出'); }
    if (raw?.format==='chiheng/1') {
      const before=raw.before?validate(raw.before):null;
      if (before && E.audit(before).errors.length) throw Error('修正前记录的核算依据无效');
      return {data:validate(raw.data),before};
    }
    return {data:validate(raw),before:null};
  }
  const projectJSON=(data,before)=>JSON.stringify({format:'chiheng/1',data,before:before||null},null,2);
  function csvCell(value) {
    let x=String(value??'');
    // 避免在表格软件中执行以公式符号开头的单元格。
    if ((/^\s*[=+\-@]/.test(x) && !/^-\d+(?:\.\d+)?$/.test(x)) || /^['\t\r\n]/.test(x)) x="'"+x;
    return '"'+x.replaceAll('"','""')+'"';
  }
  const csv=rows=>'\uFEFF'+rows.map(row=>row.map(csvCell).join(',')).join('\r\n')+'\r\n';
  function csvRows(input) {
    const text=input.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n');
    const delim=text.split('\n',1)[0].includes('\t')?'\t':',';
    const rows=[];
    let field='',row=[],quoted=false,closed=false;
    const push=()=>{
      if (field.length>181) throw Error('单元格超过 180 个字符');
      if (/^'(?:\s*[=+\-@]|['\t\r\n])/.test(field)) field=field.slice(1);
      row.push(field);field='';closed=false;
      if (row.length>32) throw Error('列数过多，请使用示例表头');
    };
    for(let i=0;i<=text.length;i++){
      const c=text[i]??'\n';
      if (quoted) {
        if (c==='"') {
          if (text[i+1]==='"') { field+='"'; i++; }
          else { quoted=false; closed=true; }
        } else field+=c;
      } else if (c===delim) push();
      else if (c==='\n') {
        push();if (row.some(x=>x.trim())) rows.push(row); row=[];
        if (rows.length>MAX_ROWS+1) throw Error('最多导入 '+MAX_ROWS+' 行明细');
      } else if (c==='"'&&!field&&!closed) quoted=true;
      else if (closed || c==='"') throw Error('第 '+(rows.length+1)+' 行引号位置不正确');
      else field+=c;
    }
    if (quoted) throw Error('CSV 引号未闭合');
    return rows;
  }
  function parseSheet(input) {
    const [head,...rows]=csvRows(input);
    if (!head) throw Error('文件为空，请先导出示例表头');
    const header=head.map(x=>globalThis.ChiLang?.header(x.trim())??x.trim());
    const sheet=[...sheets,'declared'].find(t=>{
      const names=Object.entries(E.columns[t]).filter(([k,n])=>t!=='declared'||k!=='rate'||header.includes(n)).map(([,n])=>n);
      return names.length===header.length && names.every(h=>header.includes(h));
    });
    if (!sheet) throw Error('找不到匹配表头，请导出 CSV，保留列名后再导入');
    if (sheet==='declared'&&rows.length!==1) throw Error('原单汇总应有且仅有一行');
    const out=rows.map((row,i)=>{
      if (row.length!==header.length) throw Error('第 '+(i+2)+' 行列数与表头不一致');
      return record(sheet,Object.fromEntries(Object.entries(E.columns[sheet]).map(([k,h])=>[k,k==='unit'&&globalThis.ChiLang?globalThis.ChiLang.inputUnit(row[header.indexOf(h)]):row[header.indexOf(h)]])),i);
    });
    return {sheet,rows:sheet==='declared'?out[0]:out};
  }
  function exportSheet(data,sheet) {
    const cols={...E.columns[sheet]};
    if(sheet==='declared' && !String(data.declared.rate??'').trim()) delete cols.rate;
    const rows=sheet==='declared'?[data[sheet]]:data[sheet];
    return csv([Object.values(cols),...rows.map(r=>Object.keys(cols).map(k=>r[k]))]);
  }
  function issueRows(a) {
    return [['问题','点位','物料','位置','字段','原值','应有值','差额（原减应）','判定依据','建议','联动影响'],
      ...a.issues.map(x=>[x.kind,x.spot,x.sku,x.where,x.label,x.actual,x.expected,x.diff,x.reason,x.advice,x.effects.join('，')])];
  }
  function ledgerRows(a) {
    if(!a.sums) throw Error('请先完善依据');
    const fmt=v=>v==null?'无法计算':E.cash(v,false);
    return [['点位编号','物料编号','物料','原单行号','应算税额','原单税额','税额差','应算含税','原单含税','含税差额'],
      ...Array.from(a.ledger.values(),r=>[r.spot,r.sku,r.line?.name||'无对应需求',r.indices.map(i=>i+1).join('、')||'缺失',
        fmt(r.expectedTax),fmt(r.tax),fmt(r.taxDelta),fmt(r.expected),fmt(r.total),fmt(r.delta)]),
      ['合计','','','',fmt(a.sums.tax),fmt(a.quoteTax),fmt(a.quoteTax==null?null:a.quoteTax-a.sums.tax),
        fmt(a.sums.total),fmt(a.quoteTotal),fmt(a.quoteTotal==null?null:a.quoteTotal-a.sums.total)]];
  }
  function formula(r) {
    const metric=r.unit==='件'?'':E.clean(r.wm,6)+' × '+E.clean(r.hm,6)+' m × ';
    return metric+r.qty+' × '+r.price;
  }
  function quoteRows(data,a) {
    return [['点位','位置','物料编号','物料','规格','数量','计价单位','未税单价','未税金额','税率','税额','含税合计'],
      ...a.lines.map(r=>[r.spot,r.place,r.sku,r.name,E.spec(r),r.qty,r.unit,r.price,E.cash(r.net,false),E.clean(a.rate,2)+'%',E.cash(r.tax,false),E.cash(r.total,false)]),
      ['合计','','','','','','','',E.cash(a.sums.net,false),'',E.cash(a.sums.tax,false),E.cash(a.sums.total,false)],
      ['人民币大写',a.upper,'','','','','','','','','','']];
  }
  const styles=`
    @page{size:A4 portrait;margin:13mm}
    *{box-sizing:border-box}body{color:#17362f;font:14px/1.55 "Microsoft YaHei","Noto Sans SC",sans-serif;background:#ebefec;margin:0;font-variant-numeric:tabular-nums}
    main{max-width:1024px;background:white;margin:24px auto;padding:40px 44px}header,footer,.totals,.sumline{display:flex;align-items:center;justify-content:space-between;gap:12px}header{border-bottom:2px solid #0c6657;padding-bottom:13px;color:#096459;font-weight:bold}
    h1{font-size:27px;line-height:1.3;margin:23px 0 7px}h2{font-size:17px;margin:23px 0 10px;break-after:avoid}
    p,td,th,h1,b,small{overflow-wrap:anywhere}p{margin:6px 0;color:#49635c}small{font-size:12px;color:#476861}.totals{margin:19px 0 8px;background:#eaf5f0;padding:13px 17px;border-radius:8px;break-inside:avoid}.totals b{display:block;font-size:21px}.sumline{align-items:flex-start;margin-bottom:18px}
    table{border-collapse:collapse;width:100%;font-size:13px}tr{break-inside:avoid}td,th{text-align:left;padding:9px 7px;border-bottom:1px solid #dce5e0;vertical-align:top}th{background:#edf3f0;color:#34584f;font-size:12px}td.n,th.n{text-align:right}td small{display:block;font-size:11px}
    footer{margin-top:26px;padding-top:12px;border-top:1px solid #a7c1b7;font-size:11px;color:#4b695d}aside{margin-top:22px;break-inside:avoid;border-left:3px solid #0a7865;padding-left:12px;font-size:12px}strong{color:#0e594a}.warn{color:#a3491e}
    @media print{*{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{background:white;font-size:10pt}main{max-width:none;padding:0;margin:0}h1{font-size:19pt}h2{font-size:12pt}.totals b{font-size:13pt}table{font-size:9pt;table-layout:fixed}td,th{padding:6px 4px}td small,th,small{font-size:8pt}table.bill th:first-child{width:14%}table.bill th:nth-child(2){width:21%}table.bill th:nth-child(3){width:8%}table.audit th:first-child{width:19%}table.audit th:last-child{width:32%}aside{font-size:9pt;margin-top:16px}footer{font-size:8pt;margin-top:16px;padding-top:8px}h1{margin-top:17px}h2{margin:16px 0 7px}.totals{margin:13px 0 7px;padding:10px 14px}.sumline{margin-bottom:12px}section.end{break-inside:avoid}}
  `;
  function report(data,mode='quote',before=null) {
    const a=E.audit(data);
    if (a.errors.length) throw Error('请先完善清单依据和项目设置');
    const title=mode==='quote'?'物料报价单':'报价差异清单';
    const raw=before||data;
    const prev=before?E.audit(before):a;
    const fmt=E.cash;
    const status=a.ok?'当前核对通过':'当前有 '+a.issues.length+' 处待复核';
    const makeRow = values=>'<tr>'+values.map((v,i)=>'<td'+(i>=2?' class="n"':'')+'>'+v+'</td>').join('')+'</tr>';
    const bill=`<h2>按点位与标准价目核算</h2>
      <table class="bill"><thead><tr><th>点位</th><th>物料 / 规格</th><th class="n">数量</th><th class="n">未税单价</th><th class="n">未税金额</th><th class="n">税额</th><th class="n">含税金额</th></tr></thead><tbody>
      ${a.lines.map(r=>makeRow([esc(r.spot)+'<small>'+esc(r.place)+'</small>',esc(r.name)+'<small>'+esc(r.sku)+' · '+esc(E.spec(r))+'</small>',esc(r.qty),esc(r.price)+'<small>元 / '+r.unit+'</small>',fmt(r.net),fmt(r.tax),'<b>'+fmt(r.total)+'</b>'])).join('')}</tbody></table>`;
    function differences(result,label) {
      return `<h2>${esc(label)} · ${result.issues.length} 处</h2>`+
        (result.ok?'<p>明细、税额、票面小写和大写均与依据一致。</p>':
        `<table class="audit"><thead><tr><th>位置 / 字段</th><th>原值</th><th>应有值</th><th>原减应</th><th>判定与处理建议</th></tr></thead><tbody>${result.issues.map(x=>`<tr>
          <td><b class="warn">${esc(x.kind)}</b>${x.kind!==x.label?' · '+esc(x.label):''}<small>${esc(x.where).replace(/ /g,'')}<br>${esc([x.spot,x.sku].filter(Boolean).join(' / '))}</small></td>
          <td>${esc(x.actual)}</td><td>${esc(x.expected)}</td><td>${esc(x.diff)}</td><td>${esc(x.reason)}<small>${esc(x.advice)}${x.effects.length?'<br>'+esc(x.effects.join('，')):''}</small></td></tr>`).join('')}</tbody></table>`);
    }
    function compare(result,source,label) {
      const delta=result.quoteTotal==null?null:result.quoteTotal-result.sums.total;
      const invoice=source.declared.rate!=null&&String(source.declared.rate).trim()!==''?'，票面税率 '+(result.invoiceRate==null?esc(source.declared.rate):E.clean(result.invoiceRate,2)+'%'):'';
      return `<p>${label}票面小写 ¥${result.declared==null?(esc(source.declared.total)||'未填'):fmt(result.declared)}，大写 ${esc(source.declared.upper)||'未填'}${invoice}。</p>
        <p>明细 ¥${fmt(result.quoteTotal)}（税额 ¥${fmt(result.quoteTax)}），应算 ¥${fmt(result.sums.total)}，明细减应算 <b>${delta==null?'无法计算':(delta>0n?'+':'')+fmt(delta)+' 元'}</b>。</p>`;
    }
    const review=mode==='quote'?bill:
      compare(prev,raw,before?'修正前':'当前')+(before?differences(prev,'修正前差异'):'')+
      (before&&!a.ok?compare(a,data,'当前'):'')+differences(a,before?'当前复核结果':'当前差异');
    const date=new Date().toLocaleString('zh-CN',{hour12:false});
    return `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'"><title>${esc(data.name)} · ${title}</title><style>${styles}</style></head><body><main>
      <header><span>尺衡　/　${title}</span><span>人民币 · 元</span></header>
      <h1>${esc(data.name)}</h1><p>共 ${a.lines.length} 条需求，${new Set(a.lines.map(r=>r.spot)).size} 个点位　·　<strong class="${a.ok?'':'warn'}">${status}</strong></p>
      <div class="totals"><div>应算未税金额<b>¥${fmt(a.sums.net)}</b></div><div>税额（${E.clean(a.rate,2)}%）<b>¥${fmt(a.sums.tax)}</b></div><div>应算含税合计<b>¥${fmt(a.sums.total)}</b></div></div>
      <div class="sumline"><b>人民币大写　${a.upper}</b><small>含税合计</small></div>${review}
      <section class="end"><aside><b>核算口径</b><p>单价未税。按面积以宽（米）× 高（米）× 数量 × 未税单价计，按件以数量 × 未税单价计。1 米为 1,000 毫米。行金额先四舍五入至分，再乘税率取分，逐行合计。差额按原值减应有值计算，已由输入变化解释的税额与合计归入联动影响。</p>
      <p>${a.ok?'结果供人工复核，正式使用前请确认现场规格、单价与税率。':'尚有差异。应算金额按清单依据计算，请核实原始报价后再定稿。'}</p></aside>
      <footer><span>尺衡物料报价核算　·　本地生成</span><span>${esc(date)}</span></footer></section>
    </main></body></html>`;
  }
  return {MAX_ROWS,styles,esc,validate,parseProject,projectJSON,csv,parseSheet,exportSheet,issueRows,ledgerRows,quoteRows,formula,report};
});
