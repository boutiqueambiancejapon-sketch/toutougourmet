// Tests du carnet partagé (créneaux, reste de la ration, déjà donné). Lancer : npx tsx scripts/test-carnet.ts
import assert from 'node:assert/strict'
import { alreadyGiven, mealSlots, parseLog, rationLeft, type LogEntry } from '../lib/compte/carnet'
import { accessWindow, canManage, dayShort, seesAddresses, weekOf } from '../lib/compte/famille'

const e = (o: Partial<LogEntry>): LogEntry => ({ id: 'x', userId: 'u', authorName: 'Léa', kind: 'repas', slot: 'matin', grams: 115, minutes: null, label: null, time: '7 h 40', ...o })
assert.deepEqual(mealSlots(2), ['matin', 'soir'])
assert.deepEqual(mealSlots(3), ['matin', 'midi', 'soir'])
assert.deepEqual(mealSlots(null), ['matin', 'soir'])
const day = [e({}), e({ id: 'y', kind: 'friandise', slot: null, grams: 12, authorName: 'Hugo' }), e({ id: 'z', kind: 'promenade', slot: null, grams: null, minutes: 45 })]
const r = rationLeft(235, mealSlots(2), day)
assert.equal(r.left, 108)
assert.deepEqual(r.todo, ['soir'])
assert.equal(r.perMeal, 108)
assert.equal(alreadyGiven(day, 'matin')?.authorName, 'Léa')
assert.equal(alreadyGiven(day, 'soir'), null)
assert.equal(rationLeft(100, ['matin', 'soir'], [e({ grams: 150 })]).left, 0)
assert.equal(rationLeft(null, ['matin', 'soir'], day).left, null)
const f = (o: Record<string, string>) => { const fd = new FormData(); for (const [k, v] of Object.entries(o)) fd.set(k, v); return fd }
assert.equal(parseLog(f({ kind: 'repas', slot: 'midi' }), 2).errors.slot, 'Choisis le repas.')
assert.equal(parseLog(f({ kind: 'repas', slot: 'soir', grams: '110' }), 2).input?.grams, 110)
assert.ok(parseLog(f({ kind: 'promenade' }), 2).errors.minutes)
assert.equal(parseLog(f({ kind: 'promenade', minutes: '30', grams: '50' }), 2).input?.grams, null)
assert.ok(parseLog(f({ kind: 'soin' }), 2).errors.label)
assert.ok(parseLog(f({ kind: 'bidon' }), 2).errors.kind)
const sitter = { role: 'dogsitter' as const, startsOn: '2026-12-26', endsOn: '2027-01-02' }
assert.equal(accessWindow(sitter, '2026-12-25'), 'pas-encore')
assert.equal(accessWindow(sitter, '2026-12-26'), 'ouvert')
assert.equal(accessWindow(sitter, '2027-01-02'), 'ouvert')
assert.equal(accessWindow(sitter, '2027-01-03'), 'fini')
assert.equal(accessWindow({ role: 'famille', startsOn: null, endsOn: null }, '2030-01-01'), 'ouvert')
assert.equal(seesAddresses('dogsitter'), false)
assert.equal(seesAddresses('famille'), true)
assert.equal(canManage('famille'), false)
assert.equal(canManage('coproprietaire'), true)
assert.deepEqual(weekOf('2026-12-19'), ['2026-12-14', '2026-12-15', '2026-12-16', '2026-12-17', '2026-12-18', '2026-12-19', '2026-12-20'])
assert.equal(weekOf('2026-12-21')[0], '2026-12-21')
assert.equal(dayShort('2026-12-21'), 'Lun 21')
console.log('ok - carnet et famille')
