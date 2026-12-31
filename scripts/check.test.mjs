import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const check = fileURLToPath(new URL('./check.mjs', import.meta.url))
const skills = fileURLToPath(new URL('../skills/', import.meta.url))

function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), 'skill-d-check-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  cpSync(skills, dir, { recursive: true })
  return dir
}

function run(dir) {
  return spawnSync(process.execPath, [check, dir], { encoding: 'utf8' })
}

test('other globally installed skills are outside the comparison', t => {
  const dir = fixture(t)
  mkdirSync(join(dir, 'other'))
  writeFileSync(join(dir, 'other/SKILL.md'), 'unrelated')
  const result = run(dir)
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /installed copies match/)
})

test('extra, missing and modified files in a managed skill fail the check', t => {
  const dir = fixture(t)
  const extra = join(dir, 'implement/obsolete-reference.md')
  writeFileSync(extra, 'stale')
  const stale = run(dir)
  assert.equal(stale.status, 1)
  assert.match(stale.stderr, /implement.*extra.*obsolete-reference\.md/)
  rmSync(extra)

  const config = join(dir, 'implement/agents/openai.yaml')
  rmSync(config)
  const missing = run(dir)
  assert.equal(missing.status, 1)
  assert.match(missing.stderr, /implement.*missing.*openai\.yaml/)

  writeFileSync(config, 'modified')
  const modified = run(dir)
  assert.equal(modified.status, 1)
  assert.match(modified.stderr, /Content differs: implement.*openai\.yaml/)
})

test('how-d nested references and upstream MIT license are validated', t => {
  const dir = fixture(t)
  const rubric = join(dir, 'how-d/references/critique-rubric.md')
  rmSync(rubric)
  const missing = run(dir)
  assert.equal(missing.status, 1)
  assert.match(missing.stderr, /how-d.*missing.*critique-rubric\.md/)

  writeFileSync(rubric, 'tampered')
  const modified = run(dir)
  assert.equal(modified.status, 1)
  assert.match(modified.stderr, /Content differs: how-d.*critique-rubric\.md/)

  const dir2 = fixture(t)
  const license = join(dir2, 'how-d/LICENSE')
  writeFileSync(license, 'MIT License\n\nCopyright (c) 2026 Someone Else\n')
  const badLicense = run(dir2)
  assert.equal(badLicense.status, 1)
  assert.match(badLicense.stderr, /Content differs: how-d.*LICENSE/)
})
