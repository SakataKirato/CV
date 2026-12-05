// 全チャプター（ch01.md, ch02.md, ...）をビルドし、チャプター一覧のトップページを作る
//   dist/index.html  … チャプター一覧
//   dist/ch01/ …       第1章のスライド（公開URL：<BASE>ch01/）
// BASE は公開先のパス。GitHub Pages（https://sakatakirato.github.io/CV/）なら /CV/
import { execSync } from 'node:child_process'
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const BASE = process.env.BASE ?? '/CV/'
const chapters = readdirSync('.').filter(f => /^ch\d+\.md$/.test(f)).sort()

rmSync('dist', { recursive: true, force: true })

const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

const info = chapters.map((file) => {
  const name = file.replace(/\.md$/, '')
  execSync(`pnpm exec slidev build ${file} --base ${BASE}${name}/ --out dist/${name}`, { stdio: 'inherit' })

  // 先頭の設定（--- で囲まれた部分）と、表紙の見出し・サブタイトルを読む
  const [, head = '', body = ''] = readFileSync(file, 'utf8').split(/^---$/m)
  const get = key => head.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))?.[1].trim()
  const lines = body.split('\n').map(l => l.trim()).filter(Boolean)
  const h1 = lines.findIndex(l => l.startsWith('# '))
  return {
    name,
    course: get('course') ?? '',
    lecture: get('lecture') ?? name.replace(/\D/g, ''),
    title: h1 >= 0 ? lines[h1].slice(2) : name,
    subtitle: h1 >= 0 && lines[h1 + 1] && !lines[h1 + 1].startsWith('---') ? lines[h1 + 1] : '',
  }
})

const course = info[0]?.course ?? ''
const cards = info.map(c => `
    <a class="card" href="${c.name}/">
      <div class="no">Chapter ${String(c.lecture).padStart(2, '0')}</div>
      <div class="title">${esc(c.title)}</div>
      <div class="sub">${esc(c.subtitle)}</div>
    </a>`).join('')

writeFileSync('dist/index.html', `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(course)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Noto+Sans+JP:wght@400;700&family=JetBrains+Mono&display=swap" rel="stylesheet">
<style>
  :root { --ink: #1b1f2a; --soft: #5b6170; --paper: #f7f5f0; --r: #d9483b; --g: #2f9e6e; --b: #2f6fd0; }
  * { box-sizing: border-box; }
  body { margin: 0; min-height: 100vh; background: var(--paper); color: var(--ink);
    font-family: Inter, 'Noto Sans JP', sans-serif; }
  .bar { display: flex; height: 6px; } .bar i { flex: 1; } .bar i:nth-child(1) { background: var(--r); }
  .bar i:nth-child(2) { background: var(--g); } .bar i:nth-child(3) { background: var(--b); }
  main { max-width: 960px; margin: 0 auto; padding: 64px 24px; }
  h1 { font-size: 2.2rem; margin: 0 0 8px; }
  .lead { color: var(--soft); margin: 0 0 40px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 20px; }
  .card { display: block; padding: 22px; background: #fff; border-radius: 10px; border-top: 4px solid var(--b);
    color: inherit; text-decoration: none; box-shadow: 0 1px 3px rgba(0,0,0,.06); transition: transform .15s, box-shadow .15s; }
  .card:hover { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(0,0,0,.08); }
  .no { font-family: 'JetBrains Mono', monospace; font-size: .8rem; color: var(--b); }
  .title { font-size: 1.3rem; font-weight: 700; margin: 6px 0; }
  .sub { font-size: .9rem; color: var(--soft); }
</style>
</head>
<body>
<div class="bar"><i></i><i></i><i></i></div>
<main>
  <h1>${esc(course)}</h1>
  <p class="lead">講義スライド</p>
  <div class="grid">${cards}
  </div>
</main>
</body>
</html>
`)

console.log(`\nbuilt ${info.length} chapter(s) + index.html (base ${BASE})`)
