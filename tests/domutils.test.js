import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';
import { parseDocument } from 'htmlparser2';
import sanitizeHtml from 'sanitize-html';
import { optimize } from 'svgo';

const require = createRequire(import.meta.url);
const svgoRequire = createRequire(require.resolve('svgo'));
const cssSelectRequire = createRequire(svgoRequire.resolve('css-select'));
const htmlparserRequire = createRequire(require.resolve('htmlparser2'));

describe.each([
  ['css-select', cssSelectRequire],
  ['htmlparser2', htmlparserRequire],
])('%s domutils dependency', (_name, resolveFromConsumer) => {
  it('resolves a patched version and filters nested nodes', async () => {
    const path = resolveFromConsumer.resolve('domutils');
    const { version } = JSON.parse(readFileSync(new URL('../package.json', pathToFileURL(path))));
    expect(version.split('.').map(Number)).toEqual([4, expect.any(Number), expect.any(Number)]);
    expect(Number(version.split('.')[1])).toBeGreaterThanOrEqual(1);

    const { removeSubsets } = await import(path);
    const document = parseDocument('<div><span>one</span><span>two</span></div>');
    const parent = document.children[0];
    expect(removeSubsets([parent.children[0], parent, parent.children[1]])).toEqual([parent]);
  });

  it('does not multiply feed items for nested entries', async () => {
    const { getFeed } = await import(resolveFromConsumer.resolve('domutils'));
    const document = parseDocument(
      '<rss><channel><item><title>outer</title><item><title>inner</title><media:content url="https://example.com/image.jpg"/></item></item></channel></rss>',
      { xmlMode: true }
    );
    const feed = getFeed(document.children);
    expect(feed.items).toHaveLength(1);
    expect(feed.items[0].media).toHaveLength(1);
  });

  it('handles a wide set of sibling nodes without quadratic parent traversal', async () => {
    const { removeSubsets } = await import(resolveFromConsumer.resolve('domutils'));
    let parentReads = 0;
    const parent = { parent: null };
    const nodes = Array.from({ length: 1000 }, () => ({
      get parent() {
        parentReads += 1;
        return parent;
      },
    }));

    expect(removeSubsets([...nodes])).toEqual(nodes);
    expect(parentReads).toBeLessThan(10000);
  });
});

it('preserves css-select queries with the overridden dependency', () => {
  const { selectAll } = cssSelectRequire('css-select');
  const document = parseDocument('<div><p class="a">one</p><p class="b"><b>two</b></p></div>');
  const matches = selectAll('div > p:nth-child(2):has(b)', document.children);
  expect(matches.map((node) => node.attribs.class)).toEqual(['b']);
});

it('preserves sanitization and SVG selector optimization', () => {
  expect(sanitizeHtml('<p>safe<script>alert(1)</script><a href="javascript:alert(1)">link</a></p>'))
    .toBe('<p>safe<a>link</a></p>');
  const result = optimize(
    '<svg xmlns="http://www.w3.org/2000/svg"><style>g .shape { fill: red }</style><g><rect class="shape" width="10" height="10"/></g></svg>'
  );
  expect(result.data).toContain('fill:red');
});
