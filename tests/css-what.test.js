import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';
import { optimize } from 'svgo';

const require = createRequire(import.meta.url);
const svgoRequire = createRequire(require.resolve('svgo'));
const cssSelectRequire = createRequire(svgoRequire.resolve('css-select'));

describe.each([
  ['svgo', svgoRequire],
  ['css-select', cssSelectRequire],
])('%s selector parser', (_name, resolveFromConsumer) => {
  it('preserves escaped delimiters and rejects raw rule boundaries', async () => {
    const { parse, stringify } = await import(resolveFromConsumer.resolve('css-what'));

    expect(stringify(parse('.scope\\{\\} body'))).toBe('.scope\\{\\} body');
    expect(() => parse('.scope }body{color:red}x')).toThrow();
    expect(stringify(parse('.scope > .shape'))).toBe('.scope > .shape');
  });
});

it('optimizes styled SVGs using the overridden selector parser', () => {
  const result = optimize(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><style>.shape { fill: red }</style><rect class="shape" width="10" height="10"/></svg>'
  );

  expect(result.data).toContain('fill:red');
  expect(result.data).toContain('<path');
});
