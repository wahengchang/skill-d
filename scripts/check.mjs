// Check the source tree, and optionally its installed copies. No dependencies.
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join, resolve, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const source = join(root, 'skills')
const installed = process.argv[2] && resolve(process.argv[2])
const read = path => readFileSync(path, 'utf8')
const expected = [
  'code-review', 'codebase-design', 'diagnosing-bugs', 'domain-modeling',
  'grill-with-docs', 'grilling', 'handoff', 'implement',
  'improve-codebase-architecture', 'pr', 'prototype', 'tdd', 'to-spec', 'to-tickets'
]
const outputs = {
  'grill-with-docs': 'decisions.md',
  'domain-modeling': 'decisions.md',
  'to-spec': 'spec.md',
  'to-tickets': 'issues/',
  'prototype': 'prototype/',
  'diagnosing-bugs': 'debug/',
  'handoff': '.scratch/handoffs/',
  'improve-codebase-architecture': '.scratch/reports/'
}

function checkLinks(path, scope) {
  const prose = read(path).replace(/^```[^\n]*\n[\s\S]*?^```\s*$/gm, '')
  for (const [, ref] of prose.matchAll(/\[[^\]\n]*\]\(([^)\n]+)\)/g)) {
    if (/^(https?:|#)/.test(ref)) continue
    const dest = resolve(dirname(path), ref.split('#')[0])
    const rel = relative(scope, dest)
    assert(rel !== '..' && !rel.startsWith('..' + sep), path + ' escapes its scope via ' + ref)
    assert(statSync(dest).isFile(), path + ' links to ' + ref)
  }
}

checkLinks(join(root, 'README.md'), root)
const dirs = readdirSync(source, {withFileTypes: true}).filter(d => d.isDirectory())
assert.deepEqual(dirs.map(d => d.name).sort(), expected)
let count = 0
for (const name of expected) {
  const dir = join(source, name)
  const skill = read(join(dir, 'SKILL.md'))
  const meta = skill.split(/^---$/m)[1]
  assert.equal(meta.match(/^name: (.+)$/m)?.[1], name)
  assert.match(meta, /^description: .+/m)
  assert.equal(read(join(dir, 'LICENSE')), read(join(root, 'LICENSE')))
  const config = read(join(dir, 'agents/openai.yaml'))
  assert.equal(/disable-model-invocation: true/.test(meta), /allow_implicit_invocation: false/.test(config), name)
  if (outputs[name]) {
    assert(skill.includes('.scratch/') && skill.includes(outputs[name]), name + ' output path')
    assert(skill.includes('assigned project root'), name + ' project scope')
  }
  for (const file of readdirSync(dir, {recursive: true})) {
    const path = join(dir, file)
    if (!statSync(path).isFile()) continue
    if (file.endsWith('.md')) {
      checkLinks(path, dir)
      assert.doesNotMatch(read(path), /setup-matt-pocock-skills|\$TMPDIR|\/tmp\/|%TEMP%|OS temp directory/i, path)
    }
    if (installed) assert.equal(read(join(installed, name, file)), read(path), name + '/' + file)
    count++
  }
}
console.log('OK:', expected.length, 'skills,', count, 'files,', installed ? 'installed copies match' : 'source checks passed')
