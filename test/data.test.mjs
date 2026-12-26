// Run with: node --test
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const read = (file) => readFileSync(new URL(`../data/${file}`, import.meta.url), 'utf8')
const wilayas = JSON.parse(read('wilayas.json'))
const communes = JSON.parse(read('communes.json'))

test('69 wilayas, numbered 1 to 69', () => {
  assert.deepEqual(wilayas.map((w) => w.code), Array.from({ length: 69 }, (_, i) => i + 1))
})

test('1,541 communes, and each wilaya has the number it says', () => {
  assert.equal(communes.length, 1541)
  for (const w of wilayas) assert.equal(communes.filter((c) => c.wilaya_code === w.code).length, w.communes, w.name_fr)
})

test('the new wilayas have the number of communes set by Law 26-06', () => {
  const law = { 59: 12, 60: 8, 61: 5, 62: 4, 63: 4, 64: 6, 65: 10, 66: 8, 67: 21, 68: 23, 69: 7 }
  for (const [code, count] of Object.entries(law)) assert.equal(wilayas[code - 1].communes, count)
})

test('the previous division is the wilaya it was split from', () => {
  for (const c of communes) {
    const expected = c.wilaya_code > 58 ? wilayas[c.wilaya_code - 1].former_wilaya_code : c.wilaya_code
    assert.equal(c.wilaya_code_58, expected)
  }
})

test('official codes are unique and start with the wilaya number', () => {
  const coded = communes.filter((c) => c.code !== null)
  assert.equal(coded.length, 404)
  assert.equal(new Set(coded.map((c) => c.code)).size, 404)
  for (const c of coded) assert.equal(Number(c.code.slice(0, 2)), c.wilaya_code)
})

test('names are clean, and unique inside a wilaya', () => {
  for (const row of [...wilayas, ...communes]) {
    assert.match(row.name_ar, /^[\u0621-\u064a]+( [\u0621-\u064a]+)*$/)
    assert.match(row.name_fr, /^[A-Za-zÀ-ÿ']+( [A-Za-zÀ-ÿ']+)*$/)
  }
  assert.equal(new Set(communes.map((c) => c.wilaya_code + c.name_ar)).size, communes.length)
})

test('the CSV files hold the same rows as the JSON files', () => {
  for (const [name, rows] of [['wilayas', wilayas], ['communes', communes]]) {
    const lines = read(`${name}.csv`).replace(/^\ufeff/, '').trim().split('\n').slice(1)
    assert.deepEqual(lines, rows.map((r) => Object.values(r).map((v) => v ?? '').join(',')))
  }
})
