/* 尺衡核算引擎。所有金钱以分表示，税率以万分之一表示。无 DOM、网络或样例依赖。 */
(function (root, factory) {
  const lib = factory();
  if (typeof module === 'object' && module.exports) module.exports = lib;
  else root.ChiHeng = lib;
})(globalThis, function () {
  'use strict';

  const MAX_FEN = 999999999999999999n;
  const MAX_ROWS = 500;
  const SQ = 1000000000000n; // 1 ㎡ = 10^12 平方微米
  const columns = {
    prices: {sku:'物料编号', name:'物料名称', unit:'计价单位', price:'未税单价'},
    needs: {spot:'点位编号', place:'点位名称', sku:'物料编号', w:'宽', h:'高', u:'尺寸单位', qty:'数量'},
    quotes: {spot:'点位编号', sku:'物料编号', unit:'计价单位', w:'宽', h:'高', u:'尺寸单位', qty:'数量', price:'未税单价', tax:'税额', total:'含税合计'},
    declared: {total:'票面合计', upper:'人民币大写', rate:'原单税率（%）'},
    project: {name:'项目名称', rate:'税率'}
  };
  const sheetNames = {prices:'标准价目', needs:'点位需求', quotes:'原始报价', declared:'原单汇总', project:'项目'};
  const s = x => String(x ?? '').trim();
  const norm = x => s(x).normalize('NFKC');
  const key = r => JSON.stringify([s(r.spot), s(r.sku)]);
  const scaled = (v,n) => {
    const sign = v < 0n ? '-' : '';
    const a = String(v < 0n ? -v : v).padStart(n + 1, '0');
    return sign + (n ? a.slice(0,-n) + '.' + a.slice(-n) : a);
  };
  const clean = (v,n) => scaled(v,n).replace(/(\.\d*?[1-9])0+$|\.0+$/, '$1');
  const cash = (cents, groups = true) => {
    if (cents == null) return '—';
    const parts = scaled(cents,2).split('.');
    return (groups ? parts[0].replace(/\B(?=(\d{3})+(?!\d))/g,',') : parts[0]) + '.' + parts[1];
  };
  function decimal(value, digits, max, label, positive = false) {
    let str = norm(value);
    if (!str) throw Error(label+'不能为空');
    if (/^-/.test(str)) throw Error(label+'不能为负数');
    if (/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(str)) str = str.replace(/,/g,'');
    if (/^\.\d+$/.test(str)) str = '0'+str;
    if (!/^\d+(\.\d+)?$/.test(str)) throw Error(label+'请填写十进制数');
    const [integer, frac = ''] = str.split('.');
    if (frac.length > digits) throw Error(label + (digits ? '最多 '+digits+' 位小数' : '必须为整数'));
    const valueInt = BigInt(integer + frac.padEnd(digits,'0'));
    if (valueInt > max) throw Error(label+'不能超过 '+clean(max,digits));
    if (positive && valueInt === 0n) throw Error(label+'必须大于零');
    return valueInt;
  }
  function basis(x) {
    const u = norm(x).toLowerCase();
    if (u === '件') return '件';
    if (u === 'm2' || u === '平方米') return '㎡';
    throw Error('计价单位仅支持件或㎡');
  }
  function lengthUnit(x) {
    const u = norm(x).toLowerCase();
    if (u === 'mm' || u === '毫米') return 'mm';
    if (u === 'm' || u === '米') return 'm';
    throw Error('尺寸单位仅支持 m 或 mm');
  }
  const parsePrice = val => decimal(val,4,999999999999n,'未税单价');
  const parseTaxRate = val => decimal(norm(val).replace(/%$/,''),2,10000n,'税率（%）');
  const parseAmount = (val, label) => decimal(val,2,MAX_FEN,label);
  const parseQty = val => decimal(val,0,999999n,'数量',true);
  const parseLength = (val,u,label='尺寸') => decimal(val,lengthUnit(u)==='mm'?3:6,10000000000n,label,true);
  function convertLength(val,from,to) {
    return clean(parseLength(val,from),lengthUnit(to)==='mm'?3:6);
  }
  function divideRound(num,den) {
    // 输入均已验证非负。保留精确的积，在指定节点一次性四舍五入。
    return (2n*num + den) / (2n*den);
  }
  function calculate(qty,price,w,h,rate) {
    const area = w == null ? SQ : w*h;
    const net = divideRound(area * qty * price, SQ*100n);
    const tax = divideRound(net*rate,10000n);
    const total = net+tax;
    if (total > MAX_FEN) throw Error('单行含税金额超过 16 位整数范围，请拆单');
    return {area,net,tax,total};
  }
  function upper(cents) {
    if (typeof cents !== 'bigint' || cents < 0n || cents > MAX_FEN) throw Error('金额超出大写转换范围');
    const chars = '零壹贰叁肆伍陆柒捌玖';
    const small = ['', '拾', '佰', '仟'];
    const major = ['', '万', '亿', '兆'];
    let rest = cents/100n, result = '';
    const groups = [];
    while (rest) { groups.push(Number(rest%10000n)); rest /= 10000n; }
    let between = false;
    for (let i = groups.length-1; i >= 0; i--) {
      const n = groups[i];
      if (!n) { between = true; continue; }
      if (result && (between || n < 1000)) result += '零';
      between = false;
      let part = '', pendingZero = false;
      for (let digit = 3; digit >= 0; digit--) {
        const d = Math.floor(n / 10**digit) % 10;
        if (!d) { if (part) pendingZero = true; continue; }
        if (pendingZero) part += '零';
        part += chars[d]+small[digit];
        pendingZero = false;
      }
      result += part+major[i];
    }
    result = (result || '零') + '元';
    const jiao = Number(cents/10n%10n), fen = Number(cents%10n);
    if (!jiao && !fen) return result+'整';
    if (jiao) result += chars[jiao]+'角';
    else if (groups.length) result += '零';
    if (fen) result += chars[fen]+'分';
    return result;
  }
  function normalizeUpper(value) {
    return norm(value).replace(/\s/g,'').replace(/^人民币/,'').replace(/圆/g,'元').replace(/万亿/g,'兆').replace(/正$/,'整').replace(/角整$/,'角').replace(/^零元零([壹贰叁肆伍陆柒捌玖]分)$/,'零元$1');
  }
  function text(val, max = 48) {
    const a = s(val);
    if (!a) throw Error('不能为空');
    if (a.length > max) throw Error('最多 '+max+' 个字符');
    if (/[\x00-\x1F\x7F]/.test(a)) throw Error('不能包含控制字符');
    return a;
  }
  function sum(lines) {
    return lines.reduce((a,r)=>({net:a.net+r.net,tax:a.tax+r.tax,total:a.total+r.total}), {net:0n,tax:0n,total:0n});
  }
  function spec(r) {
    return r.unit === '件' ? '按件' : [s(r.w)||'□','×',s(r.h)||'□',s(r.u)||'□'].join(' ');
  }
  function quoteFrom(line) {
    const {spot,sku,unit,w,h,u,qty,price,tax,total} = line;
    return {spot,sku,unit,w,h,u,qty,price,tax:cash(tax,false),total:cash(total,false)};
  }
  function statusLabel(sheet, i) {
    return sheetNames[sheet] + (i >= 0 ? ' 第 '+(i+1)+' 行' : '');
  }
  // 以组合编号合并原单中的重复行，金额只在组合层面归属一次，与字段告警数无关。
  function reconcile(project,lines) {
    const ledger=new Map();
    function entry(r,line=null) {
      const k=key(r);
      if(!ledger.has(k)) ledger.set(k,{
        spot:s(r.spot),sku:s(r.sku),line,indices:[],tax:0n,total:0n,
        expectedTax:line?.tax??0n,expected:line?.total??0n
      });
      return ledger.get(k);
    }
    for(const line of lines) entry(line,line);
    project.quotes.forEach((q,i)=>{
      const r=entry(q);
      r.indices.push(i);
      for (const field of ['tax','total']) {
        if (r[field]==null) continue;
        try {r[field]+=parseAmount(q[field],field);}catch{r[field]=null;}
      }
    });
    for(const r of ledger.values()) {
      r.delta=r.total===null?null:r.total-r.expected;
      r.taxDelta=r.tax===null?null:r.tax-r.expectedTax;
    }
    return ledger;
  }
  function audit(project) {
    const errors = [], issues = [], lines = [], priceMap = new Map();
    const standards = new Map(), pointNames = new Map();
    const fail = (sheet,i,field,message) => {
      errors.push({sheet,i,field,label:columns[sheet][field],where:statusLabel(sheet,i),message});
    };
    function read(sheet,i,field,fn) {
      try { return fn(); } catch (e) { fail(sheet,i,field,e.message); return null; }
    }
    const rate = read('project',-1,'rate',()=>parseTaxRate(project.rate));
    read('project',-1,'name',()=>text(project.name,80));
    if (!project.prices.length) fail('prices',-1,'sku','请先添加物料和未税单价');
    if (!project.needs.length) fail('needs',-1,'spot','请添加至少一条点位需求');
    project.prices.forEach((p,i)=>{
      const sku = read('prices',i,'sku',()=>text(p.sku,24));
      const name = read('prices',i,'name',()=>text(p.name));
      const unit = read('prices',i,'unit',()=>basis(p.unit));
      const priceInt = read('prices',i,'price',()=>parsePrice(p.price));
      if (sku == null) return;
      if (priceMap.has(sku)) fail('prices',i,'sku','编号与第 '+(priceMap.get(sku).i+1)+' 行重复');
      else priceMap.set(sku,{sku,name,unit,priceInt,price:s(p.price),i});
    });
    project.needs.forEach((r,i)=>{
      const spot = read('needs',i,'spot',()=>text(r.spot,24));
      const place = s(r.place) ? read('needs',i,'place',()=>text(r.place)) : '';
      const sku = read('needs',i,'sku',()=>text(r.sku,24));
      const qtyInt = read('needs',i,'qty',()=>parseQty(r.qty));
      if (spot && place) {
        if (pointNames.has(spot) && pointNames.get(spot)!==place) fail('needs',i,'place','同一点位编号的名称需一致');
        else pointNames.set(spot,place);
      }
      const p = priceMap.get(sku);
      if (!p) { if(sku) fail('needs',i,'sku','标准价目中没有此编号'); return; }
      const k = key(r);
      if (standards.has(k)) { fail('needs',i,'sku','与第 '+(standards.get(k).i+1)+' 行点位和物料重复，请合并数量或拆分编号'); return; }
      let wm = null, hm = null, u = '';
      if (p.unit === '㎡') {
        u = read('needs',i,'u',()=>lengthUnit(r.u));
        if (!u) return;
        wm = read('needs',i,'w',()=>parseLength(r.w,u,'宽'));
        hm = read('needs',i,'h',()=>parseLength(r.h,u,'高'));
        if (wm == null || hm == null) return;
      } else if (p.unit === '件' && (s(r.w)||s(r.h)||s(r.u))) {
        fail('needs',i,'u','按件物料不填尺寸，请清空宽、高和单位');
      }
      if (!spot || !sku || qtyInt==null || p.priceInt==null || !p.unit || rate==null) return;
      const amounts = read('needs',i,'qty',()=>calculate(qtyInt,p.priceInt,wm,hm,rate));
      if (!amounts) return;
      const line = {spot,place,sku,name:p.name,unit:p.unit,w:s(r.w),h:s(r.h),u,qty:s(r.qty),price:p.price,
        priceInt:p.priceInt,qtyInt,wm,hm,i,pi:p.i,...amounts};
      standards.set(k,line);
      lines.push(line);
    });
    const sums = sum(lines);
    if (sums.total > MAX_FEN) fail('needs',-1,'qty','总金额超过 16 位整数范围，请拆单');
    if (errors.length) return {errors,issues,lines:[],sums:null,rate,priceMap,upper:null,ok:false};
    const expectedUpper = upper(sums.total);
    const add = (kind,sheet,i,field,r,actual,expected,diff,reason,advice) => {
      const issue = {kind,sheet,i,field,label:columns[sheet][field],where:statusLabel(sheet,i),spot:s(r?.spot),sku:s(r?.sku),
        actual:s(actual)||'空白',expected:s(expected)||'空白',diff:diff||'—',reason,advice,effects:[]};
      issues.push(issue);
      return issue;
    };
    const seen = new Map();
    const signed = (v, fmt) => (v>0n?'+':'')+fmt(v);
    let taxSum = 0n, totalSum = 0n, validTax = true, validTotal = true;
    function parseMaybe(fn) { try { return fn(); } catch { return null; } }
    const enteredRate=s(project.declared.rate);
    const invoiceRate=enteredRate?parseMaybe(()=>parseTaxRate(enteredRate)):null;
    let rateIssue=null, rateTaxCount=0,rateTotalCount=0;
    if(enteredRate && invoiceRate!==rate) {
      const pct=v=>clean(v,2)+'%';
      rateIssue=add('原单税率','declared',-1,'rate',null,invoiceRate==null?enteredRate:pct(invoiceRate),pct(rate),
        invoiceRate==null?'—':signed(invoiceRate-rate,v=>clean(v,2))+' 个百分点',
        invoiceRate==null?'原单税率须在 0% 至 100% 之间，最多两位小数':'与项目核定税率不符','先确认适用税率，再逐行复核税额');
    }
    project.quotes.forEach((q,i)=>{
      const k = key(q), line = standards.get(k);
      const tax = parseMaybe(()=>parseAmount(q.tax,'税额'));
      const total = parseMaybe(()=>parseAmount(q.total,'合计'));
      if (tax == null) validTax=false; else taxSum+=tax;
      if (total == null) validTotal=false; else totalSum+=total;
      if (!line) {
        const f = !s(q.spot) || !pointNames.has(s(q.spot)) && !lines.some(x=>x.spot===s(q.spot))?'spot':'sku';
        add(!s(q.spot)||!s(q.sku)?'编号缺失':'多报','quotes',i,f,q,[s(q.spot)||'？',s(q.sku)||'？'].join(' / '),'无对应需求',total==null?'—':signed(total,cash)+' 元',
          '点位与物料组合未列入点位需求','核实编号，或移除此行');
        return;
      }
      if (seen.has(k)) {
        add('重复','quotes',i,'sku',q,'第 '+(seen.get(k)+1)+'、'+(i+1)+' 行','只保留 1 行',total==null?'—':signed(total,cash)+' 元',
          '相同点位和物料组合只能出现一次','合并前核对重复行的各项原值');
      } else seen.set(k,i);
      // 重复本身与重复行中的错填是两类问题，继续对照该行的原始字段。
      const start = issues.length, nRef = '点位需求第 '+(line.i+1)+' 行', pRef = '标准价目第 '+(line.pi+1)+' 行';
      const rowAdd = (kind,f,a,e,d,reason,action) => add(kind,'quotes',i,f,q,a,e,d,reason,action);
      function check(f,fn,correct,actual,exp,kind,unit,fmt,ref,action) {
        let x;
        try { x = fn(); }
        catch(err) { rowAdd('填报无效',f,actual,exp,'—',err.message,action);return null; }
        if (x!==correct) rowAdd(kind,f,actual,exp,signed(x-correct,fmt)+unit,ref,action);
        return x;
      }
      const unit = parseMaybe(()=>basis(q.unit));
      if (unit!==line.unit) rowAdd('计价单位','unit',q.unit,line.unit,'—',pRef+'规定按'+line.unit+'计价','改为'+line.unit);
      let wm=null, hm=null, usable=unit===line.unit;
      if (line.unit==='㎡') {
        try {
          const u = lengthUnit(q.u);
          wm=parseLength(q.w,u,'宽'); hm=parseLength(q.h,u,'高');
          if (wm!==line.wm || hm!==line.hm) {
            const d = [['宽',wm-line.wm],['高',hm-line.hm]].filter(([,v])=>v!==0n).map(([name,v])=>name+signed(v,n=>clean(n,3))+' mm').join('，');
            rowAdd('尺寸',wm!==line.wm?'w':'h',spec(q),spec(line),d,nRef+'，等值换算后逐边比对','按点位尺寸修正宽高');
          }
        } catch(e) {
          const f = !parseMaybe(()=>lengthUnit(q.u))?'u':wm==null?'w':'h';
          rowAdd('尺寸无效',f,spec(q),spec(line),'—',e.message,'补全有效尺寸与单位'); usable=false;
        }
      } else if (s(q.w)||s(q.h)||s(q.u)) {
        rowAdd('规格','u',spec({...q,unit:'㎡'}),'按件，不填尺寸','—',pRef,'清空尺寸和长度单位');
      }
      const qty=check('qty',()=>parseQty(q.qty),line.qtyInt,q.qty,line.qty,'数量',' 件',String,nRef,'按需求数量修正');
      const price=check('price',()=>parsePrice(q.price),line.priceInt,q.price,line.price,'单价',' 元',v=>clean(v,4),pRef+'，未税口径','采用标准未税单价');
      // 维度、数量或单价变化时，将由该变化完全解释的金额差归入同一条，独立填错的金额仍单列。
      const calc = usable && qty!=null && price!=null ? parseMaybe(()=>calculate(qty,price,wm,hm,rate)) : null;
      const otherTax = rateIssue && invoiceRate!=null ? divideRound(line.net*invoiceRate,10000n) : null;
      const otherRawTax = rateIssue && invoiceRate!=null && calc ? divideRound(calc.net*invoiceRate,10000n) : null;
      const cause=issues[start];
      let taxIssue=null;
      if (tax!==line.tax) {
        if (cause && calc && tax===calc.tax) cause.effects.push('税额联动 '+signed(tax-line.tax,cash)+' 元');
        else if(tax!=null && (tax===otherTax || tax===otherRawTax)) rateTaxCount++;
        else taxIssue=rowAdd('税额','tax',q.tax,cash(line.tax),tax==null?'—':signed(tax-line.tax,cash)+' 元',
          tax==null?'税额必须为非负金额，最多两位小数':cash(line.net)+' × '+clean(rate,2)+'% 后取分','按行未税金额重算税额');
      }
      if (total!==line.total) {
        if (total!=null && tax!=null && taxIssue && (total===line.net+tax || (calc&&total===calc.net+tax))) taxIssue.effects.push('合计联动 '+signed(total-line.total,cash)+' 元');
        else if (total!=null && cause && calc && (total===calc.total || (tax!=null && total===calc.net+tax))) cause.effects.push('合计联动 '+signed(total-line.total,cash)+' 元');
        else if (total!=null && otherTax!=null && (total===line.net+otherTax || (otherRawTax!=null && total===calc.net+otherRawTax))) rateTotalCount++;
        else rowAdd('合计','total',q.total,cash(line.total),total==null?'—':signed(total-line.total,cash)+' 元',
          total==null?'合计必须为非负金额，最多两位小数':cash(line.net)+' + '+cash(line.tax)+' 元','按未税金额加税额修正');
      }
    });
    if(rateIssue && (rateTaxCount||rateTotalCount)) rateIssue.effects.push('按原单税率可解释 '+rateTaxCount+' 行税额、'+rateTotalCount+' 行合计');
    for (const [k,line] of standards) if (!seen.has(k)) {
      add('漏项','needs',line.i,'sku',line,'报价中缺失',line.name+' × '+line.qty,'−'+cash(line.total)+' 元',
        '点位需求第 '+(line.i+1)+' 行未匹配报价','补录物料及金额');
    }
    const baseIssue = issues[0];
    const declared = parseMaybe(()=>parseAmount(project.declared.total,'票面合计'));
    let declaredIssue = null;
    if (declared!==sums.total) {
      if (declared!=null && baseIssue && validTotal && declared===totalSum) baseIssue.effects.push('票面合计随明细联动');
      else declaredIssue=add('票面合计','declared',-1,'total',null,project.declared.total,cash(sums.total),
        declared==null?'—':signed(declared-sums.total,cash)+' 元',declared==null?'请填写非负金额，最多两位小数':'按应算含税金额逐行相加','按核定合计修正小写');
    }
    const written = normalizeUpper(project.declared.upper);
    const upperMatches = written===expectedUpper;
    const selfMatches = declared!=null && normalizeUpper(upper(declared))===written;
    if (!upperMatches || (declared!=null && !selfMatches)) {
      if (declaredIssue && (selfMatches || upperMatches)) declaredIssue.effects.push(selfMatches?'大写随票面联动':'原单大小写不符，大写与应算一致');
      else if (baseIssue && selfMatches) baseIssue.effects.push('大写随票面联动');
      else if (!upperMatches) add('大写冲突','declared',-1,'upper',null,project.declared.upper,expectedUpper,'文字不符',
        selfMatches?'票面大小写一致，但与核算值不符':'原单大写与应算合计不符','采用核算大写并核对票面小写');
    }
    return {errors,issues,lines,sums,rate,invoiceRate,priceMap,ledger:reconcile(project,lines),upper:expectedUpper,declared,upperMatches,selfMatches,
      quoteTax: validTax ? taxSum : null, quoteTotal: validTotal ? totalSum : null,ok:issues.length===0};
  }
  function corrected(project) {
    const a = audit(project);
    if (a.errors.length) throw Error('请先修正点位、价目或税率');
    const declared={total:cash(a.sums.total,false),upper:a.upper};
    if(s(project.declared.rate)) declared.rate=clean(a.rate,2);
    return {...project,quotes:a.lines.map(quoteFrom),declared};
  }
  // 每次只处理用户点选的组合。异常税率单独核定，禁止借机覆盖其他物料。
  function repair(project,issueIndex,sync=null) {
    const a=audit(project), issue=a.issues[issueIndex];
    if (a.errors.length||!issue) throw Error('当前差异已变动，请重新核对');
    let quotes=project.quotes.slice();
    const declared={...project.declared};
    let target='', syncAvailable=false, syncDefault=false, changes=[];
    if(issue.sheet==='declared') {
      if(issue.field==='rate') {
        target='修正原单税率';
        declared.rate=clean(a.rate,2);
        changes=['只更新票面税率，原单中的行税额和合计保留，随后逐行复核。'];
      } else {
        target='修正票面大小写';
        declared.total=cash(a.sums.total,false);declared.upper=a.upper;
        changes=['用核定金额及大写更新票面，保留所有报价行。'];
      }
    } else {
      const item=a.ledger.get(key(issue));
      if(!item) throw Error('请重新核对后再选择差异');
      if(item.line) {
        const first=item.indices[0];
        if(first==null) {
          if(quotes.length>=MAX_ROWS) throw Error('已达 '+MAX_ROWS+' 行，请先处理多报或重复行');
          quotes.push(quoteFrom(item.line));target='补录漏项';
          changes=['在原单末尾新增 1 行，使用点位规格、标准单价和核定税额。'];
        } else {
          target=item.indices.length>1?'合并并修正重复行':'修正本项报价';
          changes=['用清单核定的整行替换原单第 '+(first+1)+' 行，包含规格、数量、单价、税额与合计。'];
          quotes[first]=quoteFrom(item.line);
          if(item.indices.length>1) {
            const remove=new Set(item.indices.slice(1));
            quotes=quotes.filter((_,i)=>!remove.has(i));
            changes.push('同时移除这个组合的 '+remove.size+' 条重复报价。');
          }
        }
      } else {
        target='移除未匹配行';
        changes=['将移除原单第 '+(issue.i+1)+' 行。如果只是编号错填，请取消并定位到原单更正。'];
        quotes.splice(issue.i,1);
      }
      const subtotal=audit({...project,quotes,declared}).quoteTotal;
      syncAvailable=subtotal!=null && subtotal<=MAX_FEN;
      syncDefault=syncAvailable && a.declared!=null && a.declared===a.quoteTotal && a.selfMatches;
      if((sync??syncDefault)&&syncAvailable) {
        declared.total=cash(subtotal,false);declared.upper=upper(subtotal);
      }
    }
    return {project:{...project,quotes,declared},target,changes,syncAvailable,syncDefault};
  }
  return {MAX_ROWS,audit,corrected,repair,quoteFrom,columns,sheetNames,decimal,clean,cash,upper,normalizeUpper,spec,basis,lengthUnit,convertLength,parsePrice,parseTaxRate,parseAmount,parseLength,parseQty,calculate,key};
});
