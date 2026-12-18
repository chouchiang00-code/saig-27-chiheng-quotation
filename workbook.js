/* 仅读取随附换单样表的四张原始记录表。对公式、宏和外链执行拒绝策略，不使用缓存公式值。 */
(function(root){
  'use strict';
  const E=root.ChiHeng,F=root.ChiFiles,L=root.ChiLang;
  const elements=(node,tag)=>Array.from(node.getElementsByTagNameNS('*',tag));
  const val=(n,name)=>elements(n,name)[0]?.textContent||'';
  function xml(txt) {
    if (/<!DOCTYPE|<!ENTITY|<\?xml-stylesheet/i.test(txt)) throw Error('工作簿含不支持的 XML 声明');
    const doc=new DOMParser().parseFromString(txt,'application/xml');
    if (elements(doc,'parsererror').length) throw Error('工作簿结构损坏，请另存为 XLSX 后重试');
    return doc;
  }
  function readXml(zip,name) {
    const file=zip.file(name);
    if (!file) throw Error('缺少工作簿组件，请使用随附 XLSX 样表');
    return new Promise((resolve,reject)=>{
      const stream=file.internalStream('uint8array'), decoder=new TextDecoder('utf-8',{fatal:true});
      let total=0, txt='', stopped=false;
      stream.on('data',chunk=>{
        if(stopped) return;
        total+=chunk.length;
        try {
          if (total>6*1024*1024) throw Error('单个工作表解压后超过 6 MB，请删除空白格式行或拆单');
          txt+=decoder.decode(chunk,{stream:true});
        } catch(e) {stopped=true;stream.pause();reject(e);}
      }).on('end',()=>{
        if (stopped) return;
        try {resolve(xml(txt+decoder.decode()));} catch(e){reject(e);}
      }).on('error',()=>reject(Error('无法解压工作表，请检查文件'))).resume();
    });
  }
  function cellText(cell,strings) {
    const type=cell.getAttribute('t')||'n', v=val(cell,'v');
    if (elements(cell,'f').length) throw Error('含公式的单元格不能作为原始依据，请复制并粘贴为值');
    if (type==='s') {
      if (!/^\d+$/.test(v) || strings[Number(v)]==null) throw Error('共享文本索引无效');
      return strings[Number(v)];
    }
    if (type==='inlineStr') return elements(cell,'t').map(n=>n.textContent).join('');
    if (type==='e') throw Error('请先处理工作表中的错误值');
    if (!['str','n'].includes(type)) throw Error('仅支持数字和文本单元格');
    return v;
  }
  function records(doc,fields,strings,name) {
    const rows=elements(doc,'row');
    if (rows.length>2500) throw Error(name+'含有太多格式行，请清理后重试');
    const out=[];
    let head=null;
    for (const row of rows) {
      const cells=[];
      for (const cell of elements(row,'c')) {
        const addr=cell.getAttribute('r')||'';
        let v;
        try {v=cellText(cell,strings);}catch(e){throw Error(name+' '+addr+'，'+e.message);}
        if(v==='') continue;
        if(!/^[A-Z]\d+$/.test(addr) || addr.charCodeAt(0)-65>=fields.length) throw Error(name+'存在表头外数据，请保留模板列');
        const index=addr.charCodeAt(0)-65;
        if (cells[index]!==undefined) throw Error(name+'存在重复单元格');
        cells[index]=v;
      }
      if(!cells.some(v=>v?.trim())) continue;
      if(!head) {
        head=cells.map(v=>L.header(v.trim()));
        if (!fields.every(f=>head.includes(f))) throw Error('请恢复「'+name+'」的表头列名');
      } else {
        for (let i=0;i<head.length;i++) if (cells[i]===undefined) cells[i]='';
        out.push(Object.fromEntries(fields.map(f=>[f,cells[head.indexOf(f)]])));
      }
    }
    if(!head) throw Error(name+'缺少表头');
    if (out.length>F.MAX_ROWS) throw Error(name+'超过 '+F.MAX_ROWS+' 行，请拆单');
    return out;
  }
  async function load(buffer) {
    if(!root.JSZip) throw Error('未找到随包的 XLSX 组件，请完整解压或使用 CSV');
    let zip;
    try {zip=await root.JSZip.loadAsync(buffer,{createFolders:false});}
    catch {throw Error('无法读取 XLSX 文件，请检查压缩格式或移除密码保护');}
    const names=Object.keys(zip.files);
    if (names.length>160 || names.some(n=>/vbaProject|externalLinks|embeddings|macrosheets|connections\.xml/i.test(n))) throw Error('仅支持不含宏、嵌入对象及外部数据的四表样例');
    const book=await readXml(zip,'xl/workbook.xml');
    const relations=await readXml(zip,'xl/_rels/workbook.xml.rels');
    const stringDoc=zip.file('xl/sharedStrings.xml')?await readXml(zip,'xl/sharedStrings.xml'):null;
    const strings=stringDoc?elements(stringDoc,'si').map(si=>elements(si,'t').map(t=>t.textContent).join('')):[];
    const rels=new Map();
    for(const r of elements(relations,'Relationship')) {
      if (r.getAttribute('TargetMode')==='External') throw Error('工作簿包含外部引用');
      if (!r.getAttribute('Type')?.endsWith('/worksheet')) continue;
      const target=r.getAttribute('Target')||'';
      const path=target.startsWith('/')?target.slice(1):'xl/'+target;
      if (!/^xl\/worksheets\/[a-z0-9_-]+\.xml$/i.test(path)) throw Error('工作表路径不符合 XLSX 模板');
      rels.set(r.getAttribute('Id'),path);
    }
    const tabs=elements(book,'sheet');
    if (tabs.length!==4) throw Error('请选择包含原单汇总、标准价目、点位需求和原始报价的四表样例');
    const result={};
    for (const id of ['declared','prices','needs','quotes']) {
      const label=E.sheetNames[id],tab=tabs.find(n=>L.sheet(n.getAttribute('name'))===label);
      const ref=tab&&Array.from(tab.attributes).find(t=>t.localName==='id')?.value;
      if(!ref||!rels.has(ref)) throw Error('没有找到「'+label+'」，请保留样表名称');
      const doc=await readXml(zip,rels.get(ref));
      if(elements(doc,'hyperlink').length) throw Error('工作表包含超链接，请保留纯文本');
      const fields=id==='declared'?['项目名称','税率','票面合计','人民币大写','数据来源']:Object.values(E.columns[id]);
      const rows=records(doc,fields,strings,label);
      if (id==='declared') {
        if(rows.length!==1) throw Error('原单汇总应包含一条记录');
        const r=rows[0];
        result.name=r['项目名称'];
        // 百分比在 Excel 中按分数存储，0.06 与文本 6% 均表示百分之六。
        const rate=r['税率'].trim();
        try { result.rate=rate.endsWith('%')?E.clean(E.parseTaxRate(rate),2):E.clean(E.decimal(rate,4,10000n,'税率'),2); }
        catch {throw Error('请按百分比填写原单汇总中的税率，例如 6%，最多两位小数');}
        result.declared={total:r['票面合计'],upper:r['人民币大写']};
      } else {
        result[id]=rows.map(r=>Object.fromEntries(Object.entries(E.columns[id]).map(([k,n])=>[k,k==='unit'?L.inputUnit(r[n]):r[n]])));
      }
    }
    return F.validate(result);
  }
  root.ChiWorkbook={load};
})(globalThis);
