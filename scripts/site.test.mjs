import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeSiteUrl } from './site.mjs';

test('preserves a project subdirectory when resolving localized pages', () => {
  for (const input of ['https://example.com/portfolio', 'https://example.com/portfolio/']) {
    const site = normalizeSiteUrl(input);
    assert.equal(site.pathname, '/portfolio/');
    assert.equal(
      new URL('pt-br/#contact', site).href,
      'https://example.com/portfolio/pt-br/#contact',
    );
  }
});

test('supports root hosting and removes query and fragment from the public base', () => {
  assert.equal(normalizeSiteUrl('https://example.com').href, 'https://example.com/');
  assert.equal(
    normalizeSiteUrl('https://example.com/work/?preview=1#main').href,
    'https://example.com/work/',
  );
});

test('rejects a non-web deployment URL', () => {
  assert.throws(() => normalizeSiteUrl('file:///tmp/site'), /HTTP/);
  assert.throws(() => normalizeSiteUrl('not a URL'));
});
