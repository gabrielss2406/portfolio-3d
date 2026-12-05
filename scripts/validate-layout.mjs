import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const layout = JSON.parse(readFileSync(new URL('../src/config/office-layout.json', import.meta.url), 'utf8'));
const map = new Map(layout.assets.map(a => [a.id, a]));
assert.equal(map.size, layout.assets.length, 'IDs duplicados');
const actions = new Set(['lighting.toggleMain','content.projects','content.terminal','content.experience','content.github','audio.controls','lighting.toggleDesk','content.contact','content.resume','content.architecture','lighting.rgbControls','environment.controls','window.toggle','plants.water','content.education','egg.botafogo','egg.timeTravel','content.about','egg.junimo','egg.gym','egg.mug','seat.sofa','seat.chair']);
for (const a of layout.assets) {
  assert(a.id && a.name, 'ID/nome ausente');
  assert(a.position.length === 3 && a.position.every(Number.isFinite), a.id + ': posição');
  assert(a.dimensions.length === 3 && a.dimensions.every(n => Number.isFinite(n) && (['light','system'].includes(a.model.strategy) ? n >= 0 : n > 0)), a.id + ': dimensões');
  assert(Number.isFinite(a.rotationYDegrees), a.id + ': rotação');
  assert(a.materials.every(m => Object.hasOwn(layout.materials, m)), a.id + ': material');
  assert(['procedural','blender-script','light','system'].includes(a.model.strategy), a.id + ': estratégia');
  assert(a.interaction === null || actions.has(a.interaction), a.id + ': ação');
  const seen = new Set([a.id]);
  let parent = a.parent;
  while (parent !== null) {
    assert(map.has(parent) && !seen.has(parent), a.id + ': pai inválido/ciclo');
    seen.add(parent); parent = map.get(parent).parent;
  }
}
console.log(`Layout válido: ${map.size} assets, ${layout.assets.filter(a => a.interaction).length} interativos.`);
