// Self-check for the pure ambient helpers (Node strips the TS types; the module only has type imports).
import assert from 'node:assert/strict';
import {DEFAULT_SETTINGS, easterDate, formatHour, isDay, normalizeSettings, resolveTheme, SCENES, THEMES, themeOn} from '../src/domain/ambient.ts';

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
// Réveillon (31/12) takes over from Natal when it is closer: Natal up to 28/12 (a tie goes to Natal), Réveillon from 29/12 to 7/1.
assert.equal(on(2026, 12, 24), 'natal');
assert.equal(on(2026, 12, 28), 'natal');
assert.equal(on(2026, 12, 29), 'reveillon');
assert.equal(on(2026, 12, 31), 'reveillon');
assert.equal(on(2027, 1, 1), 'reveillon');
assert.equal(on(2027, 1, 7), 'reveillon');
assert.equal(on(2027, 1, 8), null);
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
// Festa Junina (24/06) is on without a birthday, and the birthday wins the tie when it falls on the same day.
assert.equal(on(2026, 6, 24), 'junina', 'sem aniversário configurado, a junina vale');
assert.equal(on(2026, 6, 24, 'lixo'), 'junina');
assert.equal(on(2026, 6, 17), 'junina');
assert.equal(on(2026, 6, 16), null);
assert.equal(on(2026, 7, 1), 'junina');
assert.equal(on(2026, 6, 24, '06-24'), 'aniversario');
assert.equal(on(2026, 6, 20, '06-24'), 'aniversario', 'empate exato: o primeiro da lista vence');
// Dia do Programador: the 256th day (13 Sep, or 12 Sep in a leap year), with the same 7-day window.
assert.equal(on(2026, 9, 13), 'programador');
assert.equal(on(2026, 9, 6), 'programador');
assert.equal(on(2026, 9, 5), null);
assert.equal(on(2026, 9, 20), 'programador');
assert.equal(on(2026, 9, 21), null);
assert.equal(on(2028, 9, 12), 'programador');
assert.equal(on(2028, 9, 5), 'programador');
assert.equal(on(2028, 9, 4), null);
assert.equal(on(2028, 9, 19), 'programador');
assert.equal(on(2028, 9, 20), null);
// Impossible birthdays never activate (they used to roll over into the next month); 29 Feb counts as 1 Mar in common years.
assert.equal(on(2026, 4, 30, '04-31'), null);
assert.equal(on(2026, 3, 1, '02-30'), null);
assert.equal(on(2026, 8, 1, '13-01'), null);
assert.equal(on(2026, 8, 1, '00-10'), null);
assert.equal(on(2027, 3, 1, '02-29'), 'aniversario');
assert.equal(on(2028, 2, 29, '02-29'), 'aniversario');
// Every theme resolves on its own holiday, so THEMES covers them all.
assert.equal(new Set(THEMES.map(t => t.id)).size, THEMES.length);
const holidays = [['natal', 2026, 12, 25], ['reveillon', 2026, 12, 31], ['carnaval', 2026, 2, 17], ['pascoa', 2026, 4, 5], ['junina', 2026, 6, 24], ['halloween', 2026, 10, 31], ['programador', 2026, 9, 13]];
for (const [id, y, m, d] of holidays) assert.equal(on(y, m, d), id, id);
assert.equal(on(2026, 6, 24, '06-24'), 'aniversario');
assert.deepEqual([...holidays.map(h => h[0]), 'aniversario'].sort(), THEMES.map(t => t.id).sort());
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
