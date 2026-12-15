import * as T from 'three';
import {profile} from '../../content/profile';
import {resolveTheme} from '../../domain/ambient';
import type {SceneSettings} from '../../domain/types';
import {setRgbColor, setRgbLevel} from '../assets/materials';
import {CameraController} from '../camera/CameraController';
import {Highlighter} from '../input/highlight';
import {Hotspots} from '../input/hotspots';
import {Picking} from '../input/picking';
import {Lighting} from '../systems/lighting';
import {Rain} from '../systems/weather';
import {Seasonal} from '../systems/seasonal';
import {Garden} from '../systems/garden';
import {MugPush} from '../systems/mugPush';
import {ScreenStage} from '../systems/screenStage';
import {buildOffice, type OfficeWorld} from '../world/buildOffice';
import {SHADE_OPEN} from '../assets/factories/nature';
import {gsap} from 'gsap';
import {prefersReducedMotion} from './motion';

/** Screens at the PC: looking at any of them turns the chair toward the desk. */
const DESK_SCREENS = new Set(['main-monitor', 'small-monitor', 'laptop', 'wall-display']);

/** Where the seated camera looks from the sofa (toward the desk) and from the desk chair (at the main monitor). */
const SOFA_LOOK = new T.Vector3(0.1, 0.9, -1.5);
const CHAIR_LOOK = new T.Vector3(-0.14, 1.0, -1.9);

/**
 * Framework-free 3D engine. The UI talks to it only through the methods below:
 * apply / focus / home / highlight / setHotspotLayer / dispose.
 */
export class OfficeEngine {
  private readonly scene = new T.Scene();
  private readonly renderer = new T.WebGLRenderer({antialias: true, alpha: true});
  private readonly cameraCtl: CameraController;
  private readonly lighting = new Lighting(this.scene);
  private readonly rain = new Rain(this.scene);
  private readonly seasonal = new Seasonal(this.scene);
  private readonly garden: Garden;
  private readonly stage = new ScreenStage(this.scene);
  private readonly world: OfficeWorld;
  private readonly introTweens: gsap.core.Tween[];
  private readonly highlighter = new Highlighter();
  private readonly hotspots = new Hotspots();
  private readonly picking: Picking;
  private readonly observer: ResizeObserver;
  private readonly mugPush: MugPush | undefined;
  private windowOpen = true;
  private frame = 0;
  private disposed = false;
  private paused = false;
  private season: SceneSettings['season'] = 'auto';
  private nextThemeCheck = 0;
  private gymTween: gsap.core.Tween | undefined;

  constructor(
    private readonly host: HTMLElement,
    onAction: (action: string, id: string) => void,
    onHover: (name: string) => void,
  ) {
    const r = this.renderer;
    r.setPixelRatio(Math.min(devicePixelRatio, 1.8));
    r.shadowMap.enabled = true;
    r.shadowMap.type = T.PCFSoftShadowMap;
    r.toneMapping = T.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.15;
    host.appendChild(r.domElement);

    this.cameraCtl = new CameraController(r.domElement);
    this.world = buildOffice(this.scene, prefersReducedMotion());
    this.introTweens = [...this.world.tweens];
    this.garden = new Garden(this.scene, this.world);
    const mug = this.world.objects.get('coffee-mug');
    this.mugPush = mug && new MugPush(mug, this.world.tweens);

    this.picking = new Picking(r.domElement, () => this.cameraCtl.active, this.scene, {
      onAction,
      onHover: (name, object) => {
        onHover(name);
        this.highlighter.set(object);
      },
    });
    this.observer = new ResizeObserver(() => this.resize());
    this.observer.observe(host);
    this.resize();
    this.loop();
  }

  /** Mirrors the UI settings into the scene (lights, RGB colour, time of day, rain, season). */
  apply(s: SceneSettings) {
    this.lighting.setMain(s.main, s.mainLevel, s.warmth);
    this.lighting.setDesk(s.desk, s.deskLevel);
    this.lighting.setHour(s.hour);
    setRgbColor(s.rgb);
    setRgbLevel(s.rgbLevel);
    this.rain.setActive(s.rain);
    this.lighting.rainy = s.rain;
    this.season = s.season;
    this.seasonal.set(resolveTheme(s.season, new Date(), profile.birthday));
    this.setWindow(s.window);
  }

  /** Lowers or raises the window shade and fades the outside light in step. */
  private setWindow(open: boolean) {
    if (open === this.windowOpen) return;
    this.windowOpen = open;
    this.lighting.setWindowOpen(open);
    const shade = this.object('window')?.getObjectByName('shade');
    if (shade) this.world.tweens.push(gsap.to(shade.scale, {y: open ? SHADE_OPEN : 1, duration: prefersReducedMotion() ? 0 : 0.8, ease: 'power2.inOut'}));
  }

  object(id: string): T.Group | undefined {
    return this.world.objects.get(id);
  }

  /** Pushes the coffee-table mug one step; true once it has fallen. */
  pushMug(): boolean {
    return this.mugPush?.push() ?? false;
  }

  /** Small settling wobble, keeping the lowest point on the floor. */
  nudgeDumbbell(id: string) {
    const dumbbell = this.object(id);
    if (!dumbbell || this.gymTween?.isActive() || prefersReducedMotion()) return;
    const restY = dumbbell.position.y;
    const restZ = dumbbell.rotation.z;
    const bounds = new T.Box3().setFromObject(dumbbell);
    const floorY = bounds.min.y;
    const motion = {angle: 0};
    this.gymTween = gsap.to(motion, {
      keyframes: [{angle: 0.1, duration: 0.12}, {angle: -0.045, duration: 0.18}, {angle: 0.018, duration: 0.16}, {angle: 0, duration: 0.18}],
      ease: 'power1.inOut',
      onUpdate: () => {
        dumbbell.rotation.z = restZ + motion.angle;
        dumbbell.position.y = restY;
        bounds.setFromObject(dumbbell);
        dumbbell.position.y += floorY - bounds.min.y;
      },
      onComplete: () => {
        dumbbell.position.y = restY;
        dumbbell.rotation.z = restZ;
      },
    });
  }

  /** Flies the camera onto a seat; the desk chair also swivels to face the desk. Returns false if the seat is missing. */
  sit(id: 'sofa' | 'chair'): boolean {
    const seat = this.object(id);
    if (!seat) return false;
    const {x, z} = seat.position;
    if (id === 'sofa') this.cameraCtl.sit(new T.Vector3(x, 1.1, z - 0.05), SOFA_LOOK);
    else this.cameraCtl.sit(new T.Vector3(x, 1.2, z), CHAIR_LOOK);
    this.turnChair(id === 'chair');
    return true;
  }

  /** The chair rests turned away from the desk (layout rotation 180°) and swivels round to face it while someone sits. */
  private turnChair(towardDesk: boolean) {
    const chair = this.object('chair');
    if (!chair) return;
    this.world.tweens.push(gsap.to(chair.rotation, {y: towardDesk ? 0 : Math.PI, duration: prefersReducedMotion() ? 0 : 0.9, ease: 'power2.inOut', overwrite: true}));
  }

  focus(id: string, zoom?: number) {
    const g = this.object(id);
    if (!g) return;
    const center = new T.Box3().setFromObject(g).getCenter(new T.Vector3());
    if (Number.isFinite(center.x)) {
      this.turnChair(false);
      this.cameraCtl.focusOn(center, zoom);
    }
  }

  /**
   * Zooms straight onto a named screen plane of an asset and starts pinning the layer set with bindScreenLayer onto
   * it. Returns the screen's aspect ratio and a promise for the end of the camera move, or null if there is no such plane.
   */
  focusScreen(assetId: string, meshName: string, opts: {pull?: number; glow: number; fill?: number}): {aspect: number; done: Promise<void>} | null {
    // Deep links can focus before the drop-in ends; measure the screen at its final position.
    this.introTweens.splice(0).forEach(tween => tween.progress(1));
    const root = this.object(assetId);
    const focus = root && this.stage.focus(root, meshName, opts);
    if (!focus) return null;
    // Working at the PC (any of its screens) the chair faces the desk; elsewhere it rests turned away.
    this.turnChair(DESK_SCREENS.has(assetId));
    this.picking.enabled = false;
    return {aspect: focus.width / focus.height, done: this.cameraCtl.focusScreen(focus.center, focus.normal, focus.width, focus.height, opts.fill)};
  }

  /** The HTML element that gets pinned onto the focused screen (its CSS size is the screen's logical resolution). */
  bindScreenLayer(layer: HTMLElement | undefined) {
    this.stage.layer = layer;
  }

  /** Waters the window herbs (can, water, soil, leaves); 'busy' while it runs or just ended. */
  waterPlants(): 'ok' | 'busy' {
    return this.garden.water();
  }

  /** True while the camera is in a seat (desk chair or sofa). */
  get seated(): boolean {
    return this.cameraCtl.isSeated;
  }

  home() {
    this.turnChair(false);
    this.stage.release();
    this.picking.enabled = true;
    this.cameraCtl.home();
  }

  highlight(id: string | null) {
    this.highlighter.set((id && this.object(id)) || null);
  }

  setHotspotLayer(layer: HTMLElement | undefined) {
    this.hotspots.layer = layer;
  }

  dispose() {
    this.disposed = true;
    this.gymTween?.kill();
    this.highlighter.clear();
    cancelAnimationFrame(this.frame);
    this.observer.disconnect();
    this.world.tweens.forEach(t => t.kill());
    this.cameraCtl.dispose();
    this.stage.dispose();
    this.garden.dispose();
    this.lighting.dispose();
    this.picking.dispose();
    this.scene.traverse(o => {
      if (!(o instanceof T.Mesh || o instanceof T.Points)) return;
      o.geometry.dispose();
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
        if (m.map) m.map.dispose();
        m.dispose();
      }
    });
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }

  /** Stops drawing the scene (it keeps its last frame) while a full-screen reader covers it, so the reader's own animations get the whole frame budget. */
  setPaused(paused: boolean) {
    this.paused = paused;
  }

  private resize() {
    const w = this.host.clientWidth;
    const h = this.host.clientHeight;
    if (!w || !h) return;
    this.cameraCtl.resize(w, h);
    this.renderer.setSize(w, h);
    if (this.paused) this.renderer.render(this.scene, this.cameraCtl.active);
  }

  private loop = () => {
    if (this.disposed) return;
    this.frame = requestAnimationFrame(this.loop);
    if (this.paused) return;
    this.lighting.update(this.object('window')?.getObjectByName('sky') as T.Mesh | undefined);
    this.rain.update();
    this.seasonal.update(performance.now() / 1000);
    this.garden.update(performance.now());
    // A tab left open past midnight (or past the edge of a holiday window) switches to the right decoration without a reload.
    if (performance.now() > this.nextThemeCheck) {
      this.nextThemeCheck = performance.now() + 60_000;
      this.seasonal.set(resolveTheme(this.season, new Date(), profile.birthday));
    }
    this.cameraCtl.update();
    const camera = this.cameraCtl.active;
    camera.updateMatrixWorld();
    this.stage.pin(camera, this.host.clientWidth, this.host.clientHeight);
    this.hotspots.project(this.host.clientWidth, this.host.clientHeight, camera, this.world.objects);
    this.renderer.render(this.scene, camera);
  };
}
