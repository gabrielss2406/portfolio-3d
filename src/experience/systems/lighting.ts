import * as T from 'three';
import {gsap} from 'gsap';

export const MAIN_LIGHT_ON = 18;
export const DESK_LIGHT_ON = 1.1;

const WARM_LIGHT = new T.Color(0xffd5a1);
const COOL_LIGHT = new T.Color(0xcfe0ff);
const NIGHT_SKY = new T.Color(0x17172e);
const DAY_SKY = new T.Color(0xd9806e);
const OVERCAST = new T.Color(0x56607a);

/** Room lights plus the day/night cycle that drives sun, ambient and the window sky. */
export class Lighting {
  readonly main = new T.PointLight(0xffd5a1, MAIN_LIGHT_ON, 12, 2);
  readonly desk = new T.PointLight(0xffd5a1, DESK_LIGHT_ON, 3);
  private readonly sun = new T.DirectionalLight(0xffe4c2, 3);
  private readonly ambient = new T.HemisphereLight(0xc4b5fd, 0x564333, 2);
  /** Hour of day (0–24); null follows the visitor's clock. */
  private hour: number | null = null;
  /** 1 = window open (outside light fully in), 0 = closed; eases between the two. */
  private outside = 1;
  /** Rain turns the sky outside the window a flat grey-blue. */
  rainy = false;

  constructor(scene: T.Scene) {
    this.main.position.set(0, 2.72, 0.3);
    this.desk.position.set(-1.05, 1.26, -1.65);

    this.sun.position.set(4, 6, 2);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(1024, 1024);
    Object.assign(this.sun.shadow.camera, {left: -5, right: 5, top: 5, bottom: -5});
    this.sun.shadow.bias = -0.0006;

    const fill = new T.DirectionalLight(0xc4b5fd, 1.8);
    fill.position.set(-4, 4, 5);
    const purple = new T.PointLight(0x7c3aed, 9, 6);
    purple.position.set(0, 1.2, -1.8);
    const shelfGlow = new T.PointLight(0xff9a3c, 4, 3);
    shelfGlow.position.set(-2.03, 1.3, -1.3);

    scene.add(this.main, this.desk, this.sun, this.ambient, fill, purple, shelfGlow);
  }

  /** warmth: 0 = warm … 1 = cool. */
  setMain(on: boolean, level: number, warmth: number) {
    this.main.intensity = on ? MAIN_LIGHT_ON * level : 0;
    this.main.color.copy(WARM_LIGHT).lerp(COOL_LIGHT, warmth);
  }

  setDesk(on: boolean, level: number) {
    this.desk.intensity = on ? DESK_LIGHT_ON * level : 0;
  }

  setHour(hour: number | null) {
    this.hour = hour;
  }

  setWindowOpen(open: boolean) {
    gsap.to(this, {outside: open ? 1 : 0, duration: 0.8, ease: 'power2.inOut'});
  }

  dispose() {
    gsap.killTweensOf(this);
  }

  update(sky?: T.Mesh) {
    const hour = this.hour ?? new Date().getHours() + new Date().getMinutes() / 60;
    const day = Math.max(0, Math.sin(((hour - 6) / 12) * Math.PI));
    // The sun crosses the sky from the window side (east) at 6h to the opposite side at 18h; it stays low outside that.
    const angle = Math.min(Math.max((hour - 6) / 12, 0), 1) * Math.PI;
    this.sun.position.set(Math.cos(angle) * 6, 1.5 + Math.sin(angle) * 5, 2);
    this.sun.intensity = (0.25 + day * 1.6) * this.outside;
    this.ambient.intensity = 0.6 + day * this.outside;
    if (sky) (sky.material as T.MeshBasicMaterial).color.copy(NIGHT_SKY).lerp(DAY_SKY, day).lerp(OVERCAST, this.rainy ? 0.6 : 0);
  }
}
