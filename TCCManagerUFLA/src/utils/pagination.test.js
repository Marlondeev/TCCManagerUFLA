import test from 'node:test';
import assert from 'node:assert/strict';
import { paginateItems } from './pagination.js';

test('divide os registros em páginas de 10 itens', () => {
  const items = Array.from({ length: 25 }, (_, index) => index + 1);

  const result = paginateItems(items, 2, 10);

  assert.deepEqual(result.items, [11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);
  assert.equal(result.currentPage, 2);
  assert.equal(result.totalPages, 3);
});

test('limita a página atual quando ela ultrapassa o total', () => {
  const items = Array.from({ length: 15 }, (_, index) => index + 1);

  const result = paginateItems(items, 4, 10);

  assert.equal(result.currentPage, 2);
  assert.deepEqual(result.items, [11, 12, 13, 14, 15]);
});

test('retorna a primeira página para uma lista vazia', () => {
  const result = paginateItems([], 3, 10);

  assert.equal(result.currentPage, 1);
  assert.equal(result.totalPages, 1);
  assert.deepEqual(result.items, []);
});
