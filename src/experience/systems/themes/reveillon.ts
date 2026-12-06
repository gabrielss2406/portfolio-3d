import * as T from 'three';
import {balloons, confetti, glow, part, pennantBanner, streamer, type Decor} from './parts';

const COLORS = ['gold', 'silver', 'white'];
const FLAG_COLORS = ['#e0b062', '#d6d9e6', '#f7f3ea'];
const TABLE_TOP = 0.438;

// Window slab where the fireworks burst (same place as the rain and snow: between the glass and the sky).
const SKY = {x: 2.7, zCenter: 0.02, zRange: 0.6, yCenter: 1.72, yRange: 0.45};
const BURSTS = 3;
const SPARKS = 16;
const CYCLE = 3.6;
const SPARK_COLORS = [0xffd27a, 0xff6fa8, 0x7dd6ff, 0x9dff9d, 0xffffff];

/** The year the banner wishes for: the one that starts next (or the current one in early January). */
const newYear = (date = new Date()) => (date.getMonth() >= 6 ? date.getFullYear() + 1 : date.getFullYear());

function flute(g: T.Object3D, x: number, z: number) {
  part(g, new T.CylinderGeometry(0.016, 0.016, 0.004, 10), 'silver', x, TABLE_TOP + 0.002, z);
  part(g, new T.CylinderGeometry(0.003, 0.003, 0.05, 6), 'silver', x, TABLE_TOP + 0.028, z);
  part(g, new T.CylinderGeometry(0.026, 0.013, 0.075, 10), 'glass', x, TABLE_TOP + 0.09, z).castShadow = false;
  part(g, new T.CylinderGeometry(0.02, 0.012, 0.03, 10), 'partyYellow', x, TABLE_TOP + 0.07, z).castShadow = false;
}

/** Réveillon: gold and silver streamers and balloons, a "FELIZ <ano>" banner, a champagne bottle and flutes, and fireworks outside the window. */
export function reveillon(): Decor {
  const group = new T.Group();

  const ribbons = streamer(group, COLORS, 17);

  const banner = pennantBanner(`FELIZ ${newYear()}`, FLAG_COLORS);
  // the wall display tops out at 2.44 m: the pennants hang from the string at the top
  banner.position.set(0.05, 2.62, -2.1);
  group.add(banner);

  confetti(group, 120, 31, COLORS);
  const bob = balloons(group, -2.35, 0.55, ['gold', 'silver', 'white', 'gold', 'silver']);

  // champagne and two flutes on the free back strip of the coffee table
  part(group, new T.CylinderGeometry(0.03, 0.034, 0.17, 10), 'treeGreen', 0.12, TABLE_TOP + 0.085, 0.47);
  part(group, new T.CylinderGeometry(0.012, 0.03, 0.05, 10), 'treeGreen', 0.12, TABLE_TOP + 0.195, 0.47);
  part(group, new T.CylinderGeometry(0.013, 0.013, 0.03, 8), 'gold', 0.12, TABLE_TOP + 0.235, 0.47);
  flute(group, 0.34, 0.47);
  flute(group, 0.43, 0.49);

  // fireworks: a few bursts that expand and fade in the window, each in its own colour
  const sparks = new T.InstancedMesh(new T.IcosahedronGeometry(0.012, 0), new T.MeshBasicMaterial({color: 0xffffff}), BURSTS * SPARKS);
  sparks.raycast = () => {};
  sparks.frustumCulled = false;
  const matrix = new T.Matrix4();
  const hidden = new T.Matrix4().makeScale(0, 0, 0);
  const color = new T.Color();
  const bursts = Array.from({length: BURSTS}, (_, b) => ({z: SKY.zCenter + (b - 1) * SKY.zRange * 0.7, y: SKY.yCenter + ((b * 0.37) % 1 - 0.4) * SKY.yRange, offset: b * (CYCLE / BURSTS), hue: b}));
  const drawSparks = (t: number) => {
    bursts.forEach((burst, b) => {
      const phase = (((t + burst.offset) % CYCLE) / CYCLE) % 1;
      const cycle = Math.floor((t + burst.offset) / CYCLE);
      const live = phase < 0.55;
      const progress = phase / 0.55;
      const radius = 0.32 * (1 - Math.pow(1 - progress, 2));
      const size = Math.max(0, 1 - progress * progress);
      for (let i = 0; i < SPARKS; i++) {
        const index = b * SPARKS + i;
        if (!live) {
          sparks.setMatrixAt(index, hidden);
          continue;
        }
        const a = (i / SPARKS) * Math.PI * 2;
        const sag = progress * progress * 0.08;
        sparks.setMatrixAt(index, matrix.compose(new T.Vector3(SKY.x, burst.y + Math.sin(a) * radius - sag, burst.z + Math.cos(a) * radius), new T.Quaternion(), new T.Vector3(size, size, size)));
        sparks.setColorAt(index, color.setHex(SPARK_COLORS[(cycle + burst.hue) % SPARK_COLORS.length]));
      }
    });
    sparks.instanceMatrix.needsUpdate = true;
    if (sparks.instanceColor) sparks.instanceColor.needsUpdate = true;
  };
  drawSparks(0);
  group.add(sparks);

  const warm = glow(0xffd27a, 1.5, 3, 0.4, 1.1, 0.5);
  const flash = glow(0xff9ad5, 0.5, 2.5, 2.3, 1.7, 0.0);

  return {
    group,
    lights: [warm, flash],
    update: t => {
      bob(t);
      ribbons.forEach((ribbon, i) => (ribbon.rotation.z = Math.sin(t * 1.3 + i) * 0.1));
      drawSparks(t);
      const pulse = Math.max(0, Math.sin(((t % CYCLE) / CYCLE) * Math.PI * 2));
      flash.intensity = 0.3 + pulse * 1.6;
      warm.intensity = 1.4 + Math.sin(t * 2) * 0.15;
    },
  };
}
