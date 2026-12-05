// Self-check for the pure ambient helpers (Node strips the TS types; the module only has type imports).
import assert from 'node:assert/strict';
import {DEFAULT_SETTINGS, formatHour, isDay, normalizeSettings, SCENES} from '../src/domain/ambient.ts';

assert.deepEqual(normalizeSettings(undefined), DEFAULT_SETTINGS);
assert.deepEqual(normalizeSettings('lixo'), DEFAULT_SETTINGS);
const n = normalizeSettings({mainLevel: 9, deskLevel: -1, warmth: 'x', rgb: 'red', hour: 30, rain: 1, window: false});
assert.equal(n.mainLevel, 1);
assert.equal(n.deskLevel, 0);
assert.equal(n.warmth, DEFAULT_SETTINGS.warmth);
assert.equal(n.rgb, DEFAULT_SETTINGS.rgb);
assert.equal(n.hour, 24);
assert.equal(n.rain, false);
assert.equal(n.window, false);
assert.equal(normalizeSettings({hour: null}).hour, null);
assert.equal(normalizeSettings({hour: 0}).hour, 0);
assert.equal(formatHour(18.5), '18:30');
assert.equal(formatHour(24), '00:00');
assert.equal(isDay(13), true);
assert.equal(isDay(23), false);
for (const scene of SCENES) assert.deepEqual(normalizeSettings({...DEFAULT_SETTINGS, ...scene.settings}), {...DEFAULT_SETTINGS, ...scene.settings}, scene.id);
console.log(`Ambiente válido: ${SCENES.length} cenas.`);
