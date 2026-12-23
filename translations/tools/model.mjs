// Shared by the maintainer CLI and the static editor. No dependencies.
export const empty = Object.freeze({text: '', state: 'missing'})
export const installerPrefix = 'flutter.installer.'
export const languages = {
  es: 'Español', 'zh-cn': '简体中文', 'zh-hk': '繁體中文（香港）', fr: 'Français', de: 'Deutsch', it: 'Italiano',
  'pt-br': 'Português (Brasil)', ja: '日本語', ko: '한국어',
  ru: 'Русский', id: 'Bahasa Indonesia', tr: 'Türkçe', ar: 'العربية'
}
export function same(a,b) {
  return a?.text === b?.text && a?.state === b?.state
}

// Current ARB uses simple parameters and ICU plural blocks. Keep the exact
// selector tree, including the placeholder scope of each plural branch.
function signature(text,compactPlural) {
  let i = 0
  function take(pattern) {
    const m = pattern.exec(text.slice(i))
    if (!m) throw Error('Invalid ICU syntax')
    i += m[0].length
    return m[0].trim()
  }
  function message(depth) {
    if (depth > 6) throw Error('ICU nesting too deep')
    const named = [], ordered = []
    while (i < text.length && text[i] !== '}') {
      if (text[i] === '{') {
        i++
        const name = take(/^\s*\w*\s*/)
        if (text[i] === '}') {
          i++
          if (name) named.push(name)
          else ordered.push('{}')
          continue
        }
        if (!name) throw Error('Missing parameter')
        take(/^,\s*plural\s*,\s*/)
        const branches = []
        while (i < text.length && text[i] !== '}') {
          const key = take(/^(?:=\d+|one|other|zero|two|few|many)\s*/)
          take(/^\{/)
          branches.push([key,message(depth + 1)])
          take(/^\}\s*/)
        }
        take(/^\}/)
        if (!branches.some(([k])=>k==='other') || new Set(branches.map(([k])=>k)).size!==branches.length)
          throw Error('Invalid plural selectors')
        if (compactPlural) {
          // Chinese can collapse a plural to a single variable.
          if (branches.some(([, [vars,tokens]])=>tokens.length || vars.some(v=>v!==name))) throw Error('Invalid variable')
          named.push(name)
        } else named.push(JSON.stringify([name,branches]))
      } else if (text[i] === '%') {
        const token = take(/^%(?:\d+\$[a-zA-Z]|[a-zA-Z%])?/)
        if (token.includes('$')) named.push(token)
        else ordered.push(token)
      } else i++
    }
    return [named.sort(),ordered]
  }
  const tree = message(0)
  if (i !== text.length) throw Error('Unexpected closing brace')
  return JSON.stringify(tree)
}

// Distinguish a broken apostrophe, separator or ellipsis from an actual
// question. The character list in filename validation includes a literal '?'.
export function sourceProblem(row,reference='') {
  const en = row.en.replace('* ? "', '')
  if (/\w\?\w|\s\?\s|\uFFFD/.test(en) ||
      (en.endsWith('?') && /(?:…|\.{3})$/.test(reference))) {
    return 'Check unexpected punctuation in English.'
  }
  // HarmonyOS also uses manually substituted {} slots. Compare them with
  // the base client resource rather than banning those slots outright.
  if (row.id.startsWith('harmonyos.') && reference &&
      row.en.split('{}').length !== reference.split('{}').length) {
    return 'Check anonymous placeholders against the base resource.'
  }
  return ''
}

export function problem(row,text,locale='es') {
  if (typeof text !== 'string' || !text.trim()) return 'Enter a translation.'
  if (text.length > 5000 || /[\u0000-\u0008\u000b-\u001f]/.test(text)) return 'Invalid text or length.'
  if (row.id?.startsWith(installerPrefix)) {
    // One literal Inno Setup assignment per line. %1 and %2 are distinct
    // parameters, not bare percent signs. %n is a line break.
    const tokens = s => (s.match(/%[0-9]+|%n|%%|%/g) ?? []).sort().join('|')
    if (/[\r\n{}\u2028\u2029]/.test(text) || text.trim() !== text ||
        tokens(row.en) !== tokens(text)) return 'Keep installer placeholders and %n. Use a single line without braces.'
    return ''
  }
  try {
    const zh = locale==='zh-cn' || locale==='zh-hk'
    const compact = zh && row.en.includes(', plural,')
    if (signature(row.en,compact) !== signature(text,compact)) return 'Check placeholders, % signs and plural branches.'
  } catch { return 'Check braces and plural syntax.' }
  if (row.en.trimEnd().split('\n').length !== text.trimEnd().split('\n').length) return 'Keep the original line breaks.'
  return ''
}

export function inScope(row,scope,includeShared=true) {
  if (!scope) return true
  if (row.harmonyKey) return scope === 'common' || includeShared
  return row.id.startsWith(scope+'.')
}

export function fileName({locale,scope,kind}) {
  return [locale,scope==='all'?'':scope,kind==='full'?'':'changes','json'].filter(Boolean).join('.')
}

export function packet(locale,rows,base,changes,full=false,scope='all',includeState=true) {
  return {
    format:'sonawave-1', locale, scope, kind:full?'full':'changes',
    entries:rows.filter(r=>full || (Object.hasOwn(changes,r.id) &&
      (includeState || changes[r.id].text!==(base[r.id] ?? empty).text))).map(row=>{
      const {id,en} = row
      const before = base[id] ?? empty
      const v = changes[id] ?? before
      const entry = {id,en,harmonyKey:row.harmonyKey,group:row.group,hint:row.hint,
        revision:before.revision ?? 'new',text:v.text}
      if (includeState) entry.state = v.state
      if (v.previousSource) entry.previousSource = v.previousSource
      return entry
    })
  }
}

// Keep the CLI message readable and pass the template to the web editor.
function importError(key,id,reason) {
  const detail = key.replace('{id}',()=>String(id))
  return Object.assign(new Error(reason ? detail+' · '+reason : detail), {key,id,reason})
}

// Validate the whole file before applying any change. A full backup carries
// unchanged rows too. Those must never undo someone else's recent changes.
export function merge(file,locale,rows,base,local={}) {
  if (file?.format !== 'sonawave-1' || file.locale !== locale ||
      !['all','common','flutter','flutter-only','harmonyos','harmonyos-only'].includes(file.scope) ||
      !['full','changes'].includes(file.kind) || !Array.isArray(file.entries) ||
      file.entries.length > rows.length) throw importError('Wrong format or language. Select the matching language first.')
  const index = new Map(rows.map(r=>[r.id,r]))
  const next = {...local}
  const seen = new Set()
  for (const entry of file.entries) {
    const {id,en,text,state,revision} = entry
    const row = index.get(id)
    if (!row || seen.has(id)) throw importError('Unknown or duplicate key: {id}',id)
    seen.add(id)
    const current = base[id] ?? empty
    if (!row.en || (file.scope !== 'all' && !inScope(row,file.scope.split('-')[0],!file.scope.endsWith('-only'))))
      throw importError('Key outside export scope: {id}',id)
    const textOnly = !Object.hasOwn(entry,'state')
    if (same(entry,current) || (textOnly && (text===current.text || text===local[id]?.text))) continue
    if (row.en !== en || revision !== (current.revision ?? 'new')) throw importError('The source or published translation changed: {id}',id)
    if (local[id] && local[id].text!==text) throw importError('Local edit conflicts with {id}. Export your edits first.',id)
    const error = problem(row,text,locale)
    const status = textOnly || (text !== current.text && state === current.state && state !== 'reviewed') ? 'edited' : state
    if (error || !['edited','reviewed'].includes(status)) throw importError('{id}',id,error || 'Invalid review state.')
    // Equal text can safely gain approval, never undo an existing local approval.
    if (local[id]?.state !== 'reviewed') next[id] = {text,state:status}
  }
  return next
}
