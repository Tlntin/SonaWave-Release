import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {fileName,inScope,merge,packet,problem,same,sourceProblem} from './model.mjs'

const rows = [
  {id:'flutter.play',en:'Play',harmonyKey:'play'},
  {id:'flutter.queue',en:'Queue ({count})'},
  {id:'harmonyos.track',en:'Track %d'}
]
const base = {'flutter.play':{text:'Reproducir',state:'ai',revision:'r1'}}
const edits = {
  'flutter.play':{text:'Reproducir',state:'reviewed'},
  'harmonyos.track':{text:'Pista %d',state:'edited'}
}
test('case conventions and scope names',()=>{
  for (const locale of ['es','zh-cn','zh-hk','pt-br']) {
    assert.equal(fileName(packet(locale,rows,base,{},true)),locale+'.json')
    assert.equal(fileName(packet(locale,rows,base,{},false,'flutter-only')),locale+'.flutter-only.changes.json')
  }
})
test('all scopes share the same import schema',()=>{
  for(const [scope,n,edited] of [['all',3,2],['common',1,1],['flutter',2,1],['flutter-only',1,0],['harmonyos',2,2],['harmonyos-only',1,1]]) {
    const list = rows.filter(r=>scope==='all'||inScope(r,scope.split('-')[0],!scope.endsWith('only')))
    for (const full of [true,false]) {
      const file = packet('es',list,base,edits,full,scope)
      assert.equal(file.entries.length,full?n:edited)
      assert.equal(Object.keys(merge(file,'es',rows,base)).length,edited)
    }
  }
})
test('protect named, ordered and indexed variables and ICU branches',()=>{
  const valid=(en,text,locale)=>!problem({en},text,locale)
  assert.ok(valid('%1$d %2$s','%2$s %1$d'))
  assert.ok(!valid('%d %s','%s %d'))
  assert.ok(!valid('%d%%','%d%'))
  assert.ok(!valid('{x} {y}','{x} {x}'))
  const count='{n, plural, =1{1 song} other{{n} songs}}'
  assert.ok(valid(count,count))
  assert.ok(!valid(count,'{n, plural, =1{1} other{muchas}}'))
  assert.ok(!valid(count,'{n, plural, =1{1}}','zh-cn'))
  assert.ok(valid(count,'{n} 首','zh-cn'))
  assert.ok(!valid(count,'{other} 首','zh-hk'))
})
test('reject invalid and conflicting edits without mutating the original',()=>{
  const original=packet('es',rows,base,edits)
  for (const mutate of [
    f=>f.locale='fr',f=>f.scope='flutter',f=>f.format='old',
    f=>f.entries.push(f.entries[0]),f=>f.entries[0].revision='old',
    f=>f.entries[0].en='Stop',f=>f.entries[1].text='missing parameter',
    f=>f.entries[0].id='__proto__'
  ]) {
    const file=structuredClone(original)
    mutate(file)
    assert.throws(()=>merge(file,'es',rows,base))
  }
  const local={'harmonyos.track':{text:'Canción %d',state:'edited'}}
  assert.throws(()=>merge(original,'es',rows,base,local))
  assert.equal(Object.keys(local).length,1)
  assert.deepEqual(merge(original,'es',rows,base,edits),edits)
})
test('review status is optional for every scope, with approval-only edits filtered out',()=>{
  for (const scope of ['all','common','flutter','flutter-only','harmonyos','harmonyos-only']) {
    const list=rows.filter(r=>scope==='all'||inScope(r,scope.split('-')[0],!scope.endsWith('only')))
    for (const full of [true,false]) {
      const file=packet('es',list,base,edits,full,scope,false)
      const track=list.some(r=>r.id==='harmonyos.track')
      assert.equal(file.entries.length,full?list.length:Number(track))
      assert.ok(file.entries.every(e=>!Object.hasOwn(e,'state')))
      const parsed=merge(JSON.parse(JSON.stringify(file)),'es',rows,base)
      assert.deepEqual(parsed,track?{'harmonyos.track':{text:'Pista %d',state:'edited'}}:{})
    }
  }
})
test('backups restore approvals without downgrading or overwriting local work',()=>{
  const backup=packet('es',rows,base,edits,true)
  const plain=packet('es',rows,base,edits,true,'all',false)
  const partial=merge(plain,'es',rows,base)
  assert.deepEqual(merge(backup,'es',rows,base,partial),edits)
  assert.deepEqual(merge(plain,'es',rows,base,edits),edits)
  plain.entries[2].text='Otra pista %d'
  assert.throws(()=>merge(plain,'es',rows,base,edits),/conflicts/)
  plain.entries[2].text='Sin marcador'
  assert.throws(()=>merge(plain,'es',rows,base),/placeholders/)
})
test('a full pack can be edited offline',()=>{
  const file=packet('es',rows,base,{},true)
  file.entries[0].text='Reproducir audio'
  const result=merge(file,'es',rows,base)
  assert.ok(same(result['flutter.play'],{text:'Reproducir audio',state:'edited'}))
})
test('Spanish keeps numeric values, example addresses and paired punctuation',()=>{
  const {entries} = JSON.parse(readFileSync(new URL('../locales/es.json',import.meta.url)))
  const numbers = s => (s.match(/\d+/g) ?? []).sort()
  const urls = s => (s.match(/(?:https?|smb):\/\/[a-z0-9.:_~/-]*[a-z0-9/]/gi) ?? []).sort()
  for (const {id,en,text,state} of entries) {
    if (state==='missing' || state==='stale') continue
    assert.deepEqual(numbers(text),numbers(en),id)
    assert.deepEqual(urls(text),urls(en),id)
    // The forbidden filename characters include a literal question mark.
    const phrase = text.replace('* ?', '*')
    for (const [open,close] of ['¿?', '¡!', '«»']) {
      assert.equal(phrase.split(open).length,phrase.split(close).length,id)
    }
  }
})

test('English source checks flag damaged punctuation and misplaced count tokens',()=>{
  const check=(en,reference)=>sourceProblem({id:'harmonyos.example',en},reference)
  assert.ok(check('Failed ({})','失败（%d）'))
  assert.ok(check('Restoring library backup?', '正在恢复曲库备份…'))
  assert.ok(check('This song?s folder'))
  assert.ok(check('Automatic ? DoP / native / PCM'))
  assert.equal(check('Which folder?', '哪个文件夹？'),'')
  assert.equal(check('Invalid: * ? " < > |'),'')
  assert.equal(check('Selected {} songs','共选中{}首歌曲'),'')
  assert.equal(check('Failed (%d)','失败（%d）'),'')
})

test('repository packs match English and contain no invalid parameters',()=>{
  const read=path=>JSON.parse(readFileSync(new URL('../'+path,import.meta.url)))
  const catalog=read('en.json').filter(row=>row.en)
  for (const locale of ['es','zh-cn','zh-hk']) {
    const file=read('locales/'+fileName({locale,scope:'all',kind:'full'}))
    assert.equal(file.entries.length,catalog.length)
    file.entries.forEach((entry,i)=>{
      const row=catalog[i]
      if (locale==='zh-cn') assert.equal(sourceProblem(row,entry.text),'',row.id)
      assert.equal(entry.id,row.id)
      assert.equal(entry.en,row.en)
      if (!['missing','stale'].includes(entry.state)) assert.equal(problem(row,entry.text,locale),'',entry.id)
    })
  }
})
