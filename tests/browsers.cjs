/* 可选的离线浏览器回归。运行 node tests/browsers.cjs 需要 Playwright 和本机 Chrome。 */
'use strict';
const assert = require('node:assert/strict');
const {chromium}=require('playwright');
const path=require('node:path'),fs=require('node:fs');
const {pathToFileURL}=require('node:url');
const base=path.resolve(__dirname,'..');
const F=require('../files.js'), S=require('../samples.js');
const tmp=process.env.CHI_QA||path.join(base,'test-output');
fs.mkdirSync(tmp,{recursive:true});process.env.TEMP=process.env.TMP=tmp;
const pageErrors=[], foreign=[];
let n=0, browserUI=0;
async function test(name,fn){await fn();console.log('PASS '+ ++n+'  '+name);}
(async()=>{
 const browser=await chromium.launch({channel:process.env.CHI_BROWSER||'chrome',headless:true,args:['--disable-background-networking','--no-first-run','--disable-default-apps']});
 console.log('Browser '+browser.version()+'  Node '+process.version);
 try {
 const context=await browser.newContext({viewport:{width:1366,height:820},offline:true,acceptDownloads:true});
 context.on('request',r=>{
   const scheme=new URL(r.url()).protocol;
   if(['file:','blob:'].includes(scheme)) return;
   if(['edge:','chrome:'].includes(scheme)) {browserUI++;return;}
   foreign.push(r.url());
 });
 const page=await context.newPage();
 page.setDefaultTimeout(11000);
 page.on('pageerror',err=>pageErrors.push(String(err)));
 page.on('console',m=>{if (m.type()==='error') pageErrors.push(m.text());});
 page.on('dialog',async dlg=>await dlg.accept());
 const entry=pathToFileURL(path.join(base,'index.html')).href;
 const reset=async()=>{await page.goto('about:blank');await page.goto(entry);};
 const q=(s)=>page.locator(s).first();
 const action=(act)=>'[data-action="'+act+'"]';
 const click=(s)=>q(s).click();
 const run=act=>click(action(act));
 const tab=k=>click('nav [data-tab="'+k+'"]');
 const cell=(sheet,i,field)=>q('[data-sheet="'+sheet+'"][data-i="'+i+'"][data-field="'+field+'"]');
 const read=sel=>q(sel).innerText();
 const has=async(sel,text)=>{const raw=await read(sel);assert.ok(raw.replace(/\s/g,'').includes(text.replace(/\s/g,'')),'缺少 '+text+' at '+sel+' '+raw.slice(0,250));};
 const choose=async k=>{await run('samples');await click('[data-kind="'+k+'"]');if(await q('dialog[open] [data-action=confirm]').count()) await run('confirm');};
 const grab=async(type)=>{
   await run('export');
   const [d]=await Promise.all([page.waitForEvent('download'),click('dialog[open] [data-type="'+type+'"]')]);
   const file=path.join(tmp,d.suggestedFilename());await d.saveAs(file);assert.equal(await d.failure(),null);return file;
 };
 const readIn=async(name,content)=>{
   await run('import');await page.locator('#file').setInputFiles({name,mimeType:'text/plain',buffer:Buffer.from(content)});
 };
 await test('从空白开始，按件 3 × 9.995，生成按钮随校验状态双向切换',async()=>{
   await reset();await run('blank');
   const disabled=async expected=>assert.equal(await q(action('generate')).isDisabled(),expected);
   await disabled(true);await click('[data-action="add"][data-sheet="prices"]');
   await cell('prices',0,'sku').fill('HV1');await cell('prices',0,'name').fill('独立手牌');
   await cell('prices',0,'unit').selectOption('件');await cell('prices',0,'price').fill('9.995');
   await click('[data-action="add"][data-sheet="needs"]');await cell('needs',0,'spot').fill('Q11');await cell('needs',0,'qty').fill('3');
   await disabled(false);await has('.total','31.79');
   await cell('needs',0,'qty').fill('-1');await disabled(true);await has('#warnings','不能为负数');
   await cell('needs',0,'qty').fill('3');await disabled(false);
   await cell('prices',0,'price').fill('');await disabled(true);
   await cell('prices',0,'price').fill('9.995');await disabled(false);
   await run('generate');await run('confirm');await has('.success','核对通过');await has('.caps','叁拾壹元柒角玖分');
 });
 await test('五处错漏、原值定位、取消、确认重建、修正前记录与恢复',async()=>{
   await reset();await run('check');assert.equal(await page.locator('.issues tbody tr').count(),5);
   for (const kind of ['漏项','重复','尺寸','单价','税额']) await has('.issues',kind);
   const orig=await grab('json');
   await click('tr:has-text("尺寸") button[data-action="locate"]');assert.equal(await cell('quotes',1,'w').inputValue(),'3500');
   assert.equal(await cell('quotes',1,'w').evaluate(e=>e===document.activeElement),true);
   await run('check');await run('generate');await click('.modal-footer button[data-action=cancel]');await has('.heading','5 处差异');
   const raw=JSON.parse(fs.readFileSync(orig,'utf8')).data;assert.deepEqual(raw,S.review);
   await run('generate');await run('confirm');await has('.success','核对通过');await has('.proof','12,454.90');
   await run('history');assert.equal(await page.locator('.history .issues tbody tr').count(),5);
   const saved=await grab('json');const record=F.parseProject(fs.readFileSync(saved,'utf8'));
   assert.deepEqual(record.before,S.review);assert.equal(record.data.declared.total,'10583.62');
   await run('restore-before');await run('confirm');await has('.heading','5 处差异');
   await run('undo');await has('.success','核对通过');
 });
 await test('印刷文件实际下载、重新打开和本地打印',async()=>{
   for(const k of ['quote','review']){
     const file=await grab(k);
     const report=await context.newPage();
     await report.goto(pathToFileURL(file).href);
     const txt=await report.locator('body').innerText();
     assert.ok(txt.includes('10,583.62'));assert.ok(txt.includes('壹万零伍佰捌拾叁元陆角贰分'));
     if(k==='review') {assert.ok(txt.includes('修正前差异 · 5 处'));assert.ok(txt.includes('当前复核结果 · 0 处'));}
     else assert.equal(await report.locator('tbody tr').count(),8);
     const result=await report.pdf({path:path.join(tmp,k+'.pdf'),preferCSSPageSize:true,printBackground:true});
     assert.ok(result.length>15000);await report.close();
   }
 });
 await test('算例一，米转毫米等值换算，改税率，拒绝异常值',async()=>{
   await reset();await choose('board');await has('.total','636.00');await has('.caps','陆佰叁拾陆元整');
   await tab('basis');await cell('needs',0,'u').selectOption('mm');
   assert.equal(await cell('needs',0,'w').inputValue(),'2000');assert.equal(await cell('needs',0,'h').inputValue(),'3000');
   await has('.total','636.00');await run('check');await has('.success','核对通过');
   await run('settings');await q('#rate').fill('101');await run('confirm');await has('#dialog-error','不能超过');
   await q('#rate').fill('13');await run('confirm');await has('.total','678.00');
   await tab('quotes');assert.equal(await cell('quotes',0,'tax').inputValue(),'36.00');
 });
 await test('算例二，同一点位双物料，删支架、撤销、篡改大写',async()=>{
   await reset();await choose('combined');await has('.total','699.60');await has('.math','39.60');
   await tab('quotes');await click('[data-action=delete][data-i="1"]');await run('check');await has('.issues','漏项');await has('.issues','支架');
   await run('undo');await run('check');await has('.success','核对通过');
   await tab('quotes');await cell('declared',-1,'upper').fill('陆佰玖拾玖元整');await has('#live-compare','原单大小写不符');
   await run('check');await has('.issues','大写冲突');assert.equal(await page.locator('.issues tbody tr').count(),1);
 });
 await test('正确单不误报，单价、数量、尺寸和重复行可直接修改',async()=>{
   await reset();await choose('correct');await run('check');await has('.success','核对通过');
   await tab('quotes');await cell('quotes',0,'price').fill('100.00');await cell('quotes',1,'qty').fill('5');
   await cell('quotes',2,'w').fill('3500');await cell('quotes',3,'tax').fill('199');
   await click('[data-action=copy][data-i="4"]');await run('check');
   assert.equal(await page.locator('.issues tbody tr').count(),5);
   for (const k of ['单价','数量','尺寸','税额','重复']) await has('.issues',k);
 });
 await test('本地 JSON 换单、错误恢复、CSV 回导、粘贴 TSV',async()=>{
   await reset();await readIn('new.json','{bad123');await q('#dialog-error:not(:empty)').waitFor();await has('#dialog-error','JSON');
   await q('#file').setInputFiles({name:'new.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({...S.board,name:'手工换单'}))});
   await run('confirm');await has('#name','手工换单');
   const file=await grab('prices');const csv=fs.readFileSync(file,'utf8').replace('"50"','"55"');
   await readIn('standard.csv',csv);await run('confirm');await has('.total','699.60');
   await run('import');await q('#paste').fill('物料编号\t物料名称\t计价单位\t未税单价\nP01\t新展板\t平方米\t60');
   await run('paste');await run('confirm');await has('.total','763.20');
   await run('samples');await click('[data-kind=board]');await has('#modal','未导出的修改');await run('confirm');
   await has('.total','636.00');await run('undo');await has('.total','763.20');
 });
 await test('XLSX 四表离线换单、无错校验与手改价格复核',async()=>{
   await reset();await run('import');
   const [dl]=await Promise.all([page.waitForEvent('download'),click('.excel-help a')]);
   const sample=path.join(tmp,'换单示例.xlsx');await dl.saveAs(sample);assert.equal(await dl.failure(),null);
   assert.deepEqual(fs.readFileSync(sample),fs.readFileSync(path.join(base,'sample.xlsx')));
   await q('#file').setInputFiles(sample);
   await page.waitForFunction(()=>document.querySelector('#dialog-error')?.textContent||document.querySelector('dialog [data-action=confirm]'));
   assert.equal(await read('#dialog-error'),'');
   await run('confirm');await has('.total','10,583.62');await run('check');await has('.success','核对通过');
   await tab('basis');await cell('prices',0,'price').fill('86');
   await has('.total','10,628.56');await run('check');await has('.issues','单价');
   await run('import');await q('#file').setInputFiles({name:'坏文件.xlsx',mimeType:'application/octet-stream',buffer:Buffer.from('not a workbook')});
   await q('#dialog-error:not(:empty)').waitFor();await has('#dialog-error','无法读取 XLSX');await run('cancel');
   await has('.total','10,628.56');
 });
 await test('180 行独立长单，按件合计、反向排列、打印分页',async()=>{
   await reset();
   const data={name:'长单复验手牌',rate:'6',prices:[{sku:'H1',name:'手牌',unit:'件',price:'12.34'}],needs:[],quotes:[],declared:{total:'4708.80',upper:'肆仟柒佰零捌元捌角'}};
   for(let i=1;i<=180;i++){
     const row={spot:'X'+String(i).padStart(3,'0'),sku:'H1',w:'',h:'',u:'',qty:'2'};
     data.needs.push({...row,place:'展区'+i});
     data.quotes.unshift({...row,unit:'件',price:'12.34',tax:'1.48',total:'26.16'});
   }
   await readIn('long.json',JSON.stringify(data));await run('confirm');await has('.total','4,708.80');await run('check');await has('.success','核对通过');
   const file=await grab('quote');const printPage=await context.newPage();await printPage.goto(pathToFileURL(file).href);
   assert.equal(await printPage.locator('tbody tr').count(),180);
   await printPage.pdf({path:path.join(tmp,'long.pdf'),preferCSSPageSize:true,printBackground:true});await printPage.close();
 });
 await test('搜索、展开、长中文和桌面 / 移动布局',async()=>{
   await reset();await q('#search').fill('A02');assert.equal(await page.locator('.detail-row').count(),1);
   await q('#search').fill('无匹配');await has('.empty','没有匹配');await run('clear');
   await run('expand');assert.equal(await page.locator('.formula').count(),8);await run('expand');assert.equal(await page.locator('.formula').count(),0);
   await run('settings');await q('#project-name').fill('临时大型搭建项目'.repeat(7));await run('confirm');
   for (const width of [1440,1280,960,768,390,360]){
     await page.setViewportSize({width,height:844});
     for (const name of ['detail','quotes','basis','review']) {
       await tab(name);
       const w=await page.evaluate(()=>document.documentElement.scrollWidth);
       assert.ok(w<=width,'挂出窗口 '+name+' '+width+' '+w);
       if(width<=390) {
         const good=await page.evaluate(()=>[...document.querySelectorAll('.table-scroll')].every(t=>t.scrollWidth<=t.clientWidth+1)&&[...document.querySelectorAll('td .cell')].every(el=>el.clientWidth>60));
         assert.ok(good,'窄屏列宽异常 '+name);
       }
     }
   }
   await run('generate');await run('confirm');await has('.success','核对通过');
   await run('export');await has('.modal-body','保存项目');await run('cancel');
 });
 await test('逐项确认、取消与撤销，五次处理后仍保留首次原单，导出回导恢复',async()=>{
   await page.setViewportSize({width:1366,height:800});await reset();await run('check');
   await click('.ledger summary');await has('.foot-row','+1,871.28');
   assert.equal(await page.locator('.ledger-table tbody tr').count(),9);
   const ledger=fs.readFileSync(await grab('ledgercsv'),'utf8');
   assert.ok(ledger.includes('"-712.32"') && ledger.includes('"1871.28"'));
   await run('repair');await has('#modal','标准价目第 3 行');await has('#fix-result','5 → 4 处');
   assert.ok(await q('#sync-total').isChecked());
   await q('#sync-total').uncheck();await has('#fix-result','12,454.90');
   await run('cancel');await has('.heading','5 处差异');await run('repair');await run('confirm');
   await has('.heading','4 处差异');await has('.comparison','12,382.02');await run('undo');
   await has('.heading','5 处差异');
   for(let n=5;n>=1;n--) {
     await run('repair');await has('#fix-result',n+' → '+(n-1)+' 处');await run('confirm');
   }
   await has('.success','核对通过');await has('.proof','12,454.90');await has('.proof','10,583.62');
   const original=await grab('json');const raw=fs.readFileSync(original,'utf8');
   assert.deepEqual(F.parseProject(raw).before,S.review);
   await reset();await readIn('再导入.json',raw);await run('confirm');await run('check');await run('history');
   await has('.history','共 5 处差异');await run('restore-before');await run('confirm');await has('.heading','5 处差异');
 });
 await test('票面税率与项目分开输入，联动只计一次，独立错填税额另报',async()=>{
   await reset();await choose('board');await tab('quotes');
   await cell('declared',-1,'rate').fill('13%');await cell('declared',-1,'total').fill('678');
   await cell('declared',-1,'upper').fill('陆佰柒拾捌元整');
   await cell('quotes',0,'tax').fill('78');await cell('quotes',0,'total').fill('678');
   await run('check');await has('.heading','1 处差异');await has('.issues','原单税率');await has('.issues','+7 个百分点');
   await click('.issues details summary');await has('.issues','可解释 1 行税额、1 行合计');
   await run('locate');assert.ok(await cell('declared',-1,'rate').evaluate(e=>e===document.activeElement));
   await cell('quotes',0,'tax').fill('79');await run('check');await has('.heading','2 处差异');
   await run('generate');await run('confirm');await has('.success','核对通过');await tab('quotes');
   assert.equal(await cell('declared',-1,'rate').inputValue(),'6');assert.equal(await cell('quotes',0,'tax').inputValue(),'36.00');
 });
 await test('窄屏处理异价重复行和漏项，预览合并范围及不随动票面',async()=>{
   await page.setViewportSize({width:390,height:844});await reset();await choose('combined');await tab('quotes');
   await click('[data-action=delete][data-i="1"]');await click('[data-action=copy][data-i="0"]');
   await cell('quotes',1,'price').fill('33');await run('check');await has('.heading','3 处差异');
   await click('.issues tr:has-text("重复") [data-action=repair]');
   await has('#modal','同时移除这个组合的 1 条重复报价');assert.equal(await q('#sync-total').isChecked(),false);
   assert.ok(await q('#modal').evaluate(e=>e.scrollWidth<=e.clientWidth+1));
   await run('confirm');await has('.heading','1 处差异');await run('repair');await has('#modal','补录漏项');
   await run('confirm');await has('.success','核对通过');
   await click('.ledger summary');
   assert.ok(await q('.ledger').evaluate(e=>e.scrollWidth<=e.clientWidth+1));
 });
 await test('超大金额 JSON 原单保留分位，原单缺税额不计零，展示无效明细提示',async()=>{
   await page.setViewportSize({width:1280,height:780});await reset();
   const raw=JSON.stringify(S.board).replaceAll('"636.00"','9876543210123456.43');
   await readIn('数值型大额.json',raw);await run('confirm');await has('.comparison','9,876,543,210,123,456.43');
   await tab('quotes');assert.equal(await cell('quotes',0,'total').inputValue(),'9876543210123456.43');
   await cell('quotes',0,'tax').fill('');await run('check');await has('.issues','税额必须为非负金额');
   await click('.ledger summary');await has('.foot-row','—');
   const csv=fs.readFileSync(await grab('ledgercsv'),'utf8');assert.ok(csv.includes('无法计算'));
 });
 await test('票面净差与明细正负分开显示，排序后仍按原始组合处理',async()=>{
   await reset();await has('.net-value','+¥1,871.28');await has('.relative','17.68%');
   await has('.legend','+2,583.60');await has('.legend','-712.32');
   await run('ledger');assert.equal(await q('.ledger').evaluate(e=>e.open),true);
   await click('.impact-sort');await has('.issues tbody tr','重复');
   await run('repair');await has('#modal','B02 / M05');await run('confirm');
   await has('.net-value','−¥513.72');await has('.heading','票面已调减 2,385.00 元');
   await has('.issues tbody tr','漏项');await click('.impact-sort');await has('.issues tbody tr','尺寸');
   await tab('quotes');await cell('declared',-1,'total').fill('8000.00');
   await has('.mismatch','票面与明细不符');await has('.net-value','−¥2,583.62');
   await has('.legend','+198.60');await has('.legend','-712.32');
   await cell('quotes',0,'total').fill('');await has('.line-state','明细金额待修正');
   assert.equal(await page.locator('.segments').count(),0);
 });
 await test('多字段同一组合不重复计入，四语手机排序与定位',async()=>{
   await reset();await tab('quotes');await cell('quotes',1,'qty').fill('9');await run('check');
   await has('.issues','已计入同组');await has('.legend','+2,583.60');
   assert.equal(await page.locator('.issues .impact').count(),5);
   for(const code of ['en','ja','zh-TW','zh-CN']){
     await page.selectOption('#language',code);
     for(const width of [360,390,768,1280]){
       await page.setViewportSize({width,height:844});
       assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&
         [...document.querySelectorAll('.summary,.summary div,.heading .actions')].every(e=>e.scrollWidth<=e.clientWidth+1)),code+' '+width);
     }
   }
   await page.setViewportSize({width:390,height:844});await click('.mobile-sort');
   await has('.issues tbody tr','重复');await run('locate');
   assert.ok(await cell('quotes',5,'sku').evaluate(e=>e===document.activeElement));
 });
 assert.deepEqual(pageErrors,[]);assert.deepEqual(foreign,[]);
 console.log('浏览器内置界面资源 edge: / chrome: '+browserUI+' 次，单独计数');
 console.log('合计 '+n+' 组浏览器回归通过，外部请求 '+foreign.length+'，页面错误 '+pageErrors.length);
 } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
