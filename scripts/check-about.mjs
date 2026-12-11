import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import ts from 'typescript';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';

// Compile the shared component in memory, without adding a test dependency.
async function moduleUrl(path, replacements = {}) {
  let source = await readFile(new URL(path, import.meta.url), 'utf8');
  for (const [from, to] of Object.entries(replacements)) source = source.replace(from, to);
  const {outputText} = ts.transpileModule(source, {
    compilerOptions: {module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022},
  });
  const resolved = outputText.replace('"react/jsx-runtime"', JSON.stringify(import.meta.resolve('react/jsx-runtime')));
  return `data:text/javascript;base64,${Buffer.from(resolved).toString('base64')}`;
}

const profile = await moduleUrl('../src/content/profile.ts');
const content = await moduleUrl('../src/content/about.ts');
const component = await moduleUrl('../src/features/profile/About.tsx', {
  "'react'": JSON.stringify(import.meta.resolve('react')),
  "'../../content/profile'": JSON.stringify(profile),
  "'../../content/about'": JSON.stringify(content),
});
// JSX runtime is injected by TypeScript after source imports are resolved.
const compiled = Buffer.from(component.split(',')[1], 'base64').toString()
  .replace('"react/jsx-runtime"', JSON.stringify(import.meta.resolve('react/jsx-runtime')));
const {About, revealTopic} = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`);
const html = renderToStaticMarkup(React.createElement(React.Fragment, null,
  React.createElement(About), React.createElement(About)));
assert.equal((html.match(/role="tablist"/g) ?? []).length, 2);
assert.equal((html.match(/role="tabpanel"/g) ?? []).length, 4);
assert.equal((html.match(/aria-selected="true"/g) ?? []).length, 2);
assert.equal((html.match(/<details[ >]/g) ?? []).length, 6);
assert.equal((html.match(/<details[^>]* open=""/g) ?? []).length, 2, 'First work topic starts expanded');
const groups = [...html.matchAll(/<details name="([^"]+)"/g)].map(match => match[1]);
assert.equal(groups.length, 6, 'Every topic belongs to a native exclusive accordion');
assert.equal(new Set(groups).size, 2, 'Accordion groups are independent per About instance');
for (const group of new Set(groups)) assert.equal(groups.filter(name => name === group).length, 3);
assert.ok(html.includes('/images/interests/botafogo.png'), 'Uses the actual local crest');
assert.ok(html.includes('>Jogos</span>'), 'Game shelf uses the general category');
const {favoriteGames} = await import(content);
assert.deepEqual(favoriteGames, ['Stardew Valley', 'Football Manager']);
const crest = await readFile(new URL('../public/images/interests/botafogo.png', import.meta.url));
assert.equal(crest.subarray(1, 4).toString(), 'PNG', 'Crest asset must be a PNG');
assert.equal((html.match(/aria-pressed=/g) ?? []).length, 8);
const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(match => match[1]);
assert.equal(new Set(ids).size, ids.length, 'Component instances must have unique IDs');
for (const match of html.matchAll(/aria-(?:controls|labelledby)="([^"]+)"/g)) {
  assert.ok(ids.includes(match[1]), `Missing ARIA target: ${match[1]}`);
}
assert.equal((html.match(/hidden=""/g) ?? []).length, 2, 'Personal tab starts hidden');
console.log('Sobre válido: duas instâncias, abas, tópicos, interesses e referências ARIA.');

const icons = await moduleUrl('../src/components/icons.tsx');
const dialogUrl = await moduleUrl('../src/components/AboutDialog.tsx', {
  "'react'": JSON.stringify(import.meta.resolve('react')),
  "'./icons'": JSON.stringify(icons),
});
const {AboutDialog} = await import(dialogUrl);
const dialogHtml = renderToStaticMarkup(React.createElement(AboutDialog,
  {title: 'Sobre', onClose() {}}, React.createElement(About)));
assert.ok(/<dialog\s/.test(dialogHtml), 'About uses a native modal dialog');
assert.ok(dialogHtml.includes('aria-label="Fechar sobre"'));
const labelId = dialogHtml.match(/aria-labelledby="([^"]+)"/)?.[1];
assert.ok(labelId && dialogHtml.includes(`id="${labelId}"`), 'Dialog label resolves to its heading');
assert.ok(dialogHtml.includes('class="about-profile"'), 'Dialog includes the shared About');
console.log('Janela Sobre válida: dialog nativo, título associado e controle de fechar.');

globalThis.requestAnimationFrame = callback => { callback(0); return 0; };
globalThis.matchMedia = () => ({matches: false});
const scrolls = [];
const container = {scrollTop: 100, scrollTo: value => scrolls.push(value),
  getBoundingClientRect: () => ({top: 0, bottom: 500}),
  querySelector: () => ({getBoundingClientRect: () => ({bottom: 60})})};
const topic = {open: true, isConnected: true, closest: () => container,
  parentElement: {getAnimations: () => []}, getClientRects: () => [1],
  getBoundingClientRect: () => ({top: 350, bottom: 650, height: 300})};
await revealTopic(topic);
assert.deepEqual(scrolls.pop(), {top: 266, behavior: 'smooth'}, 'Scroll enough to reveal the bottom');
topic.getBoundingClientRect = () => ({top: 100, bottom: 300, height: 200});
await revealTopic(topic);
assert.equal(scrolls.length, 0, 'Visible topic does not move the scroll');
globalThis.matchMedia = () => ({matches: true});
topic.getBoundingClientRect = () => ({top: 150, bottom: 750, height: 600});
await revealTopic(topic);
assert.deepEqual(scrolls.pop(), {top: 178, behavior: 'instant'}, 'Tall topic aligns below tabs without reduced-motion animation');
topic.open = false;
await revealTopic(topic);
assert.equal(scrolls.length, 0, 'Closing a topic does not scroll');
topic.open = true;
topic.closest = () => null;
await revealTopic(topic);
assert.equal(scrolls.length, 0, 'Classic mode does not scroll the page');
console.log('Rolagem válida: overflow, tópico visível, tópico alto, fechamento, modo clássico e reduced motion.');
