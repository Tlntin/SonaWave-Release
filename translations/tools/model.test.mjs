import {test} from 'node:test'
import assert from 'node:assert/strict'
import {copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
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

test('Windows installer translations stay in Flutter scope and keep Inno parameters',()=>{
  const row={id:'flutter.installer.Example',en:'Version %1%n%nDownload %2'}
  assert.ok(inScope(row,'flutter',false))
  assert.ok(!inScope(row,'harmonyos'))
  assert.equal(problem(row,'Lien %2%n%nVersion %1','fr'),'')
  for (const bad of ['%1%n%n%1','%1%n%2','%1%n%n%20','%1%n%n%2\n[Run]','%1%n%n%2 {#name}']) {
    assert.ok(problem(row,bad,'fr'),bad)
  }
})

function catalogFixture(t,source) {
  const root=mkdtempSync(join(tmpdir(),'sonawave-translation-'))
  t.after(()=>rmSync(root,{recursive:true,force:true}))
  const cli=join(root,'tools','catalog.mjs')
  const run=(...args)=>execFileSync(process.execPath,[cli,...args])
  writeFileSync(join(root,'en.json'),JSON.stringify(source))
  mkdirSync(join(root,'tools'))
  for (const name of ['catalog.mjs','model.mjs']) {
    copyFileSync(new URL(name,import.meta.url),join(root,'tools',name))
  }
  return {root,run}
}

test('only Simplified Chinese inherits HarmonyOS base strings and explicit translations win',t=>{
  const {root,run}=catalogFixture(t,rows)
  mkdirSync(join(root,'locales'))
  mkdirSync(join(root,'tools/installer'))
  writeFileSync(join(root,'tools/installer/sonawave.iss'),'[CustomMessages]\nen.Link=Download')
  function strings(locale,string) {
    const dir=join(root,'entry/src/main/resources',locale,'element')
    mkdirSync(dir,{recursive:true})
    writeFileSync(join(dir,'string.json'),JSON.stringify({string}))
  }
  strings('base',[{name:'play',value:'播放'},{name:'track',value:'曲目 %d'}])
  strings('zh_CN',[{name:'play',value:'开始播放'}])
  strings('zh_HK',[{name:'play',value:'開始播放'}])
  run('seed-zh',root,root)
  const texts=locale=>JSON.parse(readFileSync(join(root,'locales',locale+'.json'),'utf8')).entries.map(e=>e.text)
  assert.deepEqual(texts('zh-cn'),['开始播放','','曲目 %d'])
  assert.deepEqual(texts('zh-hk'),['開始播放','',''])
})

test('a first contribution can translate just the Windows installer',t=>{
  const source=[...rows,{id:'flutter.installer.Link',en:'Download %1',group:'Windows installer'}]
  const {root,run}=catalogFixture(t,source)
  const file=join(root,'fr.flutter.changes.json')
  const changes={'flutter.installer.Link':{text:'Télécharger %1',state:'reviewed'}}
  writeFileSync(file,JSON.stringify(packet('fr',source,{},changes,false,'flutter')))
  run('merge','fr',file,'--apply')
  run('native','fr',root)
  assert.equal(readFileSync(join(root,'windows-installer.iss'),'utf8').trim(),'fr.Link=Télécharger %1')
  const arb=JSON.parse(readFileSync(join(root,'app_fr.arb'),'utf8'))
  assert.deepEqual(Object.keys(arb),['@@locale','play','queue'])
  assert.equal(JSON.parse(readFileSync(join(root,'string.json'),'utf8')).string.length,2)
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
