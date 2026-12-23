/** Run "node scripts/contributors.mjs" with GitHub CLI installed to refresh both READMEs. */
import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const contributors = JSON.parse(execFileSync('gh', [
  'api', '--paginate', '--slurp', 'repos/Tlntin/SonaWave-Release/contributors?per_page=100'
], { encoding: 'utf8' })).flat().filter(user => user.type === 'User')
if (!contributors.length) throw Error('No contributors returned')

const columns = Math.min(8, contributors.length)
const width = columns * 100
const height = Math.ceil(contributors.length / columns) * 104
const cards = []
for (const [i, { login, id }] of contributors.entries()) {
  if (!/^[a-z0-9-]+$/i.test(login) || !Number.isSafeInteger(id)) throw Error('Unexpected user')
  const avatar = execFileSync('curl', ['-fsSL', '--max-time', '25',
    `https://avatars.githubusercontent.com/u/${id}?s=128&v=4`])
  const type = avatar[0] === 0xff ? 'jpeg' : avatar[0] === 0x89 ? 'png' : ''
  if (!type) throw Error(`Unexpected avatar format for ${login}`)
  const size = Math.min(12, 148 / login.length)
  cards.push(`  <g transform="translate(${i % columns * 100} ${Math.floor(i / columns) * 104})">
    <image x="18" y="8" width="64" height="64" clip-path="url(#avatar)" xlink:href="data:image/${type};base64,${avatar.toString('base64')}"/>
    <text x="50" y="91" font-size="${size}">${login}</text>
  </g>`)
}
writeFileSync(new URL('../CONTRIBUTORS.svg', import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" text-anchor="middle" font-family="Arial, sans-serif" fill="#737986">
  <defs><clipPath id="avatar"><circle cx="50" cy="40" r="32"/></clipPath></defs>
${cards.join('\n')}
</svg>
`)
