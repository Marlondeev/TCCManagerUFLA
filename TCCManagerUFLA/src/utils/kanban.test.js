import test from 'node:test';
import assert from 'node:assert/strict';
import { moveTccToStatus } from './kanban.js';

test('move o TCC para um novo status sem alterar a lista original', () => {
  const tccs = [
    { id: 1, titulo: 'TCC A', status: '0' },
    { id: 2, titulo: 'TCC B', status: '1' },
  ];

  const result = moveTccToStatus(tccs, 1, '2');

  assert.equal(result.changed, true);
  assert.equal(result.tcc.status, '2');
  assert.equal(result.items[0].status, '2');
  assert.equal(tccs[0].status, '0');
});

test('não altera a lista ao soltar na coluna atual', () => {
  const tccs = [{ id: 1, titulo: 'TCC A', status: '0' }];

  const result = moveTccToStatus(tccs, 1, '0');

  assert.equal(result.changed, false);
  assert.equal(result.items, tccs);
});

test('não altera a lista quando o TCC não existe', () => {
  const tccs = [{ id: 1, titulo: 'TCC A', status: '0' }];

  const result = moveTccToStatus(tccs, 99, '2');

  assert.equal(result.changed, false);
  assert.equal(result.items, tccs);
  assert.equal(result.tcc, null);
});
