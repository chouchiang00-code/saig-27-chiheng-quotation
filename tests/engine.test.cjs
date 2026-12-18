'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const E=require('../engine.js'),S=require('../samples.js'),F=require('../files.js');
const copy=obj=>JSON.parse(JSON.stringify(obj));
const kinds=d=>E.audit(d).issues.map(x=>x.kind).sort();
test('重复行即使单独错填价格或税额，也能定位，交换行序仍然命中',()=>{
  for(const reversed of [false,true]) {
    const d=copy(S.board);
    d.quotes.push({...d.quotes[0],price:'55.5',tax:'999'});
    if(reversed)d.quotes.reverse();
    const a=E.audit(d);
    assert.deepEqual(kinds(d),['重复','单价','税额'].sort());
    for(const item of a.issues.filter(x=>x.kind!=='重复')) assert.equal(item.i,reversed?0:1);
    assert.equal(a.quoteTotal-a.sums.total,63600n);
    assert.equal(a.ledger.size,1);
    assert.equal([...a.ledger.values()][0].delta,63600n);
    assert.equal([...a.ledger.values()][0].taxDelta,99900n);
  }
});
test('每组点位和物料只归属一次含税差额，所有差额与原单减应算相等',()=>{
  const a=E.audit(S.review), rows=[...a.ledger.values()];
  assert.equal(rows.length,8);
  assert.equal(rows.reduce((sum,r)=>sum+r.delta,0n),187128n);
  assert.equal(rows.reduce((sum,r)=>sum+r.taxDelta,0n),a.quoteTax-a.sums.tax);
  assert.deepEqual(rows.filter(r=>r.delta).map(r=>r.delta),[-71232n,7288n,11872n,238500n,700n]);
  const ledger=F.ledgerRows(a);
  assert.equal(ledger.length,10);assert.equal(ledger.at(-1).at(-1),'1871.28');
  const bad=copy(S.review);
  bad.quotes[0].total=''; bad.quotes[0].tax='n/a';
  assert.equal(F.ledgerRows(E.audit(bad)).at(-1).at(-1),'无法计算');
  assert.equal(E.audit(bad).quoteTax,null);
});
test('原单税率独立核对，错率带来的税额和合计归并，其他独立错填仍定位',()=>{
  const d=copy(S.board);
  d.declared={total:'678.00',upper:'陆佰柒拾捌元整',rate:'13%'};
  Object.assign(d.quotes[0],{tax:'78',total:'678'});
  const a=E.audit(d);
  assert.deepEqual(kinds(d),['原单税率']);assert.equal(a.issues[0].diff,'+7 个百分点');
  assert.equal(a.ledger.values().next().value.delta,4200n);
  const fixed=E.corrected(d);
  assert.equal(fixed.declared.rate,'6');assert.ok(E.audit(fixed).ok);
  assert.deepEqual(F.parseSheet(F.exportSheet(d,'declared')).rows,d.declared);
  assert.deepEqual(F.parseProject(F.projectJSON(d)).data,d);
  d.quotes[0].tax='81';assert.deepEqual(kinds(d),['原单税率','税额'].sort());
  d.quotes[0].total='603';assert.deepEqual(kinds(d),['原单税率','税额','合计','票面合计'].sort());
  for(const v of ['-1','100.01','1e3']) {
    const b=copy(S.board);b.declared.rate=v;
    assert.deepEqual(kinds(b),['原单税率']);
  }
});
test('逐项确认不修改原数据，修正五次后与正确单等值，取消同步保留票面',()=>{
  const d=copy(S.review);
  let current=d;
  for(let n=5;n>0;n--){
    const a=E.audit(current);assert.equal(a.issues.length,n);
    const update=E.repair(current,0);assert.ok(update.syncDefault);
    assert.notEqual(update.project,current);
    current=update.project;
  }
  assert.equal(E.audit(current).ok,true);assert.equal(current.declared.total,'10583.62');
  assert.deepEqual(d,S.review);
  assert.deepEqual(E.repair(d,0,false).project.declared,d.declared);
  const extra=copy(S.board);extra.quotes.push({...extra.quotes[0],spot:'其他'});
  const kept=E.repair(extra,0);
  assert.equal(kept.syncDefault,false);assert.deepEqual(kept.project,S.board);
  const bill=copy(S.board);bill.declared.upper='陆佰元整';
  assert.deepEqual(E.repair(bill,0).project,S.board);
  const older=copy(S.board);older.declared.rate='13';
  assert.equal(E.repair(older,0).project.declared.rate,'6');
  assert.throws(()=>E.repair(S.blank,0));
});
test('原单大额 JSON 数字不因浮点取整而静默改变，旧式两列汇总表仍可导入',()=>{
  const raw=JSON.stringify(S.board).replaceAll('"636.00"','9876543210123456.43');
  try{
    const d=F.parseProject(raw).data;
    assert.equal(d.declared.total,'9876543210123456.43');
    assert.equal(E.audit(d).declared,987654321012345643n);
  }catch(err){assert.match(err.message,/不支持精确读取/);}
  assert.deepEqual(F.parseSheet('票面合计,人民币大写\n636.00,陆佰叁拾陆元整').rows,S.board.declared);
});
test('不同字段独立混入漏项、重复、计价单位、单价和大写五处',()=>{
  const d=copy(S.correct);
  d.quotes.reverse(); d.quotes.shift();
  d.quotes.push({...d.quotes[0]});
  d.quotes[1].unit='㎡';d.quotes[4].price='99.3456';
  d.declared.upper='修改的原单';
  assert.deepEqual(kinds(d),['漏项','重复','计价单位','单价','大写冲突'].sort());
  assert.ok(E.audit(E.corrected(d)).ok);
});
const sums=(data,net,tax,total,upper)=>{
  const result=E.audit(data);
  assert.deepEqual(result.errors,[]);
  assert.deepEqual(result.sums,{net,tax,total});
  assert.equal(result.upper,upper);
  assert.equal(result.ok,true);
};
test('展板 2 × 3 × 2 × 50，米与毫米等值，税率 6%',()=>{
  const d=copy(S.board);
  sums(d,60000n,3600n,63600n,'陆佰叁拾陆元整');
  Object.assign(d.needs[0],{w:'2000',h:'3000',u:'mm'});
  sums(d,60000n,3600n,63600n,'陆佰叁拾陆元整');
  assert.equal(E.convertLength('1.23456','m','mm'),'1234.56');
  assert.equal(E.convertLength('1234.560','mm','m'),'1.23456');
});
test('同一点位不同物料、按件与按面积、删除报价行仍可发现漏项',()=>{
  const d=copy(S.combined);
  sums(d,66000n,3960n,69960n,'陆佰玖拾玖元陆角');
  d.quotes.pop();
  const a=E.audit(d);
  assert.deepEqual(kinds(d),['漏项']);assert.equal(a.issues[0].sku,'P02');assert.equal(a.issues[0].diff,'−254.40 元');
  assert.equal(a.sums.total,69960n);assert.equal(a.quoteTotal,44520n);
});
test('含错样例独立五根因，原单不变，修正后通过',()=>{
  const d=copy(S.review);
  const a=E.audit(d);
  assert.deepEqual(kinds(d),['漏项','重复','尺寸','单价','税额'].sort());
  assert.deepEqual(a.sums,{net:998454n,tax:59908n,total:1058362n});
  assert.equal(a.quoteTotal,1245490n);assert.equal(a.declared-a.sums.total,187128n);
  for(const x of a.issues) for(const k of ['actual','expected','where','label','reason','advice','diff']) assert.ok(x[k]);
  const fixed=E.corrected(d);
  assert.deepEqual(d,S.review);
  sums(fixed,998454n,59908n,1058362n,'壹万零伍佰捌拾叁元陆角贰分');
  sums(S.correct,998454n,59908n,1058362n,'壹万零伍佰捌拾叁元陆角贰分');
});
test('独立注入五错与打乱顺序，核对依据不跟随行号',()=>{
  const d=copy(S.correct);d.prices.reverse();d.needs.reverse();d.quotes.reverse();
  assert.ok(E.audit(d).ok);
  d.quotes.shift(); // C02 / M06
  d.quotes.push(copy(d.quotes[0])); // C01 / M03
  d.quotes[2].w='7.9'; // B01 / M04
  d.quotes[3].price='90'; // B01 / M01
  d.quotes[4].tax='99.01'; // A02 / M03
  for(let i=0;i<d.quotes.length;i++) {
    d.quotes.unshift(d.quotes.pop());
    const a=E.audit(d);
    const found=a.issues.map(x=>[x.kind,x.spot,x.sku].join('/')).sort();
    assert.deepEqual(found,['漏项/C02/M06','重复/C01/M03','尺寸/B01/M04','单价/B01/M01','税额/A02/M03'].sort());
    for(const x of a.issues){const row=d[x.sheet][x.i];assert.equal(row.spot,x.spot);assert.equal(row.sku,x.sku);}
  }
});
test('等面积不同宽高仍定位规格错误',()=>{
  const d=copy(S.board);
  Object.assign(d.quotes[0],{w:'3',h:'2'});assert.deepEqual(kinds(d),['尺寸']);
  assert.equal(E.audit(d).issues[0].diff,'宽+1000 mm，高-1000 mm');
});
test('原始报价逐一改动数量、价格、单位、税额、合计或大写均能定位',()=>{
  for(const [k,v,kind] of [['qty','3','数量'],['price','49.9999','单价'],['unit','张','计价单位'],['tax','6.10','税额'],['total','626','合计'],['u','cm','尺寸无效']]){
    const d=copy(S.board);d.quotes[0][k]=v;assert.deepEqual(kinds(d),[kind]);
    assert.equal(E.audit(d).issues[0].field,k);
  }
  const d=copy(S.board);d.declared.upper='伍佰元整';assert.deepEqual(kinds(d),['大写冲突']);
  d.declared.upper='人民币 陆佰叁拾陆圆正';assert.ok(E.audit(d).ok);
  d.declared.total='635';assert.deepEqual(kinds(d),['票面合计']);assert.equal(E.audit(d).selfMatches,false);
  d.declared.upper='陆佰叁拾伍元整';assert.deepEqual(kinds(d),['票面合计']);assert.equal(E.audit(d).selfMatches,true);
});
test('原始合计联动归并，独立异常额不吞掉',()=>{
  const d=copy(S.board);
  Object.assign(d.quotes[0],{qty:'1',tax:'18',total:'318'});
  d.declared={total:'318',upper:'叁佰壹拾捌元整'};
  assert.deepEqual(kinds(d),['数量']);
  d.quotes[0].tax='30';d.quotes[0].total='333';d.declared={...S.board.declared};
  assert.deepEqual(kinds(d),['数量','税额','合计'].sort());
});
test('先逐行取分再求和，税额按已取分金额计算',()=>{
  const d=copy(S.combined);
  d.rate='10';d.prices.forEach(p=>{p.unit='件';p.price='0.045';});
  d.needs.forEach(n=>Object.assign(n,{qty:'1',w:'',h:'',u:''}));
  const fixed=E.corrected(d);
  // 0.045 元 × 1 → 0.05 元，0.05 元 × 10% → 0.01 元。两行应为 0.12 元。
  sums(fixed,10n,2n,12n,'零元壹角贰分');
  d.prices.forEach(p=>p.price='0');sums(E.corrected(d),0n,0n,0n,'零元整');
});
test('大写金额的零、角分、连续零、零点、跨万、跨亿与上限',()=>{
  for (const [fen,text] of [
    [0n,'零元整'],[1n,'零元壹分'],[10n,'零元壹角'],[101n,'壹元零壹分'],[1001n,'壹拾元零壹分'],[1000000n,'壹万元整'],
    [1000001n,'壹万元零壹分'],[1000100n,'壹万零壹元整'],[1001000n,'壹万零壹拾元整'],[10010001n,'壹拾万零壹佰元零壹分'],
    [10000000000n,'壹亿元整'],[10000000101n,'壹亿零壹元零壹分'],[10001000201n,'壹亿零壹万零贰元零壹分'],
    [10000100000n,'壹亿零壹仟元整'],[10001000000n,'壹亿零壹万元整'],[100000000000000n,'壹兆元整']
  ]) assert.equal(E.upper(fen),text);
  assert.throws(()=>E.upper(-1n));assert.throws(()=>E.upper(1000000000000000000n));
  assert.equal(E.cash(999999999999999999n),'9,999,999,999,999,999.99');
});
test('缺失、负数、精度越界、无效单位、重复依据均不出假零',()=>{
  for(const [t,k,v] of [['prices','price',''],['prices','price','-1'],['prices','price','0.00001'],['prices','unit','张'],
    ['needs','qty',''],['needs','qty','1.1'],['needs','qty','0'],['needs','w','-1'],['needs','h','0'],['needs','u','cm'],
    ['needs','w','1e3'],['needs','w','3.1234567'],['needs','sku','N/A'],['needs','spot','']]) {
    const d=copy(S.board);d[t][0][k]=v;
    const result=E.audit(d);assert.ok(result.errors.length);assert.equal(result.sums,null);assert.throws(()=>E.corrected(d));
  }
  for(const rate of ['','-1','100.01','6.001','1e2','abc']){const d={...S.board,rate};assert.equal(E.audit(d).sums,null);}
  for(const t of ['prices','needs']){const d=copy(S.board);d[t].push(d[t][0]);assert.equal(E.audit(d).sums,null);}
  assert.equal(E.audit(S.blank).sums,null);
  const huge=copy(S.board);huge.needs[0].w=huge.needs[0].h='10000';huge.needs[0].qty='999999';huge.prices[0].price='99999999';
  assert.equal(E.audit(huge).sums,null);
});
test('零税率、100% 税率及满精度小数',()=>{
  for(const [r,t] of [['0',0n],['100',60000n],['6.25%',3750n]]){
    const d=copy(S.board);d.rate=r;const a=E.audit(d);assert.equal(a.sums.tax,t);assert.equal(a.sums.total,t+60000n);
  }
  assert.equal(E.parseAmount('1,234.56'),123456n);assert.throws(()=>E.parseAmount('1,2,34.56'));
});
test('CSV、JSON 与快照往返，分隔符和公式前缀按文本处理',()=>{
  const d=copy(S.review);
  d.prices[0].name='=4+1';d.prices[1].name='折叠,架 "A"';d.needs[1].place='@位置';
  for(const t of ['prices','needs','quotes','declared']) {
    const csv=F.exportSheet(d,t),loaded=F.parseSheet(csv);
    assert.equal(loaded.sheet,t);assert.deepEqual(loaded.rows,d[t]);
    if(t==='prices')assert.ok(csv.includes("'=4+1"));
  }
  const file=F.parseProject(F.projectJSON(S.correct,S.review));assert.deepEqual(file.data,S.correct);assert.deepEqual(file.before,S.review);
  assert.throws(()=>F.parseProject('{'));assert.throws(()=>F.parseSheet('未知表头,测试\n1,2'));
  assert.throws(()=>F.parseSheet('物料编号,物料名称,计价单位,未税单价\nA,"中文,件,1'));
  const huge=copy(S.board);huge.prices=Array(501).fill(S.board.prices[0]);assert.throws(()=>F.validate(huge));
});
test('输出 HTML 转义外部输入，并含审计前后状态',()=>{
  const d=copy(S.correct);d.name='<img src=x onerror=alert(1)>';
  const bill=F.report(d,'quote');
  assert.ok(!bill.includes('<img src=x'));assert.ok(bill.includes('&lt;img'));assert.ok(bill.includes('壹万零伍佰捌拾叁元陆角贰分'));
  const diff=F.report(d,'review',S.review);
  assert.ok(diff.includes('修正前差异 · 5 处'));assert.ok(diff.includes('当前复核结果 · 0 处'));
  assert.throws(()=>F.report(S.blank));
});
test('可选回环仅提供必要静态资源，拒绝上传，占用时自动换端口',async()=>{
  const {start}=require('../local.cjs'),{once}=require('node:events');
  const server=start(0);let other;
  try {
    await once(server,'listening');
    const url='http://127.0.0.1:'+server.address().port+'/';
    const html=await fetch(url);assert.equal(html.status,200);assert.match(await html.text(),/尺衡/);
    for(const resource of ['style.css','mark.svg','engine.js','samples.js','files.js','icons.js','sample.xlsx','vendor/jszip.min.js','app.js','workbook.js']) {
      const r=await fetch(url+resource,{method:'HEAD'});assert.equal(r.status,200);
    }
    assert.equal((await fetch(url+'tests/browsers.cjs')).status,404);
    assert.equal((await fetch(url+'sample.xlsx',{method:'POST'})).status,405);
    other=start(server.address().port);
    await new Promise(resolve=>other.once('listening',resolve));
    assert.notEqual(other.address().port,server.address().port);
  } finally {server.close();other?.close();}
});
