/* 尺衡四语版。翻译只作用于界面文本、校验信息和内置样例，不遍历用户输入。 */
(function(root,factory){
  if(typeof module==='object'&&module.exports)module.exports=factory(require('./languages.js'),require('./engine.js'));
  else root.ChiLang=factory(root.ChiDictionary,root.ChiHeng);
})(globalThis,function(dict,E){
  'use strict';
  const codes=['zh-CN','zh-TW','en','ja'],preference='chiheng.language.v1';
  let lang='zh-CN';
  try{const saved=localStorage.getItem(preference);if(codes.includes(saved))lang=saved}catch{}
  const lookup=(key,code=lang)=>code==='zh-CN'||!Object.hasOwn(dict,key)?key:dict[key][codes.indexOf(code)-1]??key;
  const variants=key=>codes.map(c=>lookup(key,c));
  function t(key,...args){
    let raw=String(key??'');
    if(lang==='en'&&String(args[0])==='1'){
      const single={'{0} 个点位':'1 site','{0} 条需求':'1 requirement','{0} 处差异':'1 difference','{0} 行':'1 row',
        '发现 {0} 处差异':'{0} difference found','{0} 条报价与清单依据一致，金额、税额及大写均已核对。':'The quote row matches. Amounts, tax and Chinese RMB wording are verified.'};
      if(Object.hasOwn(single,raw))raw=single[raw];
    }
    return lookup(raw).replace(/\{(\d+)\}/g,(whole,i)=>args[i]??whole);
  }
  const simplePatterns=Object.keys(dict).filter(k=>k.includes('{0}')).filter(k=>!['{0} 元','{0} 件','{0} 处'].includes(k))
    .sort((a,b)=>b.length-a.length).map(key=>{
      const pattern=key.split(/\{\d+\}/g).map(v=>v.replace(/[.*+?^$()|[\]\\]/g,'\\$&')).join('(.+?)');
      return {key,regex:new RegExp('^'+pattern+'$')};
    });
  // 仅向此函数传递引擎或导入模块生成的诊断文本。原单金额、编号、名称保持原始值。
  function explain(msg) {
    const s=String(msg??'');
    if(lang==='zh-CN'||!s)return s;
    if(Object.hasOwn(dict,s))return t(s);
    const address=s.match(/^(.+?) ([A-Z]\d+)，(.+)$/);
    if(address)return t(address[1])+' '+address[2]+' · '+explain(address[3]);
    if(s.includes('，')&&/^[宽高][+\-]/.test(s))return s.split('，').map(explain).join(lang==='en'?', ':'、');
    if(!/[\u3400-\u9fff]/.test(s))return s;
    for(const {key,regex} of simplePatterns){
      const m=regex.exec(s);
      if(m)return t(key,...m.slice(1).map(x=>Object.hasOwn(dict,x)?t(x):x));
    }
    if(s.endsWith(' 元'))return t('{0} 元',s.slice(0,-2));
    if(s.endsWith(' 件'))return t('{0} 件',s.slice(0,-2));
    return s;
  }
  const unit=u=>u==='件'?t('件'):u;
  const spec=r=>r.unit==='件'?t('按件'):E.spec(r);
  const name=(x,isSample)=>isSample&&sampleWords.has(x)?t(x):x;
  const sampleWords=new Set(['江畔创意市集 · 活动搭建','展板制作 · 面积计价','展板与支架 · 混合计价','新建物料报价','桁架喷绘','导视立牌','写真背板','舞台地毯','折叠展架','亚克力桌牌','展板','支架','入口门头','签到台','主舞台','市集摊位','互动区','休息区','展区']);
  const separator=()=>lang==='en'?', ':lang==='ja'?'、':'，';
  function issue(x,isSample,ledger){
    const missing=x.kind==='漏项',line=missing?ledger?.get(E.key(x))?.line:null;
    let expected=x.expected,actual=x.actual;
    if(line)expected=name(line.name,isSample)+' × '+line.qty;
    else if(['重复','规格','编号缺失','多报','计价单位'].includes(x.kind))expected=explain(expected);
    if(missing||x.kind==='重复'||x.kind==='计价单位'||actual==='空白')actual=explain(actual);
    return {...x,actual,expected,kind:t(x.kind),label:t(x.label),where:where(x.sheet,x.i),diff:explain(x.diff),
      reason:explain(x.reason),advice:explain(x.advice),effects:x.effects.map(explain)};
  }
  function where(sheet,i){return i<0?t(E.sheetNames[sheet]):t('{0} 第 {1} 行',t(E.sheetNames[sheet]),i+1)}
  const headerMap=new Map(),sheetMap=new Map();
  for(const label of [...Object.values(E.columns).flatMap(Object.values),'数据来源']){
    for(const v of variants(label))headerMap.set(v,label);
  }
  for(const label of Object.values(E.sheetNames))for(const v of variants(label))sheetMap.set(v,label);
  const header=value=>headerMap.get(value)??value;
  const sheet=value=>sheetMap.get(value)??value;
  const inputUnit=value=>['pcs','pc','piece','pieces','個'].includes(String(value).trim().toLowerCase())?'件':value;
  const currency=()=>lang==='en'?'CNY':lang==='ja'?'元':'¥';
  const languageTag=()=>lang==='en'?'en-US':lang==='ja'?'ja-JP':lang;
  function set(code,remember=true){
    if(!codes.includes(code))return;
    lang=code;
    if(remember)try{localStorage.setItem(preference,code)}catch{}
  }
  function mount(onSelect){
    const selector=document.querySelector('#language');
    const texts=[],attrs=[];
    // 只记录初始化时已有的固定导航，不读取表单数据或生成后的表格。
    document.querySelectorAll('.topbar,.project,footer,.navline').forEach(container=>{
      const tree=document.createTreeWalker(container,NodeFilter.SHOW_TEXT);
      let n;
      while((n=tree.nextNode())){
        if(n.parentElement.closest('#language'))continue;
        const k=n.data.trim();if(k&&Object.hasOwn(dict,k))texts.push([n,k]);
      }
    });
    document.querySelectorAll('[title],[aria-label]').forEach(e=>{
      for(const key of ['title','aria-label'])if(e.hasAttribute(key))attrs.push([e,key,e.getAttribute(key)]);
    });
    function draw(){
      document.documentElement.lang=lang;document.title=t('尺衡 · 物料报价核算');
      selector.value=lang;
      texts.forEach(([e,k])=>e.data=t(k));
      attrs.forEach(([e,key,v])=>e.setAttribute(key,t(v)));
      selector.setAttribute('aria-label',t('语言')+' / Language');
      selector.title=t('语言');
    }
    selector.addEventListener('change',()=>{set(selector.value);draw();onSelect()});
    draw();
  }
  return {t,set,get code(){return lang},codes,variants,lookup,explain,unit,spec,name,issue,where,separator,header,sheet,inputUnit,currency,languageTag,mount};
});
