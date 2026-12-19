/* 尺衡工作台。本页仅在内存中处理数据，所有下载均由用户操作触发。 */
(() => {
  'use strict';
  const L=window.ChiLang, t=L.t, P=window.ChiOutput;
  const builtin=()=>source!=='import'&&source!=='blank';
  const sampleName=value=>L.name(value,builtin());
  const projectName=()=>L.name(data.name,builtin()||(source==='blank'&&data.name===S.blank.name));
  const E=window.ChiHeng, F=window.ChiFiles, S=window.ChiSamples;
  const $=selector=>document.querySelector(selector), $$=selector=>Array.from(document.querySelectorAll(selector));
  const icon=window.chiIcon, h=F.esc, money=E.cash, clone=x=>JSON.parse(JSON.stringify(x));
  const labels={review:'含错示例',correct:'无错示例',board:'展板算例',combined:'展板与支架',blank:'空白项目'};
  const descriptions={
    review:'市集搭建原单，复核尺寸、漏项和金额等差异',
    correct:'同一份点位和价目，核对正确报价',
    board:'2 m × 3 m 展板，共 2 块，按面积计价',
    combined:'同一点位含两种物料，按面积和按件混合计价'
  };
  const names={basis:'点位与价格',quotes:'原始报价',detail:'核算明细',review:'差异复核'};
  const tabIcon={basis:'layers',quotes:'sheet',detail:'calc',review:'audit'};
  const undo=[], modal=$('#modal'), notice=$('#notice');
  let data=clone(S.review), before=null, source='review', tab='detail', a=E.audit(data);
  let opened=new Set([2]), search='', dirty=false, notifyTimer, activeInput=null;
  let dialogAction=null, showBefore=false, byImpact=false;
  const button=(action,label,ico='',type='outline',attrs='')=>
    `<button class="${type}" data-action="${action}" ${attrs}>${ico?icon(ico,16):''}${label}</button>`;
  const tool=(action,title,ico,attrs='')=>button(action,'',ico,'icon-button',`title="${h(title)}" aria-label="${h(title)}" ${attrs}`);
  const pill=(value,style='')=>`<span class="pill ${style}">${value}</span>`;
  const moneySigned=v=>(v>0n?'+':'')+money(v);
  const deltaText=(value,expected)=>value==null||expected==null?'—':moneySigned(value-expected);
  const impactLabel=value=>value==null?t("待核实"):value===0n?'0.00':moneySigned(value);
  const abs=v=>v<0n?-v:v;
  // 金额与百分比均按整数分计算，仅在绘制条形图时缩放。
  const proportion=(value,total)=>total?Number((value*10000n+total/2n)/total)/100:0;
  function comparisonHTML(hasBill) {
    const delta=hasBill&&a.sums&&a.declared!=null?a.declared-a.sums.total:null;
    const lead=a.errors.length?t("请补充清单依据"):!hasBill?t("尚未生成原单"):delta==null?t("请检查票面金额")
      :delta>0n?t("票面高于应算"):delta<0n?t("票面低于应算"):t("票面与应算相同");
    const state=a.errors.length?t("待补充"):!hasBill?t("可生成"):a.ok?t("已核对"):t("{0} 处待核",a.issues.length);
    const jump=a.errors.length?'data-action="tab" data-tab="basis"':!hasBill?'data-action="generate"':'data-action="check"';
    const percentage=delta&&a.sums.total?((abs(delta)*10000n+a.sums.total/2n)/a.sums.total):null;
    return `<div class="variance">
      <div class="caption">${t("票面含税净差")}
        <button class="jump-state ${a.ok?'balanced':''}" ${jump}>${state}${icon('right',13)}</button>
      </div>
      <div class="net-value"><span>${delta<0n?'−':delta>0n?'+':''}${L.currency()}</span>${delta==null?'—':money(abs(delta))}</div>
      <div class="relative">${lead}${percentage!=null?' <b>'+(percentage?money(percentage):'&lt;0.01')+'%</b>':''}</div>
    </div>`;
  }
  // 明细合计可能与票面不符。仅按点位与物料汇总，不重复累计联动差异。
  function distributionHTML(hasBill) {
    const valid=hasBill&&a.ledger&&a.quoteTotal!=null;
    let over=0n,under=0n;
    if(valid) for (const {delta} of a.ledger.values()) {
      if(delta>0n)over+=delta;
      if(delta<0n)under-=delta;
    }
    const share=proportion(over,over+under);
    const message=a.errors.length?t("请补充清单依据"):!hasBill?t("尚未生成原单"):!valid?t("明细金额待修正"):t("各项含税金额均相符");
    const line=`<div class="distribution-title"><b>${t("明细差额构成")}</b>
      ${hasBill&&a.ledger?button('ledger',t("差额明细")+icon('right',14),'','text-link'):''}</div>`;
    const mismatch=valid&&a.declared!=null&&a.quoteTotal!==a.declared;
    return `<div class="distribution">${line}${over||under?`
      <svg class="segments" width="100%" height="9" viewBox="0 0 100 9" preserveAspectRatio="none" aria-hidden="true">
        <rect width="${share}" height="9" class="over"/>
        <rect x="${share}" width="${100-share}" height="9" class="under"/>
      </svg>
      <div class="legend">
        <div><span class="over">${t("多报合计")}</span><b>${moneySigned(over)}</b></div>
        <div><span class="under">${t("少报合计")}</span><b>${moneySigned(-under)}</b></div>
      </div>`:`<div class="line-state">${icon(valid?'circle':'info',19)}${message}</div>`}
      ${mismatch?`<div class="mismatch">${icon('warn',15)}${t("票面与明细不符")}</div>`:''}
    </div>`;
  }
  const fmtRate=()=>a.rate==null?t("待修正"):E.clean(a.rate,2)+'%';
  const table=(cols,rows,cls='')=>`<div class="table-scroll"><table class="${cls}"><thead><tr>${cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
  function toast(message,bad=false) {
    clearTimeout(notifyTimer);
    notice.className=bad?'visible error':'visible';
    notice.innerHTML=icon(bad?'warn':'circle',19)+'<span>'+h(message)+'</span>';
    notifyTimer=setTimeout(()=>notice.className='',2800);
  }
  function checkpoint() {
    undo.push(clone({data,before,source,tab,dirty}));
    if (undo.length>24) undo.shift();
    dirty=true;activeInput=null;
    $('#undo').disabled=false;
  }
  function refresh() {
    a=E.audit(data);
    $('#name').textContent=projectName()||t("未命名项目");
    $('#source').textContent=source==='import'?t("本地导入"):source==='blank'?t("自建项目"):t("模拟数据");
    $('#undo').disabled=!undo.length;
    const hasBill=data.quotes.length||data.declared.total||data.declared.upper;
    $('#summary').classList.toggle('large-amount',a.sums?.total>=1000000000n||a.declared>=1000000000n||a.quoteTotal>=1000000000n);
    $('#summary').innerHTML=`
      ${comparisonHTML(hasBill)}
      <div class="totals">
        <div class="comparison"><div class="caption">${before?t("当前票面合计"):t("原单票面合计")}</div>
          <strong><span>${L.currency()}</span> ${money(a.declared)}</strong></div>
        <div class="grand"><div class="caption">${t("应算含税合计")}</div>
          <strong class="total"><span>${L.currency()}</span> ${money(a.sums?.total)}</strong></div>
        <div class="math">
          <span>${t("应算未税")} <b>${money(a.sums?.net)}</b></span> +
          <span>${t("税额")} <button class="rate" data-action="settings" title="${t("修改税率")}" aria-label="${t("修改税率")}">${fmtRate()} ${icon('edit',12)}</button> <b>${money(a.sums?.tax)}</b></span>
        </div>
        <div class="caps">${a.upper?t("人民币大写")+'　'+a.upper:t("请先完善清单依据与项目设置")}</div>
      </div>
      ${distributionHTML(hasBill)}`;
    $('#tabs').innerHTML=Object.entries(names).map(([k,name])=>`<button data-action="tab" data-tab="${k}" class="${tab===k?'active':''}" aria-pressed="${tab===k}">${icon(tabIcon[k],17)}<span>${t(name)}</span>${k==='review'?(a.errors.length?pill(t("待补"),'warn'):a.ok?pill(t("通过"),'ok'):pill(a.issues.length,'warn')):''}</button>`).join('');
  }
  function errorsHTML() {
    if (!a.errors.length) return '';
    const entries=a.errors.slice(0,6).map((x,i)=>button('locate-error',h(L.where(x.sheet,x.i)+' · '+t(x.label)+'　'+L.explain(x.message)),'right','error-link','data-i="'+i+'"')).join('');
    return `<div class="validation"><b>${icon('warn',17)} ${t("核算依据有 {0} 处待补，纠正后自动重算",a.errors.length)}</b>${entries}${a.errors.length>6?'<small>'+ t("其余 {0} 处请查看标记的单元格。",a.errors.length-6)+'</small>':''}</div>`;
  }
  function syncHighlights() {
    const invalid=new Map();
    for (const x of [...a.errors,...a.issues]) if (!(x.kind==='漏项')) invalid.set([x.sheet,x.i,x.field].join(':'),L.explain(x.message||x.reason));
    $$('[data-field]').forEach(el=>{
      const d=el.dataset, err=invalid.get([d.sheet,d.i,d.field].join(':'));
      el.setAttribute('aria-invalid',String(Boolean(err)));
      el.title=err||el.value||el.getAttribute('aria-label');
    });
    $$('button[data-action="generate"]').forEach(btn=>{btn.disabled=a.errors.length>0;});
    if ($('#warnings')) $('#warnings').innerHTML=errorsHTML();
    if ($('#live-compare')) $('#live-compare').innerHTML=compareHTML();
    if ($('#quote-count')) $('#quote-count').textContent=a.errors.length?t("依据待补"):a.ok?t("核对通过"):t("{0} 处待核",a.issues.length);
  }
  function labelTables() {
    $$('.table-scroll table').forEach(t=>{
      t.parentElement.classList.toggle('long-grid',t.tBodies[0].rows.length>13);
      const labels=Array.from(t.tHead.rows[0].cells,c=>c.textContent);
      Array.from(t.tBodies[0].rows).forEach(row=>{
        if(row.classList.contains('formula-row')) return;
        Array.from(row.cells).forEach((td,i)=>td.dataset.caption=labels[i]);
      });
    });
  }
  function render() {
    activeInput=null;
    refresh();
    $('#panel').innerHTML='<div id="warnings"></div>'+({basis:basisHTML, quotes:rawHTML,detail:detailHTML,review:reviewHTML})[tab]();
    labelTables();syncHighlights();
  }
  function switchTab(k) {
    tab=k;search='';showBefore=false;
    render();
    if ($('.workspace').getBoundingClientRect().top<0) $('.workspace').scrollIntoView({block:'start'});
  }
  function field(sheet,i,key,placeholder='',opts=null) {
    const rawValue=(i<0?data[sheet]:data[sheet][i])[key]??'';
    const value=['name','place'].includes(key)?sampleName(rawValue):rawValue;
    const label=L.code==='zh-CN'?E.sheetNames[sheet]+(i<0?'':'第'+(i+1)+'行')+E.columns[sheet][key]:L.where(sheet,i)+' · '+t(E.columns[sheet][key]);
    const numeric=['w','h','qty','price','tax','total','rate'].includes(key);
    const attr=`data-sheet="${sheet}" data-i="${i}" data-field="${key}" aria-label="${h(label)}" class="cell c-${key} ${numeric?'num':''}"`;
    if (opts) {
      let selected=value;
      if (selected) {
        try {selected=key==='unit'?E.basis(value):E.lengthUnit(value);} catch { /* 显示原始无效值，等待人工修正。 */ }
      }
      const items=opts.includes(selected)?opts:[selected,...opts];
      return `<select ${attr}>${items.map(o=>`<option value="${h(o)}" ${o===selected?'selected':''}>${h(L.unit(o)||'—')}</option>`).join('')}</select>`;
    }
    const dl=key==='sku'&&sheet!=='prices'?'list="sku-list"':key==='spot'?'list="spot-list"':'';
    return `<input ${attr} autocomplete="off" ${dl} ${numeric?'inputmode="decimal"':''} maxlength="180" value="${h(value)}" placeholder="${h(placeholder)}">`;
  }
  function lists() {
    const spots=new Map(data.needs.map(x=>[x.spot,x.place]));
    return `<datalist id="sku-list">${data.prices.map(p=>`<option value="${h(p.sku)}">${h(sampleName(p.name))}</option>`).join('')}</datalist><datalist id="spot-list">${Array.from(spots,([id,name])=>`<option value="${h(id)}">${h(sampleName(name))}</option>`).join('')}</datalist>`;
  }
  function rowTools(sheet,i) {
    const suffix=L.code==='zh-CN'?E.sheetNames[sheet]+'第'+(i+1)+'行':' · '+L.where(sheet,i);
    const attrs=`data-sheet="${sheet}" data-i="${i}"`;
    return `<div class="row-tools">${tool('copy',t("复制")+suffix,'copy',attrs)}${tool('delete',t("删除")+suffix,'trash',attrs)}</div>`;
  }
  function titleBlock(title,sub,actions='',ico='') {
    return `<div class="heading"><div><h2>${ico?icon(ico,19):''}${title}</h2>${sub?'<p>'+sub+'</p>':''}</div><div class="actions">${actions}</div></div>`;
  }
  const empty=(title,desc,cta='')=>`<div class="empty">${icon('fileplus',32)}<h3>${title}</h3><p>${desc}</p>${cta}</div>`;
  function basisHTML() {
    const addPrice=button('add',t("新增物料"),'plus','small-action','data-sheet="prices"');
    const addNeed=button('add',t("新增需求"),'plus','small-action','data-sheet="needs"');
    const prices=table(['#',t("物料编号"),t("物料名称"),t("计价"),t("单价（元）"),t("操作")],data.prices.map((r,i)=>
      `<tr><td>${i+1}</td><td>${field('prices',i,'sku','M01')}</td><td>${field('prices',i,'name',t("物料名称"))}</td><td>${field('prices',i,'unit','',['㎡','件'])}</td><td>${field('prices',i,'price',t("未税"))}</td><td>${rowTools('prices',i)}</td></tr>`).join(''),'editing prices');
    const needs=table(['#',t("点位"),t("位置"),t("物料编号"),t("宽"),t("高"),t("单位"),t("数量"),t("操作")],data.needs.map((r,i)=>
      `<tr><td>${i+1}</td><td>${field('needs',i,'spot','A01')}</td><td>${field('needs',i,'place',t("可选"))}</td><td>${field('needs',i,'sku','M01')}</td><td>${field('needs',i,'w','—')}</td><td>${field('needs',i,'h','—')}</td><td>${field('needs',i,'u','',['','m','mm'])}</td><td>${field('needs',i,'qty',t("数量"))}</td><td>${rowTools('needs',i)}</td></tr>`).join(''),'editing needs');
    return `<div class="split">
      <section>${titleBlock(t("标准价目")+' '+pill(data.prices.length),t("单价均为未税价，按件或平方米计价"),addPrice,'tag')}
        ${data.prices.length?prices:empty(t("先添加一种物料"),t("录入编号、名称、单位和未税单价。"))}
      </section>
      <section>${titleBlock(t("点位需求")+' '+pill(data.needs.length),t("同一位置可有多种物料，切换 m / mm 自动换算"),addNeed,'pin')}
        ${data.needs.length?needs:empty(t("再登记点位和用量"),t("按件物料请将宽、高和尺寸单位留空。"))}
      </section>
    </div>
    <div class="below"><div>${icon('info',16)}<span>${t("直接修改单元格。原始报价独立保留，按「点位编号 + 物料编号」匹配。")}</span></div><div class="actions">${button('generate',t("按依据生成报价"),'fileplus','outline',a.errors.length?'disabled':'')}${button('tab',t("查看核算明细")+' '+icon('arrow',15),'','text-link','data-tab="detail"')}</div></div>${lists()}`;
  }
  function compareHTML() {
    if (a.errors.length) return '';
    const eq=a.declared===a.sums.total&&a.upperMatches&&a.selfMatches;
    return `<span class="compare ${eq?'good':'bad'}">${icon(eq?'circle':'warn',16)}${eq?t("大小写与应算一致"):a.declared==null?t("请检查小写金额"):!a.selfMatches?t("原单大小写不符"):t("大小写相符，票面偏差 {0} 元",moneySigned(a.declared-a.sums.total))}</span>
      <span>${t("原单税额")}　<b>${L.currency()} ${money(a.quoteTax)}</b>　${t("明细含税")}　<b>${L.currency()} ${money(a.quoteTotal)}</b>${a.quoteTotal!=null&&a.declared!=null&&a.quoteTotal!==a.declared?'<small class="compare bad">'+ t("明细与票面相差 {0} 元",moneySigned(a.quoteTotal-a.declared))+'</small>':''}</span>`;
  }
  function rawHTML() {
    const actions=button('generate',t("按依据生成报价"),'fileplus','outline',a.errors.length?'disabled':'')+button('add',t("新增报价行"),'plus','small-action','data-sheet="quotes"');
    let html=titleBlock(t("原始报价")+' '+pill(data.quotes.length),t("照录原单。票面税率可留空，核定税率在顶部修改。"),actions);
    html+=`<div class="declared"><label>${t("票面税率（%）")}${field('declared',-1,'rate',t("选填"))}</label><label>${t("票面合计（元）")}${field('declared',-1,'total',t("原单小写"))}</label><label>${t("票面大写")}${field('declared',-1,'upper',t("请填写原单人民币大写"))}</label><div id="live-compare" aria-live="polite"></div></div>`;
    if (data.quotes.length) html+=table(['#',t("点位"),t("物料编号"),t("计价"),t("宽"),t("高"),t("单位"),t("数量"),t("未税单价"),t("税额"),t("含税合计"),t("操作")],data.quotes.map((r,i)=>
      `<tr><td>${i+1}</td><td>${field('quotes',i,'spot',t("点位"))}</td><td>${field('quotes',i,'sku',t("物料"))}</td><td>${field('quotes',i,'unit','',['㎡','件'])}</td><td>${field('quotes',i,'w','—')}</td><td>${field('quotes',i,'h','—')}</td><td>${field('quotes',i,'u','',['','m','mm'])}</td><td>${field('quotes',i,'qty',t("数量"))}</td><td>${field('quotes',i,'price',t("未税"))}</td><td>${field('quotes',i,'tax',t("税额"))}</td><td>${field('quotes',i,'total',t("含税"))}</td><td>${rowTools('quotes',i)}</td></tr>`).join(''),'editing quotes');
    else html+=empty(t("暂无原始报价"),t("可手动录入、导入 CSV，或按已核定的清单生成。"));
    return html+`<div class="below"><div>${icon('info',16)}<span>${t("按件时尺寸留空。按面积时切换 m / mm 自动换算，价格与税额单位为元。")}</span></div><div class="actions"><b id="quote-count"></b>${button('check',t("查看差异")+' '+icon('arrow',15),'','text-link')}</div></div>${lists()}`;
  }
  function lineFormula(r) {
    const area=r.unit==='㎡'?`${h(r.w)} × ${h(r.h)} ${h(r.u)} → ${E.clean(r.area,12)} ㎡ / ${t("块")}`:t("按件计价，无需换算");
    const volume=r.unit==='㎡'?E.clean(r.area,12)+' × ':'';
    return `<div class="formula">
      <div><small>${r.unit==='㎡'?t("单块面积"):t("计价方式")}</small><b>${area}</b></div>
      <div><small>${t("未税金额 · 四舍五入到分")}</small><b>${volume}${h(r.qty)} × ${h(r.price)} ≈ ${money(r.net)}</b></div>
      <div><small>${t("税额 · 四舍五入到分")}</small><b>${money(r.net)} × ${fmtRate()} ≈ ${money(r.tax)}</b></div>
      <div><small>${t("含税合计")}</small><b>${money(r.net)} + ${money(r.tax)} = ${money(r.total)}</b></div>
    </div>`;
  }
  function detailRows() {
    const filtered=a.lines.filter(r=>[r.name,r.spot,r.place,r.sku,...(builtin()?[...L.variants(r.name),...L.variants(r.place)]:[])].some(v=>String(v).toLowerCase().includes(search.trim().toLowerCase())));
    if (!filtered.length) return empty(t("没有匹配的记录"),t("试试其他物料名称、编号或点位。"),button('clear',t("清除搜索")));
    return table([t("点位 / 位置"),t("物料"),t("规格尺寸"),t("数量"),t("计费量"),t("未税单价"),t("未税金额"),t("税额（{0}）",fmtRate()),t("含税合计"),t("计算式")],filtered.map(r=>{
      const on=opened.has(r.i);
      const area=r.unit==='㎡'?E.clean(r.area*r.qtyInt,12)+' ㎡':h(r.qty)+' '+L.unit('件');
      return `<tr class="detail-row ${on?'open':''}" data-action="toggle" data-i="${r.i}">
        <td><span class="id">${h(r.spot)}</span>${h(sampleName(r.place))}</td><td>${h(sampleName(r.name))}<small class="sku">${h(r.sku)}</small></td>
        <td>${h(L.spec(r))}</td><td>${h(r.qty)}</td><td>${area}</td><td>${h(r.price)} <small>/ ${L.unit(r.unit)}</small></td>
        <td>${money(r.net)}</td><td>${money(r.tax)}</td><td><strong>${money(r.total)}</strong></td>
        <td><button class="expand" data-action="toggle" data-i="${r.i}" aria-expanded="${on}" aria-label="${on?t("收起第{0}行计算式",r.i+1):t("展开第{0}行计算式",r.i+1)}">${icon('down',16)}</button></td></tr>${on?'<tr class="formula-row"><td colspan="10">'+lineFormula(r)+'</td></tr>':''}`;
    }).join(''),'detail');
  }
  function detailHTML() {
    if (a.errors.length) return empty(t("暂时无法生成核算明细"),t("请先填好点位、标准价目和项目税率。"),button('tab',t("完善清单依据"),'layers','primary','data-tab="basis"'));
    return `<div class="toolbar"><div class="badges"><b>${t("{0} 个点位",new Set(a.lines.map(r=>r.spot)).size)}</b><i></i><span>${t("{0} 条需求",a.lines.length)}</span><i></i><span>${t("单价未税 · 金额单位为元")}</span></div>
      <div class="actions"><label class="search">${icon('search',16)}<input id="search" type="search" aria-label="${t("查找点位或物料")}" value="${h(search)}" placeholder="${t("查找点位或物料")}"></label>
      ${button('expand',opened.size===a.lines.length?t("收起全部"):t("展开计算式"),'calc','subtle')}</div></div>
      <div id="detail-grid">${detailRows()}</div>
      <div class="below"><div>${icon('info',16)}<span>${t("以上按点位需求和标准价目计算。点击任意明细查看计价过程。")}</span></div>${button('tab',t("修改清单依据")+' '+icon('arrow',15),'','text-link','data-tab="basis"')}</div>`;
  }
  function issuesHTML(audit,readonly=false) {
    const seen=new Set(),rows=audit.issues.map((x,i)=>{
      const key=E.key(x),item=x.sheet==='declared'?null:audit.ledger.get(key);
      return {x,i,key,item,magnitude:item?.delta==null?-1n:abs(item.delta)};
    });
    const peak=rows.reduce((max,r)=>r.magnitude>max?r.magnitude:max,0n);
    if(byImpact&&!readonly) rows.sort((r,s)=>r.magnitude===s.magnitude?0:r.magnitude>s.magnitude?-1:1);
    const sortTitle=byImpact?t("恢复原有顺序"):t("按含税差额绝对值从大到小排序");
    const heading=readonly?t("含税差额"):button('sort-impact',t("含税差额")+icon(byImpact?'down':'sort',15),'','impact-sort',`title="${sortTitle}" aria-label="${sortTitle}" aria-pressed="${byImpact}"`);
    return table([t("类型"),t("位置与字段"),t("原值"),t("应有值"),heading,t("判定依据与修正建议"),...(readonly?[]:[t("操作")])],rows.map(({x,i,key,item,magnitude})=>{
      const ref=[x.spot,x.sku].filter(Boolean).map(h).join(' / ')||t("整单");
      const repeated=["重复","漏项","多报","合计"].includes(x.kind)&&item?.delta!=null&&x.diff.replace('−','-')===impactLabel(item.delta)+' 元';
      const z=L.issue(x,builtin(),audit.ledger);
      const tone=item?.delta>0n?'over':item?.delta<0n?'under':'neutral';
      const bar=magnitude>0n?`<svg class="impact-bar" width="100%" height="4" viewBox="0 0 100 4" preserveAspectRatio="none" aria-hidden="true"><rect width="${proportion(magnitude,peak)}" height="4"/></svg>`:'';
      const impact=!item?'—':seen.has(key)?`<small>${t("已计入同组")}</small>`:`<div class="impact ${tone}"><b>${impactLabel(item.delta)}</b>${bar}</div>`;
      if(item) seen.add(key);
      return `<tr data-issue="${i}"><td>${pill(h(z.kind),tone==='under'?'credit':'warn')}</td>
        <td><b>${ref}</b><small>${h(z.where)} · ${h(z.label)}</small></td>
        <td>${h(z.actual)}${!repeated&&z.diff!=='—'?`<small>${h(z.diff)}</small>`:''}</td>
        <td class="target">${h(z.expected)}</td><td>${impact}</td>
        <td><span>${h(z.reason)}</span><small>${h(z.advice)}</small>${x.effects.length?'<details><summary>'+t("联动影响")+'</summary><small>'+h(z.effects.join(L.separator()))+'</small></details>':''}</td>
        ${readonly?'':'<td><div class="issue-actions">'+button('locate',t("定位"),'','text-link','data-i="'+i+'"')+button('repair',t("处理"),'right','small-action','data-i="'+i+'"')+'</div></td>'}</tr>`;
    }).join(''),'issues');
  }
  function ledgerHTML() {
    if(!a.ledger) return '';
    const rows=Array.from(a.ledger.values(),x=>{
      const label=x.indices.map(i=>i+1).join(L.code==='en'?', ':'、')||t("缺失");
      return `<tr><td><b>${h(x.spot||'？')} / ${h(x.sku||'？')}</b><small>${h(sampleName(x.line?.name)||t("无对应需求"))}</small></td>
        <td>${label}</td><td>${money(x.expectedTax)}</td><td>${money(x.tax)}</td>
        <td>${money(x.expected)}</td><td>${money(x.total)}</td><td class="${x.delta!==0n?'changed':''}">${impactLabel(x.delta)}</td></tr>`;
    }).join('');
    const total=`<tr class="foot-row"><td>${t("合计")}</td><td>${t("{0} 行",data.quotes.length)}</td><td>${money(a.sums.tax)}</td><td>${money(a.quoteTax)}</td><td>${money(a.sums.total)}</td><td>${money(a.quoteTotal)}</td><td>${deltaText(a.quoteTotal,a.sums.total)}</td></tr>`;
    return `<details class="ledger"><summary><span>${t("按点位与物料核对差额")}</span><span>${t("原单明细减应算")}　<b>${t("{0} 元",deltaText(a.quoteTotal,a.sums.total))}</b>${icon('down',16)}</span></summary>
      <div class="ledger-info"><span>${t("同一组合只汇总一次，重复行合并计算，缺失行原单金额为 0。金额无效时显示「—」。")}</span>
      ${button('download',t("差额明细 CSV"),'download','text-link','data-type="ledgercsv"')}</div>
      ${table([t("点位 / 物料"),t("原单行号"),t("应算税额"),t("原单税额"),t("应算含税"),t("原单含税"),t("含税差额")],rows+total,'ledger-table')}</details>`;
  }
  function reviewHTML() {
    if (a.errors.length) return empty(t("先完善核算依据"),t("为防止误判，依据有误时暂停核对。"),button('tab',t("返回点位与价格"),'layers','primary','data-tab="basis"'));
    const old=before?E.audit(before):null;
    const adjusted=old?.declared!=null&&a.declared!=null?old.declared-a.declared:0n;
    const movement=adjusted?`<b>${t(adjusted>0n?"票面已调减 {0} 元":"票面已调增 {0} 元",money(abs(adjusted)))}</b>`:'';
    const banner=old ? `<div class="history-line">${icon('history',18)}${movement}<span>${t("已保留首次修正前的报价与核对结果")}</span>${button('history',showBefore?t("收起修正前记录"):t("查看修正前记录"),'','text-link')}${button('save-before',t("导出原单"),'download','text-link')}</div>`:'';
    const historyTable=old&&showBefore?`<section class="history">${titleBlock(t("修正前的核对记录"),t("当时应算 ¥{0}，原单票面 ¥{1}，共 {2} 处差异。",money(old.sums.total),money(old.declared),old.issues.length),button('restore-before',t("恢复此记录"),'history'))}${old.issues.length?issuesHTML(old,true):'<p>'+t("核对通过。")+'</p>'}</section>`:'';
    if (a.ok) {
      const proof=old?`<div class="proof"><div><span>${t("修正前 · 票面合计")}</span><strong>${L.currency()} ${money(old.declared)}</strong><small>${t("{0} 处差异",old.issues.length)}</small></div>${icon('arrow',22)}<div><span>${t("当前 · 票面合计")}</span><strong>${L.currency()} ${money(a.declared)}</strong><small>${t("{0} 处差异",0)}</small></div></div>`:'';
      return `<div class="success">
        <div class="success-mark">${icon('check',29)}</div><div class="success-copy"><h2>${t("核对通过")}</h2>
        <p>${t("{0} 条报价与清单依据一致，金额、税额及大写均已核对。",a.lines.length)}</p></div>${proof}
        <div class="actions">${button('download',t("差异清单"),'download','outline','data-type="review"')}${button('download',t("导出报价单"),'download','primary','data-type="quote"')}</div>
      </div>
      <div class="accept">
        ${[[t("点位与物料"),t("{0} 个点位，{1} 条需求均已匹配",new Set(a.lines.map(r=>r.spot)).size,a.lines.length)],[t("单价与税额"),t("未税 ¥{0}，税额 ¥{1}",money(a.sums.net),money(a.sums.tax))],[t("票面大小写"),h(a.upper)]].map(([k,v])=>`<div>${icon('circle',19)}<div><b>${k}</b><span>${v}</span></div></div>`).join('')}
      </div>${ledgerHTML()}${banner}${historyTable}`;
    }
    const rowsSum=a.quoteTotal==null?t("明细金额待修正"):t("原单逐行合计 ¥{0}",money(a.quoteTotal));
    return `${titleBlock(t("发现 {0} 处差异",'<em>'+a.issues.length+'</em>'),[rowsSum,t("联动影响不重复计数"),movement].filter(Boolean).join('　·　'),
      button('sort-impact',t(byImpact?"恢复原序":"金额影响优先"),'sort','mobile-sort text-link')+
      button('download',t("导出清单"),'download','outline','data-type="review"')+button('generate',t("按依据修正"),'checkfile','primary'),'audit')}
      ${issuesHTML(a)}
      <div class="below"><div>${icon('info',16)}<span>${t("「定位」查看原值。「处理」预览本项改动，确认后生效。每个组合只列一次含税差。")}</span></div>
      ${button('tab',t("编辑原始报价")+' '+icon('arrow',15),'','text-link','data-tab="quotes"')}</div>${ledgerHTML()}${banner}${historyTable}`;
  }
  function openDialog(title,body,footer='',confirm=null,wide=false) {
    dialogAction=confirm;
    modal.className=wide?'wide-modal':'';
    modal.innerHTML=`<div class="modal-title"><h2 id="modal-title">${title}</h2>${tool('cancel',t("关闭"),'close')}</div><div class="modal-body">${body}</div><div role="alert" id="dialog-error"></div>${footer?'<div class="modal-footer">'+footer+'</div>':''}`;
    if (!modal.open) modal.showModal();
    const focus=modal.querySelector('[autofocus]')||modal.querySelector('button');
    focus?.focus();
  }
  function closeDialog() {if (modal.open) modal.close();dialogAction=null;}
  const yesNo=label=>button('cancel',t("取消"))+button('confirm',label,'','primary');
  function ask(title,body,label,fn) {
    openDialog(title,body,yesNo(label),()=>{closeDialog();fn();});
  }
  function projectDialog() {
    openDialog(t("项目设置"),`<label class="stack">${t("项目名称")}<input id="project-name" value="${h(projectName())}" autofocus maxlength="80"></label>
      <label class="stack">${t("统一税率（%）")}<input id="rate" inputmode="decimal" value="${h(data.rate)}"></label>
      <p class="tip">${t("可填 0 至 100，最多两位小数。调整税率会重算全部应算税额，原始报价保持不变。")}</p>`,yesNo(t("保存并重算")),()=>{
      const name=$('#project-name').value.trim(),rate=$('#rate').value.trim();
      if (!name || /[\x00-\x1f]/.test(name)) throw Error(t("请填写有效项目名称"));
      const rateText=E.clean(E.parseTaxRate(rate),2);
      checkpoint();if(name!==projectName())data.name=name;data.rate=rateText;closeDialog();render();toast(t("已更新项目和核算结果"));
    });
  }
  function displayHelp(rules=false) {
    const content=rules?
      `<div class="guide">
      <b>${t("01　独立核对")}</b><p>${t("以点位编号和物料编号共同匹配，区分大小写，忽略首尾空格。相同点位和物料只能有一条需求。同一物料不同规格可分配独立编号。")}</p>
      <b>${t("02　逐行四舍五入")}</b><p>${t("面积以宽 × 高换算成平方米，1 米等于 1,000 毫米。未税金额为计费量 × 单价，按行取分。税额按行未税金额 × 税率再取分。含税金额为两者相加，最后全单汇总。")}</p>
      <b>${t("03　精度与范围")}</b><p>${t("单价最多四位小数，税率及填报金额最多两位。数量为 1 到 999,999 的整数。米和毫米分别支持六位和三位小数，长度须为正且不超过 10,000 米。按件时尺寸留空。")}</p>
      <b>${t("04　大小写与差额")}</b><p>${t("差额按原值减应有值计算。大写按含税合计生成，兼容「人民币」前缀、圆与元、正与整以及角后可选的整。可由尺寸、数量、单价或税额完全解释的金额差归为联动，不重复计数。")}</p>
      <b>${t("05　税率核对")}</b><p>${t("项目税率是核算依据，单张报价只用一档税率。原单若另列税率，可在原始报价中填写。错率引起的行税额与合计只计一次，其他填错仍单列。")}</p>
      <b>${t("06　人工复核")}</b><p>${t("实际适用税率由使用者确认。点击「处理」只重建选中组合。按依据修正会重建整单。保存本轮首次修正前的快照，若需保留中间版本请分次导出项目。")}</p></div>`:
      `<div class="guide">
      <b>${t("01　准备依据")}</b><p>${t("从空白开始或切换样例，在「点位与价格」录入标准价目，再按位置填写物料和数量。点击项目名称旁的编辑按钮设置税率。")}</p>
      <b>${t("02　比对原单")}</b><p>${t("在「原始报价」将原单的尺寸、单价、税额、含税合计及大写照录，也可导入本地文件。没有原单时，可按依据生成一份新报价。")}</p>
      <b>${t("03　追溯与修正")}</b><p>${t("点击「核对报价」，沿「定位」核实原值，点击「处理」对照清单、确认单项修正，也可人工确认整单重建。展开「核算明细」中的行可检查计算式。")}</p>
      <b>${t("04　离线留档")}</b><p>${t("导出 JSON 在本机恢复项目，或用 CSV 与表格软件交换。报价单和差异清单为独立网页，打开后按 Ctrl + P 可打印或另存为 PDF。页面不自动保存报价。")}</p></div>`;
    openDialog(rules?t("核算规则"):t("操作指引"),content,button('cancel',t("明白了"),'','primary'));
  }
  function offerSwitch(dataNew,newSource,nextTab,beforeNew=null) {
    const load=()=>{
      checkpoint();data=clone(dataNew);source=newSource;before=clone(beforeNew);
      dirty=false;opened=new Set(data.needs.length?[Math.min(2,data.needs.length-1)]:[]);
      closeDialog();switchTab(nextTab);toast(t("已打开{0}，可撤销返回上一步",t(labels[source]||t("本地项目"))));
    };
    if (dirty) ask(t("保留当前修改"),`<p>${t("当前页面有未导出的修改。切换后可立即撤销恢复，关闭页面将失去未保存的内容。")}</p>${button('save-current',t("先保存当前项目"),'download','text-link')}`,t("继续切换"),load);
    else load();
  }
  function samplesDialog() {
    const rows=Object.keys(descriptions).map(k=>`<button class="choice" data-action="sample" data-kind="${k}"><span class="tile-icon">${icon(k==='review'?'audit':k==='correct'?'checkfile':'layers',21)}</span><span><b>${t(labels[k])}</b><small>${t(descriptions[k])}</small></span>${icon('right',18)}</button>`).join('');
    openDialog(t("切换演示样例"),'<p>'+t("以下点位和价格均为自拟模拟数据。")+'</p>'+rows,
      source!=='blank'&&source!=='import'?button('sample',t("恢复当前样例"),'refresh','outline','data-kind="'+source+'"'):button('cancel',t("关闭")));
  }
  function repairDialog(i) {
    const issue=L.issue(a.issues[i],builtin(),a.ledger);
    const preview=E.repair(data,i);
    const entry=issue.sheet==='declared'?null:a.ledger.get(E.key(issue));
    const position=entry?[entry.spot||t("未填点位"),entry.sku||t("未填编号"),sampleName(entry.line?.name)].filter(Boolean).join(' / '):t("原单汇总");
    const proof=entry?.line;
    const refs=proof?`<div class="fix-source">${icon('layers',17)}<div><b>${t("点位需求第 {0} 行　·　标准价目第 {1} 行",proof.i+1,proof.pi+1)}</b>
        <small>${h(L.spec(proof))}　× ${h(proof.qty)}　${t("未税单价")} ${L.currency()} ${h(proof.price)} / ${L.unit(proof.unit)}</small>
        <span>${t("未税 ¥{0} + 税额 ¥{1} = 含税 ¥{2}",money(proof.net),money(proof.tax),money(proof.total))}</span></div></div>`:'';
    const sync=preview.syncAvailable?`<label class="sync-choice"><input type="checkbox" id="sync-total" ${preview.syncDefault?'checked':''}>${t("用修正后的明细合计更新票面小写和大写")}</label>`:entry?'<p class="tip">'+t("修正后仍有无效金额或超限合计，本次保留原票面。")+'</p>':'';
    const body=`<div class="fix-head">${pill(h(issue.kind),'warn')} <b>${h(position)}</b></div>
      <div class="fix-detail"><small>${h(issue.where)} · ${h(issue.label)}</small><div>${h(issue.actual)} ${icon('arrow',15)} <b>${h(issue.expected)}</b></div></div>
      ${refs}${preview.changes.map(c=>'<p class="fix-note">'+h(L.explain(c))+'</p>').join('')}
      ${sync}<div id="fix-result" aria-live="polite"></div>
      <p class="tip">${t("确认后保留本轮首次修正前的原单。可以撤销本步，也可恢复整单。")}</p>`;
    openDialog(t(preview.target),body,yesNo(t("确认处理")),()=>{
      const next=E.repair(data,i,$('#sync-total')?.checked??false).project;
      checkpoint();before??=clone(data);data=next;
      closeDialog();switchTab('review');
      toast(a.ok?t("已处理，整单复核通过"):t("已处理，剩余 {0} 处待复核",a.issues.length));
    },true);
    const showResult=()=>{
      const next=E.audit(E.repair(data,i,$('#sync-total')?.checked??false).project);
      $('#fix-result').innerHTML=`<div class="fix-preview">
        <div>${t("修正后明细合计")}<b>${L.currency()} ${money(next.quoteTotal)}</b></div>
        <div>${t("修正后票面合计")}<b>${L.currency()} ${money(next.declared)}</b></div>
        <div>${t("待复核")}<b>${a.issues.length} → ${next.issues.length}${L.code==="en"?"":L.code==="ja"?" 件":" 处"}</b></div></div>`;
    };
    $('#sync-total')?.addEventListener('change',showResult);showResult();
  }
  function confirmGenerate() {
    if (a.errors.length) {switchTab('basis');toast(t("请先完善核算依据"),true);return;}
    const hasRaw=Boolean(data.quotes.length||data.declared.total||data.declared.upper);
    const title=hasRaw?t("按依据修正整单"):t("生成一份报价");
    const message=hasRaw?
      `<p>${t("将按点位需求与标准价目重建 {0} 行报价，填入应算尺寸、数量、单价、税额和大小写。原单多余行将被移除，已填票面税率会改为核定值。",a.lines.length)}</p><div class="compare-box"><div>${t("当前票面")}<b>${L.currency()} ${money(a.declared)}</b></div>${icon('arrow')}<div>${t("应算合计")}<b>${L.currency()} ${money(a.sums.total)}</b></div></div><p>${before?t("将保留本轮首次修正前的快照。请先导出项目以留存中间版本。"):t("将保留修正前的原单与 {0} 处差异。",a.issues.length)}</p>`:
      `<p>${t("根据 {0} 条需求生成报价，含税合计 ¥{1}。生成后仍可逐项编辑。",a.lines.length,money(a.sums.total))}</p>`;
    ask(title,message,hasRaw?t("确认修正并保留原单"):t("确认生成"),()=>{
      checkpoint();if(hasRaw) before??=clone(data);data=E.corrected(data);
      switchTab('review');toast(hasRaw?t("已修正并重新核对，原单已保留"):t("报价已生成并通过核对"));
    });
  }
  function locate(x) {
    if (!x) return;
    if (x.sheet==='project') {projectDialog();$(x.field==='name'?'#project-name':'#rate').focus();return;}
    const next=['declared','quotes'].includes(x.sheet)?'quotes':'basis';
    if (tab!==next) switchTab(next);
    const target=x.i<0&&x.sheet!=='declared'?$('button[data-action="add"][data-sheet="'+x.sheet+'"]'):$('[data-sheet="'+x.sheet+'"][data-i="'+x.i+'"][data-field="'+x.field+'"]');
    if (target) {
      target.scrollIntoView({block:'center',inline:'center'});
      target.focus({preventScroll:true});target.select?.();target.classList.add('flash');
      setTimeout(()=>target.classList.remove('flash'),1800);
    }
    if (x.kind==='漏项') toast(t("已定位缺失的点位需求，请到原始报价补行"));
  }
  function addRow(sheet,copyIndex=null) {
    if (data[sheet].length>=F.MAX_ROWS) throw Error(t("每表最多 {0} 行，请拆分项目",F.MAX_ROWS));
    checkpoint();
    const i=copyIndex==null?data[sheet].length:copyIndex+1;
    const p=data.prices[0]||{};
    const unit=p.unit||'㎡';
    let row=sheet==='prices'?{sku:'',name:'',unit:'㎡',price:''}:
      {spot:'',sku:p.sku||'',w:'',h:'',u:unit==='件'?'':'m',qty:'1'};
    if (sheet==='needs') row.place='';
    if (sheet==='quotes') Object.assign(row,{unit,price:'',tax:'',total:''});
    if (copyIndex!=null) row=clone(data[sheet][copyIndex]);
    data[sheet].splice(i,0,row);render();locate({sheet,i,field:sheet==='prices'?'sku':'spot'});
    if (copyIndex!=null) toast(t("已复制行，请核实编号和规格"));
  }
  function save(content,suffix,mime,projectName=L.name(data.name,builtin()||(source==='blank'&&data.name===S.blank.name))) {
    const url=URL.createObjectURL(new Blob([content],{type:mime}));
    const el=document.createElement('a');
    el.href=url;el.download=(projectName.trim().replace(/[\\/:*?"<>|\x00-\x1f]/g,'_').slice(0,60)||t("尺衡"))+'_'+suffix;
    document.body.appendChild(el);el.click();el.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
  }
  function download(type,keep=false) {
    if (type==='json') {save(F.projectJSON(data,before),t("项目存档.json"),'application/json;charset=utf-8');dirty=false;}
    else if (type==='before'&&before) save(F.projectJSON(before),t("修正前原单.json"),'application/json;charset=utf-8',before.name);
    else if (E.sheetNames[type]) save(P.exportSheet(data,type),t(E.sheetNames[type])+'.csv','text/csv;charset=utf-8');
    else if (a.errors.length) throw Error(t("请先完善核算依据"));
    else if(type==='ledgercsv') save(F.csv(P.ledgerRows(a,builtin())),t("含税差额明细.csv"),'text/csv;charset=utf-8');
    else if (type==='billcsv'||type==='auditcsv') {
      const bill=type==='billcsv';
      save(F.csv(bill?P.quoteRows(data,a,builtin()):P.issueRows(a,builtin())),bill?t("核算明细.csv"):t("当前差异.csv"),'text/csv;charset=utf-8');
    } else if (['quote','review'].includes(type)) save(P.report(data,type,before,builtin(),projectName()),(type==='quote'?t("物料报价单"):t("报价差异清单"))+'.html','text/html;charset=utf-8');
    if (!keep) closeDialog();
    toast(t("已请求本地下载，请检查浏览器下载目录"));
  }
  function exportDialog() {
    const item=(key,label,desc,ico,locked=false)=>`<button class="choice" data-action="download" data-type="${key}" ${locked?'disabled':''}><span class="tile-icon">${icon(ico,21)}</span><span><b>${label}</b><small>${desc}</small></span>${icon('download',18)}</button>`;
    const blocked=!!a.errors.length;
    openDialog(t("导出与留档"),
      item('json',t("保存项目 · JSON"),t("保留三张表、票面信息和首次修正前快照"),'layers')+
      item('quote',t("物料报价单 · HTML"),t("按清单依据核算，打开后可打印或另存 PDF"),'sheet',blocked)+
      item('review',t("报价差异清单 · HTML"),t("当前差异、判定与建议，含首次修正前记录"),'checkfile',blocked)+
      '<h3>'+t("导出单表 CSV")+'</h3><div class="csv-grid">'+
      [['prices',t("标准价目")],['needs',t("点位需求")],['quotes',t("原始报价")],['declared',t("原单汇总")],['billcsv',t("核算明细")],['auditcsv',t("当前差异")],['ledgercsv',t("含税差额明细")]].map(([k,n],i)=>button('download',n,'download','outline','data-type="'+k+'" '+(i>=4&&blocked?'disabled':''))).join('')+'</div>'+
      '<p class="tip">'+(blocked?t("依据有误时暂不导出核算结果。"):'')+t("可回导前四张原表。核算明细和当前差异仅供查阅。含前导零的编号，请在表格软件中按文本读取。")+'</p>');
  }
  function importDialog() {
    openDialog(t("从本机导入"),`<p>${t("可导入换单样表 XLSX、项目 JSON 或单表 CSV，也可粘贴带列名的表格。CSV 只替换对应表格。")}</p>
      ${button('choose-file',t("选择本机文件"),'upload','outline fill')}
      <p class="excel-help"><a href="${P.template()}" download="${t("尺衡换单示例.xlsx")}">${t("下载 Excel 换单样表")}</a>　${t("保留四个表名和表头，按值填报，不含公式。税率请填百分比，如 6%。")}</p>
      <label class="stack">${t("从表格粘贴")}<textarea id="paste" rows="4" placeholder="${t("请连同标题行一起复制，可使用制表符或逗号分列")}"></textarea></label>
      <p class="tip">${t("支持 UTF-8 或 GB18030 编码。每表最多 {0} 行，文件不超过 5 MB。示例表头可从「导出」获取。",F.MAX_ROWS)}</p>`,
      button('cancel',t("取消"))+button('paste',t("预览粘贴内容"),'','primary'));
  }
  function preview(text,json=false) {
    if (!text.trim()) throw Error(t("请先选择文件或粘贴含列名的表格"));
    if (new Blob([text]).size>5242880) throw Error(t("单个文件不能超过 5 MB"));
    if (json) {
      const obj=F.parseProject(text);const d=obj.data;
      ask(t("导入整个项目"),'<p>'+ t("项目「{0}」含 {1} 种物料、{2} 条点位需求、{3} 条报价。导入不会改动源文件。",h(d.name),d.prices.length,d.needs.length,d.quotes.length)+'</p>',t("导入项目"),()=>offerSwitch(d,'import','detail',obj.before));
    } else {
      const {sheet,rows}=F.parseSheet(text);
      const count=sheet==='declared'?1:rows.length;
      ask(t("替换「{0}」",t(E.sheetNames[sheet])),'<p>'+ t("将用 {0} 条新记录替换对应表格，其他数据保留。",count)+(!count?t("此文件只有表头，将清空本表。"):'')+t("可撤销恢复。")+'</p>',t("导入本表"),()=>{
        checkpoint();data[sheet]=rows;source='import';switchTab(['quotes','declared'].includes(sheet)?'quotes':'basis');toast(t("已导入{0}",t(E.sheetNames[sheet])));
      });
    }
  }
  function fail(error) {
    const msg=L.explain(error?.message||t("操作失败，请重试"));
    if (modal.open) $('#dialog-error').textContent=msg;
    else toast(msg,true);
  }
  function perform(d) {
    const i=Number(d.i);
    switch(d.action) {
      case 'tab': switchTab(d.tab); break;
      case 'check': switchTab('review'); break;
      case 'ledger': {
        if (tab!=='review') switchTab('review');
        const ledger=$('.ledger');
        if (ledger) {
          ledger.open=true;
          ledger.querySelector('summary').focus({preventScroll:true});
          ledger.scrollIntoView({block:'start'});
        }
        break;
      }
      case 'sort-impact': {
        const grid=$('#panel .issues').parentElement;
        const openRows=new Set([...grid.querySelectorAll('details[open]')].map(node=>node.closest('tr').dataset.issue));
        const mobile=$('.mobile-sort');
        const left=grid.scrollLeft;
        byImpact=!byImpact;
        mobile.innerHTML=icon('sort',16)+t(byImpact?"恢复原序":"金额影响优先");
        grid.outerHTML=issuesHTML(a);
        labelTables();
        const current=$('#panel .issues');
        current.parentElement.scrollLeft=left;
        current.querySelectorAll('details').forEach(node=>node.open=openRows.has(node.closest('tr').dataset.issue));
        (mobile.offsetWidth?mobile:current.querySelector('.impact-sort')).focus({preventScroll:true});
        break;
      }
      case 'settings': projectDialog(); break;
      case 'rules': displayHelp(true); break;
      case 'help': displayHelp(false); break;
      case 'samples': samplesDialog(); break;
      case 'sample': offerSwitch(S[d.kind],d.kind,'detail'); break;
      case 'blank': offerSwitch(S.blank,'blank','basis'); break;
      case 'import': importDialog(); break;
      case 'export': exportDialog(); break;
      case 'choose-file': $('#file').click(); break;
      case 'paste': preview($('#paste').value); break;
      case 'download': download(d.type); break;
      case 'save-current': download('json',true);break;
      case 'save-before': download('before');break;
      case 'cancel': closeDialog(); break;
      case 'confirm': dialogAction?.(); break;
      case 'generate': confirmGenerate();break;
      case 'repair': repairDialog(i);break;
      case 'locate': locate(a.issues[i]);break;
      case 'locate-error': locate(a.errors[i]);break;
      case 'history': showBefore=!showBefore;render();break;
      case 'restore-before': ask(t("恢复修正前的整单"),'<p>'+t("将按本轮首次修正前快照恢复点位、价格、报价与项目设置，可通过撤销返回当前版本。")+'</p>',t("确认恢复"),()=>{
        checkpoint();data=clone(before);before=null;switchTab('review');
      });break;
      case 'undo': {
        const prev=undo.pop();if(!prev) return;
        ({data,before,source,dirty}=prev);opened.clear();switchTab(prev.tab);toast(t("已撤销上一步"));break;
      }
      case 'add': addRow(d.sheet);break;
      case 'copy': addRow(d.sheet,i);break;
      case 'delete':
        checkpoint();data[d.sheet].splice(i,1);render();toast(t("已删除第 {0} 行，可撤销",i+1));break;
      case 'toggle':
        if(opened.has(i)) opened.delete(i);else opened.add(i);
        {
          const scroll=$('#detail-grid .table-scroll')?.scrollLeft||0;
          const top=$('#detail-grid .table-scroll')?.scrollTop||0;
          $('#detail-grid').innerHTML=detailRows();labelTables();
          $('#detail-grid .table-scroll').scrollLeft=scroll;
          $('#detail-grid .table-scroll').scrollTop=top;
          $('[data-action="expand"]').innerHTML=icon('calc',16)+(opened.size===a.lines.length?t("收起全部"):t("展开计算式"));
        }break;
      case 'expand': opened=opened.size===a.lines.length?new Set():new Set(a.lines.map(r=>r.i));render();break;
      case 'clear': search='';render();$('#search')?.focus();break;
    }
  }
  document.addEventListener('click',ev=>{
    const el=ev.target.closest('[data-action]');
    if (!el||el.disabled) return;
    try {perform(el.dataset);} catch(e){fail(e);}
  });
  document.addEventListener('input',ev=>{
    const el=ev.target;
    if (el.id==='search') {search=el.value;$('#detail-grid').innerHTML=detailRows();labelTables();return;}
    const {sheet,i,field:f}=el.dataset;
    if (!f||!sheet) return;
    const row=Number(i)<0?data[sheet]:data[sheet][Number(i)];
    if (el.value===row[f])return;
    if (activeInput!==el||el.tagName==='SELECT') {checkpoint();activeInput=el;}
    if (f==='u' && row.u && el.value) {
      try {
        const converted=['w','h'].map(k=>row[k].trim()?E.convertLength(row[k],row.u,el.value):'');
        ['w','h'].forEach((k,n)=>{
          row[k]=converted[n];el.closest('tr').querySelector('[data-field="'+k+'"]').value=converted[n];
        });
      } catch { toast(t("原尺寸或单位无效，已保留原数值，请重新核对"),true); }
    }
    if(sheet==='declared'&&f==='rate'&&el.value==='') delete row[f];
    else row[f]=el.value;
    // 新增点位时只补空白的尺寸单位，不改用户已录入的宽高或原单。
    if(sheet==='needs'&&f==='sku'&&!row.w.trim()&&!row.h.trim()) {
      const p=a.priceMap.get(el.value.trim());
      if (p?.unit==='件') row.u='';
      if (p?.unit==='㎡'&&!row.u) row.u='m';
      el.closest('tr').querySelector('[data-field="u"]').value=row.u;
    }
    refresh();syncHighlights();
  });
  document.addEventListener('focusout',e=>{if(e.target===activeInput) activeInput=null;});
  document.addEventListener('keydown',e=>{
    if (e.key!=='Enter'||e.isComposing) return;
    if (modal.open&&e.target.tagName==='INPUT'&&dialogAction) {
      e.preventDefault();
      try {dialogAction();}catch(err){fail(err);}
    } else if (e.target.dataset?.field&&e.target.tagName==='INPUT') {
      const next=e.target.closest('tr')?.nextElementSibling?.querySelector('[data-field="'+e.target.dataset.field+'"]');
      if (next) {next.focus();next.select?.();}else e.target.blur();
    }
  });
  $('#file').addEventListener('change',async e=>{
    const file=e.target.files[0];e.target.value='';
    if (!file) return;
    const btn=modal.querySelector('[data-action="choose-file"]');
    try {
      if (file.size>5242880) throw Error(t("单个文件不能超过 5 MB"));
      if (!/\.(xlsx|csv|tsv|txt|json)$/i.test(file.name)) throw Error(t("请选择四表 XLSX 样表、CSV 或 JSON 项目"));
      btn.disabled=true;btn.textContent=t("正在读取文件…");
      const buffer=await file.arrayBuffer();let txt;
      if (/\.xlsx$/i.test(file.name)) {
        const project=await window.ChiWorkbook.load(buffer);
        if (modal.open && btn.isConnected) preview(JSON.stringify(project),true);
        return;
      }
      try {txt=new TextDecoder('utf-8',{fatal:true}).decode(buffer);}
      catch {txt=new TextDecoder('gb18030',{fatal:true}).decode(buffer);}
      if (modal.open && btn.isConnected) preview(txt,/\.json$/i.test(file.name));
    } catch(err) {fail(err);}
    finally {if(btn?.isConnected){btn.disabled=false;btn.innerHTML=icon('upload',16)+t("重新选择文件");}}
  });
  window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue='';}});
  $$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon,el.dataset.icon==='down'?14:17));
  L.mount(()=>{
    const ledger=$('details.ledger')?.open;
    const expanded=$$('.issues details').map(el=>el.open);
    const offsets=$$('.table-scroll').map(el=>[el.scrollLeft,el.scrollTop]);
    clearTimeout(notifyTimer);notice.className='';notice.replaceChildren();
    render();
    if(ledger&&$('details.ledger'))$('details.ledger').open=true;
    $$('.issues details').forEach((e,i)=>e.open=!!expanded[i]);
    $$('.table-scroll').forEach((e,i)=>{if(offsets[i])e.scrollTo(...offsets[i])});
  });
  render();
})();
