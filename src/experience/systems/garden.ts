import * as T from 'three';
import {gsap} from 'gsap';
import layout from '../../config/office-layout.json';
import {readStored, writeStored} from '../../state/storage';
import {materials} from '../assets/materials';
import {canTip} from '../assets/factories/props';
import {prefersReducedMotion} from '../core/motion';
import type {OfficeWorld} from '../world/buildOffice';

const STORAGE_KEY = 'office.garden.v1';
/** Seconds of open-tab time before the herbs start to droop, and until they are fully wilted. */
const WILT_START = 90;
const WILT_FULL = 600;
/** Seconds after watering while the soil still looks wet. */
const SOIL_DRY = 45;
/** After a watering, clicks are ignored for this long. */
const COOLDOWN_MS = 20_000;
const SAVE_EVERY = 15;
const HERBS = ['herb-1', 'herb-2', 'herb-3'];
const DROPS = 48;
const GRAVITY = 4.5;
const DRY_LEAF = new T.Color('#8a7a3c');
const DRY_SOIL = new T.Color('#7a6249');
const WET_SOIL = new T.Color('#21170f');
const POUR_SECONDS = 0.75;

type Tinted = {material: T.MeshStandardMaterial; base: T.Color};

type Herb = {group: T.Group; x: number; lean: number; tints: Tinted[]; relief: {v: number}; pop: {v: number}};

const smooth = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
};

/** The window herbs: they get thirsty while the tab is open, droop and dry out, and a watering can brings them back. */
export class Garden {
  private readonly herbs: Herb[] = [];
  private readonly soil?: Tinted;
  private readonly planter?: T.Group;
  private readonly can?: T.Group;
  private readonly canParent?: T.Object3D;
  private readonly tip = new T.Vector3();
  private readonly drops: T.InstancedMesh;
  private readonly dropState = Array.from({length: DROPS}, () => ({alive: false, p: new T.Vector3(), v: new T.Vector3()}));
  private readonly matrix = new T.Matrix4();
  private readonly hidden = new T.Matrix4().makeScale(0, 0, 0);
  private readonly soak = {v: 0};
  private thirst = 0;
  private sinceSave = 0;
  private emit = 0;
  private last = 0;
  private soilY = 0;
  private pouring = false;
  private timeline?: gsap.core.Timeline;
  private cooldownUntil = 0;
  private colorKey = '';
  private animate = true;

  constructor(scene: T.Scene, private readonly world: OfficeWorld) {
    const saved = readStored(STORAGE_KEY);
    const thirst = typeof saved === 'object' && saved !== null ? (saved as {thirst?: unknown}).thirst : 0;
    this.thirst = typeof thirst === 'number' && Number.isFinite(thirst) && thirst > 0 ? thirst : 0;
    this.animate = !prefersReducedMotion();

    const planter = world.objects.get('herb-planter');
    this.planter = planter;
    const soilMesh = planter?.children.find((o): o is T.Mesh => o instanceof T.Mesh && o.material === materials.soil);
    if (soilMesh) this.soil = this.tint(soilMesh);
    HERBS.forEach((id, i) => {
      const group = world.objects.get(id);
      if (!group) return;
      const tints: Tinted[] = [];
      group.traverse(o => {
        if (o instanceof T.Mesh) tints.push(this.tint(o));
      });
      this.herbs.push({group, x: group.position.x + (planter?.position.x ?? 0), lean: i % 2 ? 1 : -1, tints, relief: {v: 0}, pop: {v: 0}});
    });

    // The can lives in the layout; it is only attached to the window while it is pouring, so it never blocks a click.
    this.can = world.objects.get('watering-can');
    this.canParent = this.can?.parent ?? undefined;
    this.can?.removeFromParent();
    this.can?.traverse(o => {
      if (o instanceof T.Mesh) o.raycast = () => {};
    });

    this.drops = new T.InstancedMesh(
      new T.IcosahedronGeometry(0.014, 0),
      new T.MeshStandardMaterial({color: 0xa8d8ff, emissive: 0x4a98f0, emissiveIntensity: 1.3, transparent: true, opacity: 0.85}),
      DROPS,
    );
    this.drops.raycast = () => {};
    this.drops.frustumCulled = false;
    for (let i = 0; i < DROPS; i++) this.drops.setMatrixAt(i, this.hidden);
    scene.add(this.drops);

    document.addEventListener('visibilitychange', this.onVisibility);
    this.apply(true);
  }

  /** Waters the herbs. Returns 'busy' while a watering runs or just ended. */
  water(): 'ok' | 'busy' {
    const now = performance.now();
    if (this.timeline || now < this.cooldownUntil || !this.herbs.length) return 'busy';
    this.cooldownUntil = now + COOLDOWN_MS;
    const can = this.can;
    if (!can || !this.canParent || !this.animate) {
      this.finish();
      return 'ok';
    }

    this.planter?.getWorldPosition(this.tip);
    this.soilY = this.tip.y + 0.19;
    const pose = (layout.assets.find(a => a.id === 'watering-can')?.position ?? [0, 0, 0]) as [number, number, number];
    const [, y, z] = pose;
    const tilt = -0.75;
    this.canParent.add(can);
    can.position.set(this.herbs[0].x + 1.1, y + 0.18, z);
    can.rotation.set(0, 0, 0);

    const tl = gsap.timeline({onComplete: () => this.finish()});
    this.timeline = tl;
    tl.to(can.position, {x: this.herbs[0].x, y, duration: 0.6, ease: 'power2.out'});
    tl.to(can.rotation, {x: tilt, duration: 0.35, ease: 'power2.out'});
    this.herbs.forEach((herb, i) => {
      if (i) tl.to(can.position, {x: herb.x, duration: 0.45, ease: 'power2.inOut'});
      tl.call(() => {
        this.pouring = true;
      });
      tl.to(herb.relief, {v: 1, duration: POUR_SECONDS, ease: 'power1.inOut'});
      tl.to(this.soak, {v: 1, duration: POUR_SECONDS * 0.8}, '<');
      tl.fromTo(herb.pop, {v: 0}, {v: 1, duration: 0.5, ease: 'elastic.out(1, 0.45)'}, `>-${POUR_SECONDS * 0.35}`);
      tl.call(
        () => {
          this.pouring = false;
        },
        undefined,
        '>',
      );
    });
    tl.to(can.rotation, {x: 0, duration: 0.35, ease: 'power2.inOut'});
    tl.to(can.position, {x: this.herbs[this.herbs.length - 1].x + 1.1, y: y + 0.18, duration: 0.6, ease: 'power2.in'});
    return 'ok';
  }

  /** Called every frame with a millisecond timestamp. */
  update(nowMs: number) {
    const dt = this.last ? Math.min(0.25, (nowMs - this.last) / 1000) : 0;
    this.last = nowMs;
    if (document.visibilityState === 'visible' && !this.timeline) this.thirst += dt;
    this.sinceSave += dt;
    if (this.sinceSave >= SAVE_EVERY) this.save();

    this.updateDrops(dt);
    this.apply(false, nowMs / 1000);
  }

  dispose() {
    document.removeEventListener('visibilitychange', this.onVisibility);
    this.timeline?.kill();
    this.herbs.forEach(h => {
      gsap.killTweensOf(h.relief);
      gsap.killTweensOf(h.pop);
    });
    gsap.killTweensOf(this.soak);
    this.can?.traverse(o => {
      if (o instanceof T.Mesh) o.geometry.dispose();
    });
    this.save();
  }

  private tint(mesh: T.Mesh): Tinted {
    const material = (mesh.material as T.MeshStandardMaterial).clone();
    mesh.material = material;
    return {material, base: material.color.clone()};
  }

  private finish() {
    this.timeline?.kill();
    this.timeline = undefined;
    this.pouring = false;
    this.can?.removeFromParent();
    this.thirst = 0;
    this.soak.v = 0;
    this.herbs.forEach(h => (h.relief.v = 0));
    this.save();
    this.apply(true);
  }

  private save() {
    this.sinceSave = 0;
    writeStored(STORAGE_KEY, {thirst: Math.round(this.thirst)});
  }

  private onVisibility = () => {
    if (document.visibilityState === 'hidden') this.save();
    else this.last = 0;
  };

  /** 0 = healthy, 1 = fully wilted. */
  private get wilt() {
    return smooth((this.thirst - WILT_START) / (WILT_FULL - WILT_START));
  }

  /** Writes the current state onto the herbs and the soil: lean, height, leaf colour, soil darkness, a little idle sway. */
  private apply(force: boolean, seconds = 0) {
    const wilt = this.wilt;
    const wet = Math.max(this.soak.v, Math.max(0, 1 - this.thirst / SOIL_DRY));
    const key = [wilt, wet, ...this.herbs.map(h => h.relief.v)].map(n => n.toFixed(3)).join();
    const recolour = force || key !== this.colorKey;
    this.colorKey = key;
    if (!this.animate && !recolour) return;

    this.herbs.forEach((herb, i) => {
      const w = wilt * (1 - herb.relief.v);
      const pop = herb.pop.v;
      const sway = this.animate ? Math.sin(seconds * 1.1 + i * 1.7) * 0.015 * (1 - w) + Math.sin(seconds * 14) * 0.07 * Math.abs(pop) * Math.max(0, 1 - Math.abs(pop) * 0.5) : 0;
      herb.group.scale.y = (1 - 0.16 * w) * (1 + 0.1 * pop);
      herb.group.rotation.x = sway;
      herb.group.rotation.z = herb.lean * w * 0.2 + sway * 0.6;
      if (recolour) for (const t of herb.tints) t.material.color.copy(t.base).lerp(DRY_LEAF, w * 0.85);
    });
    if (recolour && this.soil) this.soil.material.color.copy(this.soil.base).lerp(DRY_SOIL, wilt * 0.9).lerp(WET_SOIL, wet);
  }

  private updateDrops(dt: number) {
    const can = this.can;
    if (this.pouring && can?.parent && dt > 0) {
      can.updateWorldMatrix(true, false);
      const spout = canTip(...(layout.assets.find(a => a.id === 'watering-can')!.dimensions as [number, number, number]));
      const direction = new T.Vector3(0, 0, -1).transformDirection(can.matrixWorld);
      this.tip.copy(spout).applyMatrix4(can.matrixWorld);
      this.emit += dt * 85;
      while (this.emit >= 1) {
        this.emit -= 1;
        const drop = this.dropState.find(d => !d.alive);
        if (!drop) break;
        drop.alive = true;
        drop.p.copy(this.tip);
        drop.v.copy(direction).multiplyScalar(0.25 + Math.random() * 0.15);
        drop.v.x += (Math.random() - 0.5) * 0.08;
        drop.v.z += (Math.random() - 0.5) * 0.08;
        drop.v.y = -0.15;
      }
    }
    let any = false;
    this.dropState.forEach((d, i) => {
      if (!d.alive) return;
      any = true;
      d.v.y -= GRAVITY * dt;
      d.p.addScaledVector(d.v, dt);
      if (d.p.y <= this.soilY) {
        d.alive = false;
        this.drops.setMatrixAt(i, this.hidden);
      } else this.drops.setMatrixAt(i, this.matrix.makeTranslation(d.p.x, d.p.y, d.p.z));
    });
    if (any || dt === 0) this.drops.instanceMatrix.needsUpdate = true;
  }
}
