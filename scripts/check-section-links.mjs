import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../src/domain/sectionLinks.ts', import.meta.url), 'utf8');
const {outputText} = ts.transpileModule(source, {
  compilerOptions: {module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022},
});
const {SECTION_LINKS, actionFromHash} = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);
for (const [section, action] of Object.entries(SECTION_LINKS)) {
  assert.equal(actionFromHash(`#${section}`), action);
}
assert.equal(actionFromHash('#Experi%C3%AAncia'), 'content.experience');
assert.equal(actionFromHash('#forma%C3%A7%C3%A3o'), 'content.education');
for (const fragment of ['', '#', '#inexistente', '#__proto__', '#constructor', '#%ZZ', '#https://example.com']) {
  assert.equal(actionFromHash(fragment), null, fragment);
}
console.log('Links válidos: 9 seções, acentos, maiúsculas e fragmentos inválidos.');
