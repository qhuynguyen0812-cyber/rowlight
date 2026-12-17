// Run with node --test check.cjs. The page supplies the actual parser and matching code.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const source = html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const {parseTable, checkRow, restore, practice, matchesReading} = new Function(source + '\nreturn {parseTable,checkRow,restore,practice,matchesReading}')();
const saved = change => JSON.stringify({format:'rowlight/v1',done:2,sample:true,rows:practice,...change});

test('codes preserve leading zeroes, units and decimal punctuation', () => {
  assert.deepEqual(parseTable(' 01\t0.30 mm\r\n02\t0,02 mg\r\n'), [['01','0.30 mm'],['02','0,02 mg']]);
  assert.deepEqual(parseTable('A-02 | 1.0 mL'), [['A-02','1.0 mL']]);
  assert.equal(checkRow([['01','0']],0,'1'), -1);
});
test('adjacent lookalikes and unknown labels stay distinct', () => {
  assert.equal(checkRow(practice,2,'T-71'),3);
  assert.equal(checkRow(practice,2,' T-17 '),2);
  for (const key of ['T17','t-17','T-017','',null]) assert.equal(checkRow(practice,2,key),-1);
  for (const i of [-1, 6, 0.5, NaN]) assert.equal(checkRow(practice,i,'T-17'),-1);
});
test('equivalent Vietnamese spellings match after NFC normalization', () => {
  const code = 'Mẫu 01';
  const rows = parseTable(code + '|3 cm');
  assert.equal(checkRow(rows,0,code.normalize('NFD')),0);
  assert.throws(() => parseTable(code+'|3\n'+code.normalize('NFD')+'|4'),/duplicate 2/);
});
test('case-only duplicates and invisible characters fail closed', () => {
  assert.throws(() => parseTable('a|1\nA|2'), /duplicate 2/);
  for (const key of ['T\u200b7','A  B','A\u202eB','x\ufe0f','y\ud800','C\u00a0D']) {
    assert.throws(() => parseTable(key+'|2'),/invalid 1/);
  }
});
test('reject malformed columns and long rows with a line number', () => {
  for (const src of ['A|','|4','a\t4\tm','b|c|d','a'.repeat(33)+'|x','c|'+'x'.repeat(73)]) {
    assert.throws(() => parseTable('OK|1\n'+src),/invalid 2/);
  }
  assert.equal(parseTable('a'.repeat(32)+'|'+'x'.repeat(72)).length,1);
});
test('reject missing, oversized and overlong input', () => {
  for (const src of ['',null,'x'.repeat(20001), Array.from({length:101},(_,i)=>i+'|0').join('\n')]) {
    assert.throws(()=>parseTable(src), /size/);
  }
});
test('restoring a file cannot forge the practice sheet or skip validation', () => {
  for (const change of [{rows:[['A','B']],done:0},{format:'other'}, {done:-1}, {done:7}, {done:'0'}, {done:1.5}, {sample:1}, {rows:[[1,2]],done:0,sample:false}]) {
    assert.throws(()=>restore(saved(change)), /corrupt|invalid/);
  }
  for(const src of ['{','null',' '.repeat(80000)+saved({})]) assert.throws(()=>restore(src),/corrupt/);
  assert.deepEqual(restore(saved({mode:'read'})), {rows:practice,done:2,sample:true});
});
test('all 101 progress positions round trip and only one code matches each active row', () => {
  const rows = parseTable(Array.from({length:100}, (_,i)=>'ID-'+i+'|'+i+' mm').join('\n'));
  for(let done=0; done<=100; done++) {
    const expected = {sample:false,done,rows};
    const copy = restore(saved(expected));
    assert.deepEqual(copy, expected);
    for (let i=0;i<100;i++) assert.equal(checkRow(copy.rows,done,rows[i][0])===done, i===done);
  }
});
test('paper copy preserves precision, punctuation, unit, case and internal spacing',()=>{
 const rows=parseTable('01|0.30 mm\n02|0,30 mm\n03|Mẫu 02');
 assert.equal(matchesReading(rows,0,' 0.30 mm '),true);
 assert.equal(matchesReading(rows,1,'0,30 mm'),true);
 assert.equal(matchesReading(rows,2,'Mẫu 02'.normalize('NFD')),true);
 for(const wrong of ['0.3 mm','0.30  mm','0.30mm','0,30 mm','0.03 mm','0.30 cm','0.30 MM',null])
   assert.equal(matchesReading(rows,0,wrong),false);
 for(const done of [-1,0.5,NaN,3])assert.equal(matchesReading(rows,done,'0.30 mm'),false);
});
test('100 distinct readings match only their own position',()=>{
 const rows=Array.from({length:100},(_,i)=>['R'+i,i+'.00 cm']);
 for(let i=0;i<100;i++)for(let j=0;j<100;j++)assert.equal(matchesReading(rows,i,rows[j][1]),i===j);
});

const {segments,spell}=new Function(source+'\nreturn {segments,spell}')();
test('a step keeps every symbol, case, separator and zero',()=>{
 for(const v of ['0.30 mm','0,03 mL','+09.00 °C','−0.2 µm','a  b','m²','㎜','A\u0301','✍🏽','<mark>','9'.repeat(72)]){
   const chars=segments(v);
   assert.equal(chars.join(''),v);
   for(const ch of chars)for(const vi of [false,true])assert.ok(spell(ch,vi));
 }
 assert.equal(segments('A\u0301').length,1);
 assert.equal(segments('✍🏽').length,1);
 assert.equal(spell(' ',true),'khoảng trắng');
 assert.equal(spell(',',false),'comma');
 assert.equal(spell('0',true),'chữ số 0');
 assert.notEqual(spell('m',false),spell('M',false));
});
test('one-step aid is optional when grapheme support is absent',()=>{
 const legacy=new Function('Intl',source+'\nreturn segments')({});
 assert.equal(legacy('08.0 mm'),null);
});

const {firstDifference}=new Function(source+'\nreturn {firstDifference}')();
test('a mismatch points to the first difference and keeps the answer covered',()=>{
 assert.deepEqual(firstDifference('18.6 mm','16.8 mm'),{kind:'differs',position:2,from:1,to:2,review:2});
 assert.deepEqual(firstDifference('0,30 mL','  0,30 ml '),{kind:'differs',position:7,from:8,to:9,review:7});
 assert.equal(firstDifference('0.30 mm','0.3 mm').position,4);
 assert.equal(firstDifference('0.30 mm','0,30 mm').position,2);
});
test('selection stays within the typed text at either end',()=>{
 assert.deepEqual(firstDifference('11.0','  11.  '),{kind:'ended',position:4,from:5,to:5,review:4});
 assert.deepEqual(firstDifference('1','12'),{kind:'extra',position:2,from:1,to:2,review:1});
 assert.deepEqual(firstDifference('0','   '),{kind:'ended',position:1,from:3,to:3,review:1});
});
test('offsets preserve accents and combined symbols in the input',()=>{
 const start='  ' + 'Mẫu'.normalize('NFD')+' ';
 const d=firstDifference('Mẫu 0',start+'✍🏽');
 assert.equal(d.position,5);
 assert.equal((start+'✍🏽').slice(d.from,d.to),'✍🏽');
 assert.equal(firstDifference('Mẫu 0',start+'0  '),null);
});
test('all 72 locations can be reached after an insertion, deletion or replacement',()=>{
 const s='0123456789'.repeat(8).slice(0,72);
 for(let i=0;i<s.length;i++){
  for(const tail of [s.slice(i+1),'#'+s.slice(i+1),'#'+s.slice(i)]){
   const d=firstDifference(s,s.slice(0,i)+tail);
   assert.equal(d.position,i+1);
   assert.equal(d.review,i+1);
   assert.equal(d.from,i);
   assert.equal(d.to,Math.min(i+1,i+tail.length));
  }
 }
});
test('fallback still requires an exact match',()=>{
 const legacy=new Function('Intl',source+'\nreturn {firstDifference,matchesReading}')({});
 assert.equal(legacy.firstDifference('0','1'),null);
 assert.equal(legacy.matchesReading([['R','0']],0,'1'),false);
 assert.equal(firstDifference('3','0'.repeat(513)),null);
});

const includeRow=new Function(source+'\nreturn includeRow')();
test('single view retains the paper index across all positions including completion',()=>{
 const indices=Array.from({length:100},(_,i)=>i)
 for(let done=0;done<=indices.length;done++){
  assert.deepEqual(indices.filter(i=>includeRow(i,done,true,false)),done===100?[]:[done])
  assert.deepEqual(indices.filter(i=>includeRow(i,done,false,false)),indices)
 }
})
test('printing and switching back always keep every paper code',()=>{
 for(const single of [true,false])for(let done=0;done<=practice.length;done++){
  const visible=practice.filter((_,i)=>includeRow(i,done,single,true))
  assert.deepEqual(visible,practice)
  assert.equal(checkRow(practice,done,'T-71'),done===practice.length?-1:3)
 }
})

const {specialSpaces,spaceCode}=new Function(source+'\nreturn {specialSpaces,spaceCode}')();
test('every Unicode space separator after NFC has a visible, bilingual label',()=>{
 const spaces=new Set();
 for(let n=0;n<=0xffff;n++){
   const ch=String.fromCharCode(n);
   if(/^\p{Zs}$/u.test(ch))spaces.add(ch.normalize('NFC'));
 }
 assert.deepEqual(spaces,new Set([' ',...specialSpaces.keys()]));
 for(const ch of specialSpaces.keys()){
   const code=spaceCode(ch);
   assert.match(code,/^U\+[A-F0-9]{4}$/);
   assert.equal(String.fromCodePoint(parseInt(code.slice(2),16)),ch);
   for(const vi of [false,true])assert.ok(spell(ch,vi).includes(code));
   assert.notEqual(spell(ch,true),spell(ch,false));
 }
});
test('the space keyboard does not weaken exact comparisons or change checkpoints',()=>{
 for(const ch of specialSpaces.keys()){
   const text='12'+ch+'345,60 mL';
   const rows=parseTable('A|'+text);
   assert.equal(matchesReading(rows,0,text),true);
   for(const other of [' ',...specialSpaces.keys()]){
     if(other===ch)continue;
     const typed=text.replace(ch,other);
     assert.equal(matchesReading(rows,0,typed),false);
     assert.equal(firstDifference(text,typed).position,3);
   }
   const data={format:'rowlight/v1',done:0,sample:false,rows};
   assert.deepEqual(restore(JSON.stringify(data)).rows,rows);
   assert.throws(()=>parseTable('A'+ch+'B|3'),/invalid/);
 }
});
test('a narrow no-break space and a no-break space get different labels',()=>{
 assert.equal(spell('\u202f',false),'narrow no-break space (U+202F)');
 assert.equal(spell('\u00a0',true),'khoảng trắng không ngắt dòng (U+00A0)');
 assert.equal(spell(' ',false),'space');
 assert.equal(parseTable('M|1\u20002\u20013')[0][1],'1\u20022\u20033');
});
