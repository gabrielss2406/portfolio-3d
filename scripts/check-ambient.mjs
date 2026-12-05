// Self-check for the pure ambient helpers (Node strips the TS types; the module only has type imports).
import assert from 'node:assert/strict';
import {DEFAULT_SETTINGS, easterDate, formatHour, isDay, normalizeSettings, resolveTheme, SCENES, themeOn} from '../src/domain/ambient.ts';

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
// Easter (month is 0-based) and the themes' ±7-day windows.
for (const [year, month, day] of [[2024, 2, 31], [2025, 3, 20], [2026, 3, 5], [2027, 2, 28]]) assert.deepEqual(easterDate(year), {month, day}, `Páscoa ${year}`);
const on = (y, m, d, birthday) => themeOn(new Date(y, m - 1, d), birthday);
assert.equal(on(2026, 12, 17), null);
assert.equal(on(2026, 12, 18), 'natal');
assert.equal(on(2026, 12, 25), 'natal');
assert.equal(on(2027, 1, 1), 'natal');
assert.equal(on(2027, 1, 2), null);
assert.equal(on(2026, 10, 23), null);
assert.equal(on(2026, 10, 24), 'halloween');
assert.equal(on(2026, 11, 7), 'halloween');
assert.equal(on(2026, 11, 8), null);
// Carnaval 2026 is Tuesday 17 Feb (Easter 5 Apr - 47 days); Páscoa 2026 is 5 Apr.
assert.equal(on(2026, 2, 10), 'carnaval');
assert.equal(on(2026, 2, 24), 'carnaval');
assert.equal(on(2026, 2, 9), null);
assert.equal(on(2026, 2, 25), null);
assert.equal(on(2026, 3, 29), 'pascoa');
assert.equal(on(2026, 4, 12), 'pascoa');
assert.equal(on(2026, 4, 13), null);
assert.equal(on(2026, 6, 17, '06-24'), 'aniversario');
assert.equal(on(2026, 7, 1, '06-24'), 'aniversario');
assert.equal(on(2026, 7, 2, '06-24'), null);
assert.equal(on(2026, 6, 24), null, 'sem aniversário configurado, nunca ativa');
assert.equal(on(2026, 6, 24, 'lixo'), null);
assert.equal(on(2026, 12, 5), null);
const today = new Date(2026, 11, 25);
assert.equal(resolveTheme('auto', today), 'natal');
assert.equal(resolveTheme('off', today), null);
assert.equal(resolveTheme('halloween', today), 'halloween');
// Saves from before the themes stored a boolean; both mean "by date".
assert.equal(normalizeSettings({season: true}).season, 'auto');
assert.equal(normalizeSettings({season: false}).season, 'auto');
assert.equal(normalizeSettings({season: 'pascoa'}).season, 'pascoa');
assert.equal(normalizeSettings({season: 'off'}).season, 'off');
assert.equal(normalizeSettings({season: 'xmas'}).season, 'auto');
for (const scene of SCENES) assert.deepEqual(normalizeSettings({...DEFAULT_SETTINGS, ...scene.settings}), {...DEFAULT_SETTINGS, ...scene.settings}, scene.id);
console.log(`Ambiente válido: ${SCENES.length} cenas.`);
