import test from 'node:test';
import assert from 'node:assert/strict';
import { getProducts } from '../src/services/productService.js';

test('retorna o array products da resposta', async (t) => {
  const products = [{ id: 1, title: 'Produto', price: 10 }];
  t.mock.method(globalThis, 'fetch', async (url) => {
    assert.equal(url, 'https://dummyjson.com/products?limit=6');
    return new Response(JSON.stringify({ products, total: 100 }));
  });
  assert.deepEqual(await getProducts(), products);
});

test('rejeita uma resposta HTTP com erro', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => new Response('', { status: 503 }));
  await assert.rejects(getProducts(), /HTTP: 503/);
});
