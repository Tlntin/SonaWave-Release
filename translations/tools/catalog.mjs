import {readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync} from 'node:fs'
import {resolve, join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {languages, merge, packet, problem, sourceProblem, installerPrefix} from './model.mjs'

const root = fileURLToPath(new URL('../',import.meta.url))
const read = path => JSON.parse(readFileSync(path,'utf8').replace(/^\uFEFF/,''))
const write = (path,value) => writeFileSync(path,JSON.stringify(value,null,2)+'\n')
const catalog = join(root,'en.json')
const target = locale => join(root,'locales',locale+'.json')
// Compute a version for each published translation. Edits to unrelated
// entries never invalidate a contributor's export.
function versioned(data) {
  for (const [id,v] of Object.entries(data))
    v.revision = createHash('sha256').update(JSON.stringify([id,v.text,v.state])).digest('hex').slice(0,16)
  return data
}
function load(locale) {
  if (!existsSync(target(locale))) return {}
  const file = read(target(locale))
  if (file.format !== 'sonawave-1' || file.locale !== locale || file.kind !== 'full' || file.scope !== 'all')
    throw Error('Expected complete language pack for '+locale)
  const data = {}
  const seen = new Set()
  for (const entry of file.entries) {
    const {id,en,text,state,previousSource} = entry
    const row = index.get(id)
    if (!row?.en || row.en !== en || row.harmonyKey !== entry.harmonyKey || seen.has(id))
      throw Error('Invalid source, mapping or duplicate: '+id)
    seen.add(id)
    if (state==='missing' && text==='') continue
    data[id] = {text,state,previousSource}
  }
  if (seen.size !== rows.filter(r=>r.en).length) throw Error('Incomplete pack. Use merge for partial files.')
  return versioned(data)
}
function savePack(locale,source,data) {
  const file = packet(locale,source.filter(r=>r.en),versioned(data),{},true)
  write(target(locale),file)
}
const [cmd,input,dir] = process.argv.slice(2)
const arg = ['merge','check','native'].includes(cmd) ? input?.toLowerCase() : input
const rows = existsSync(catalog) ? read(catalog) : []
const index = new Map(rows.map(r=>[r.id,r]))
const modules = {
  'Downloads & cache': /download|cache|^dl[A-Z]/i,
  'Lyrics & subtitles': /lyric|subtitle|transcrib|whisper/i,
  'Audiobooks & podcasts': /shelf|book|podcast|chapter|episode|^abs|^listen/i,
  'Playlists & queue': /[Pp]laylist|[Qq]ueue|^pl[A-Z_]/,
  'Playback & audio': /play|sleep|equalizer|^eq|usb|audio|volume|dac|replay|gapless|speed|decoder|output|seek/i,
  'Library & metadata': /meta|album|artist|cover|song|library|folder|genre|sort|search|duplicate|scan|favorite|localMusic/i,
  'Accounts & membership': /vip|login|account|purchase|membership|subscribe|payment|email|privacy|consent|restore/i,
  'Connections & sync': /server|^ob|cloud|sync|source|address|webdav|smb|connect|backup|navidrome|emby|jellyfin|ugreen|auth/i,
  'Appearance & settings': /theme|color|style|accent|setting|font|layout|language|widget|wallpaper|icon/i
}
const hints = {
  next:'Continue to the next step', nextTrack:'Skip to the next song',
  selectNone:'Deselect all items', clearHistory:'Erase history', clearCache:'Clear cached files',
  debugLogClear:'Clear diagnostic logs', devicesUnbind:'Unlink a device', shelfRemoveSelected:'Remove from the bookshelf',
  next_page:'Go to the next page', step_next:'Continue to the next step', tray_play:'Start playback from the tray'
}
function installerMessages(flutter) {
  const source = readFileSync(join(flutter,'tools/installer/sonawave.iss'),'utf8')
  const section = source.split(/^\[CustomMessages\]\s*$/im)[1]?.split(/^\[/m)[0]
  if (!section) throw Error('Missing Inno Setup [CustomMessages]')
  const messages = new Map()
  for (const line of section.split(/\r?\n/)) {
    if (!line.trim() || line.trimStart().startsWith(';')) continue
    const match = /^([\w-]+)\.(\w+)=(.+)$/.exec(line)
    if (!match || messages.has(match[1]+'.'+match[2])) throw Error('Invalid or duplicate installer message: '+line)
    messages.set(match[1]+'.'+match[2],match[3])
  }
  if (![...messages.keys()].some(k=>k.startsWith('en.'))) throw Error('Missing English installer messages')
  for (const key of messages.keys()) {
    if (!messages.has('en.'+key.split('.')[1])) throw Error('Missing English installer message for '+key)
  }
  return messages
}
function installerLanguage(locale) {
  return ({'zh-cn':'zh','zh-hk':'zhhant'})[locale] ?? locale.replaceAll('-','')
}
function clientCode(locale) {
  return locale==='zh-cn' ? 'zh' : Intl.getCanonicalLocales(locale)[0].replaceAll('-','_')
}
function seedClients(flutter,harmony,all) {
  const messages = installerMessages(flutter)
  for (const locale of all ? Object.keys(languages) : ['zh-cn','zh-hk']) {
    // Beta clients include English fallbacks and may filter different drafts.
    // Never seed those strings as existing community translations.
    if (['de','fr','it','pt-br','ru','ja','ko'].includes(locale)) continue
    const arb = clientCode(locale)
    const arbPath = join(flutter,'lib/l10n/app_'+arb+'.arb')
    const stringsPath = folder => join(harmony,'entry/src/main/resources',folder,'element/string.json')
    // SonaWave's base resources are Simplified Chinese. Never seed other languages from them.
    const folders = locale==='zh-cn' ? ['base','zh_CN'] : [arb]
    const sources = folders.map(stringsPath).filter(file=>existsSync(file))
    const prefix = installerLanguage(locale)+'.'
    if (!existsSync(arbPath) && !sources.length &&
        ![...messages.keys()].some(k=>k.startsWith(prefix))) continue
    const data = load(locale)
    const f = existsSync(arbPath) ? read(arbPath) : {}
    const h = Object.fromEntries(sources.flatMap(file=>read(file).string).map(s=>[s.name,s.value]))
    for (const r of rows) {
      const [platform,key] = r.id.split('.')
      const text = r.id.startsWith(installerPrefix)
        ? messages.get(prefix+r.id.slice(installerPrefix.length))
        : platform==='flutter' ? f[key] ?? (r.harmonyKey && h[r.harmonyKey]) : h[key]
      if (r.harmonyKey && h[r.harmonyKey] != null && h[r.harmonyKey] !== text) throw Error('Split diverging pair: '+key)
      if (r.en && text?.trim() && (!data[r.id] || data[r.id].state==='existing')) data[r.id]={text,state:'existing'}
    }
    validate(data,locale)
    savePack(locale,rows,data)
  }
}
function extract(flutter,harmony) {
  const arb = read(join(flutter,'lib/l10n/app_en.arb'))
  const strings = read(join(harmony,'entry/src/main/resources/en_US/element/string.json')).string
  const h = new Map(strings.map(s=>[s.name,s.value]))
  const zh = read(join(flutter,'lib/l10n/app_zh.arb'))
  const base = new Map(read(join(harmony,'entry/src/main/resources/base/element/string.json')).string.map(s=>[s.name,s.value]))
  const pairs = read(join(root,'common.json'))
  if (h.size !== strings.length || new Set(Object.values(pairs)).size !== Object.keys(pairs).length)
    throw Error('Duplicate HarmonyOS key or mapping')
  for (const [key,alias] of Object.entries(pairs)) {
    if (!Object.hasOwn(arb,key) || !h.has(alias) || arb[key] !== h.get(alias))
      throw Error('Recheck common.json mapping before sync: '+key)
    h.delete(alias)
  }
  const next = []
  function add(platform,key,en,harmonyKey) {
    if (typeof en !== 'string') throw Error('Invalid resource: '+key)
    const id = platform+'.'+key
    const group = platform==='flutter' && /^(desktopCard|card(Style|Mini|Bar|Square|Vinyl|Pin|Lock|Opacity)$)/.test(key)
      ? 'Desktop music card' : Object.keys(modules).find(m=>modules[m].test(key)) ?? 'General'
    const issue = sourceProblem({id,en},platform==='flutter' ? zh[key] : base.get(key))
    if (issue) throw Error(id+' '+issue)
    next.push({id,en,group,harmonyKey,hint:hints[key]})
  }
  for (const [key,en] of Object.entries(arb)) if (!key.startsWith('@')) add('flutter',key,en,pairs[key])
  for (const [key,en] of installerMessages(flutter)) {
    if (!key.startsWith('en.')) continue
    const id = installerPrefix+key.slice(3)
    const row = {id,en,group:'Windows installer'}
    if (en.includes('%')) row.hint = 'Keep %n for line breaks and preserve numbered parameters.'
    const error = problem(row,en)
    if (error) throw Error(id+' '+error)
    next.push(row)
  }
  for (const [key,en] of h) add('harmonyos',key,en)
  const updated = []
  for (const locale of Object.keys(languages)) {
    if (!existsSync(target(locale))) continue
    const old = load(locale), data = {}
    for (const r of next) {
      const prev = index.get(r.id), value = old[r.id]
      if (!value) continue
      data[r.id] = prev?.en === r.en && prev?.harmonyKey === r.harmonyKey ? value :
        {text:value.text,state:'stale',previousSource:value.previousSource ?? prev?.en}
    }
    for (const id of Object.keys(old)) if (!Object.hasOwn(data,id)) console.warn('Removed key (check git diff):',locale,id)
    updated.push([locale,data])
  }
  for (const [locale,data] of updated) savePack(locale,next,data)
  write(catalog,next)
  console.log(next.length,'entries,',Object.keys(pairs).length,'shared')
}

function validate(data,locale) {
  const issues = []
  for (const [id,value] of Object.entries(data)) {
    if (!index.has(id) || !['existing','ai','edited','reviewed','stale'].includes(value.state))
      throw Error('Invalid key or state: '+id)
    const error = problem(index.get(id),value.text,locale)
    if (error && value.state !== 'stale') issues.push(id+' '+error)
  }
  if (issues.length) throw Error(issues.join('\n'))
}

function native(locale,folder,data,draft) {
  validate(data,locale)
  const code = clientCode(locale)
  const arb = {'@@locale':code}, string = [], installer = []
  let fallback = 0
  for (const r of rows) {
    const v = data[r.id]
    const use = v && (v.state === 'reviewed' || v.state === 'existing' || (draft && v.state !== 'stale'))
    if (!use && r.en) fallback++
    const value = use ? v.text : r.en
    if (r.id.startsWith(installerPrefix)) {
      installer.push(installerLanguage(locale)+'.'+r.id.slice(installerPrefix.length)+'='+value)
      continue
    }
    const [platform,key] = r.id.split('.')
    if (platform === 'flutter') arb[key] = value
    if (platform === 'harmonyos' || r.harmonyKey) string.push({name:r.harmonyKey ?? key,value})
  }
  mkdirSync(folder,{recursive:true})
  write(join(folder,'app_'+arb['@@locale']+'.arb'),arb)
  write(join(folder,'string.json'),{string})
  writeFileSync(join(folder,'windows-installer.iss'),installer.join('\r\n')+'\r\n','utf8')
  console.log('English fallbacks:',fallback,'Flutter:',Object.keys(arb).length-1,'HarmonyOS:',string.length,'Installer:',installer.length)
}

if (cmd === 'sync' && arg && dir) {
  // Each stage reads the freshly written catalog and translation revisions.
  const run = (...args) => execFileSync(process.execPath,[process.argv[1],...args],{stdio:'inherit'})
  run('extract',arg,dir)
  run('seed-clients',arg,dir)
  if (process.argv[5]) run('site',process.argv[5])
} else if (cmd === 'extract' && arg && dir) extract(resolve(arg),resolve(dir))
else if (['seed-zh','seed-clients'].includes(cmd) && arg && dir && rows.length) seedClients(resolve(arg),resolve(dir),cmd==='seed-clients')
else if (cmd === 'site' && arg && rows.length) {
  const folder = resolve(arg,'translate')
  const locales = {}
  for (const locale of Object.keys(languages)) {
    if (!existsSync(target(locale))) continue
    const data = load(locale)
    validate(data,locale)
    locales[locale] = data
  }
  mkdirSync(folder,{recursive:true})
  // EdgeOne serves .mjs as application/octet-stream, which browsers reject for modules.
  copyFileSync(join(root,'tools/model.mjs'),join(folder,'model.js'))
  writeFileSync(join(folder,'catalog.json'),JSON.stringify({rows:rows.filter(r=>r.en),locales,glossary:read(join(root,'glossary.json'))})+'\n')
} else if (Object.hasOwn(languages,arg) && rows.length) {
  const base = load(arg)
  if (cmd === 'native' && dir) native(arg,resolve(dir),base,process.argv.includes('--draft'))
  else if (cmd === 'merge' && dir) {
    const changes = merge(read(dir),arg,rows,base)
    const data = {...base,...changes}
    validate(data,arg)
    mkdirSync(join(root,'locales'),{recursive:true})
    if (process.argv.includes('--apply')) savePack(arg,rows,data)
    console.log(Object.keys(changes).length,'changes',process.argv.includes('--apply')?'applied':'(dry run)')
  } else if (cmd === 'check') {
    validate(base,arg)
    console.log(arg,Object.keys(base).length,'translations validated')
  } else throw Error('Invalid command or missing output path')
} else throw Error('Use sync <flutter> <harmony> [website] | extract <flutter> <harmony> | seed-clients <flutter> <harmony> | seed-zh <flutter> <harmony> | check <locale> | native <locale> <output> [--draft] | merge <locale> <file> [--apply] | site <website>')
