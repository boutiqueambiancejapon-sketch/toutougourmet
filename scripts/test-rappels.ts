// Tests des dates des rappels de soin. Lancer : npx tsx scripts/test-rappels.ts
import assert from 'node:assert/strict'
import { addMonths, nextDue, occurrences, type ReminderRow } from '../lib/compte/rappels'

const r = (o: Partial<ReminderRow>): ReminderRow => ({ id: 'a', kind: 'vermifuge', label: 'Vermifuge', note: null, dueOn: '2026-01-31', everyMonths: null, email: true, ...o })
assert.equal(addMonths('2026-01-31', 1), '2026-02-28')
assert.equal(addMonths('2026-11-15', 3), '2027-02-15')
assert.equal(nextDue({ dueOn: '2026-01-10', everyMonths: 3 }, '2026-12-19'), '2027-01-10')
assert.equal(nextDue({ dueOn: '2026-12-20', everyMonths: 1 }, '2026-12-20'), '2026-12-20')
const occ = occurrences([r({ dueOn: '2026-12-23', everyMonths: 1 }), r({ id: 'b', dueOn: '2027-03-14', everyMonths: 12 })], '2026-12-19', '2027-12-01')
assert.equal(occ.length, 13)
assert.equal(occ[0].date, '2026-12-23')
assert.equal(occurrences([r({ dueOn: '2026-10-01' })], '2026-12-19', '2027-12-01').length, 0)
console.log('ok - rappels')
