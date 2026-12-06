import * as T from 'three';
import {gsap} from 'gsap';
import {quadMatrix3d} from '../core/homography';

const PULL_DISTANCE = 0.22;
const GLOW_INTENSITY = 1.1;
/** Paper and cards seen from above sit 0.35 m under their glow light, which would wash the print out. */
const FLAT_GLOW_INTENSITY = 0.12;

export type ScreenFocus = {center: T.Vector3; normal: T.Vector3; width: number; height: number};

/**
 * Everything that makes the focused screen part of the object: the HTML layer pinned onto its plane,
 * the rack unit sliding out, and the light the screen casts on its surroundings.
 */
export class ScreenStage {
  layer?: HTMLElement;
  private screen?: {mesh: T.Mesh; width: number; height: number};
  private pulled?: T.Object3D;
  private readonly glow = new T.PointLight(0xffffff, 0, 3, 2);

  constructor(scene: T.Scene) {
    scene.add(this.glow);
  }

  /** Targets a named plane of `root`; `pull` slides the unit group with that name out of its parent. */
  focus(root: T.Object3D, meshName: string, opts: {pull?: number; glow: number}): ScreenFocus | null {
    const mesh = root.getObjectByName(meshName);
    if (!(mesh instanceof T.Mesh) || !(mesh.geometry instanceof T.PlaneGeometry)) return null;
    const {width: planeW, height: planeH} = mesh.geometry.parameters;

    const unit = opts.pull === undefined ? undefined : root.getObjectByName(`unit-${opts.pull}`);
    this.setPulled(unit);

    // Measure with the unit already slid out, so the camera aims where the screen will end up.
    const restZ = unit?.position.z ?? 0;
    if (unit) unit.position.z = PULL_DISTANCE;
    mesh.updateWorldMatrix(true, false);
    const at = (x: number, y: number) => mesh.localToWorld(new T.Vector3(x, y, 0));
    const center = at(0, 0);
    const normal = new T.Vector3(0, 0, 1).transformDirection(mesh.matrixWorld);
    const width = at(planeW / 2, 0).distanceTo(at(-planeW / 2, 0));
    const height = at(0, planeH / 2).distanceTo(at(0, -planeH / 2));
    if (unit) unit.position.z = restZ;

    this.screen = {mesh, width: planeW, height: planeH};
    this.glow.color.set(opts.glow);
    this.glow.position.copy(center).addScaledVector(normal, 0.35);
    gsap.to(this.glow, {intensity: meshName === 'screen-top' ? FLAT_GLOW_INTENSITY : GLOW_INTENSITY, duration: 0.8});
    return {center, normal, width, height};
  }

  release() {
    this.screen = undefined;
    this.setPulled(undefined);
    gsap.to(this.glow, {intensity: 0, duration: 0.4});
  }

  /** Writes the CSS matrix that lays the layer over the screen plane as seen by `camera`. */
  pin(camera: T.Camera, viewportW: number, viewportH: number) {
    const {screen, layer} = this;
    if (!screen || !layer) return;
    const hw = screen.width / 2;
    const hh = screen.height / 2;
    const corners = [
      [-hw, hh],
      [hw, hh],
      [hw, -hh],
      [-hw, -hh],
    ].map(([x, y]) => {
      const p = screen.mesh.localToWorld(new T.Vector3(x, y, 0)).project(camera);
      return {x: ((p.x + 1) / 2) * viewportW, y: ((1 - p.y) / 2) * viewportH};
    });
    layer.style.transform = quadMatrix3d(layer.offsetWidth, layer.offsetHeight, corners);
  }

  dispose() {
    gsap.killTweensOf(this.glow);
    if (this.pulled) gsap.killTweensOf(this.pulled.position);
  }

  private setPulled(unit: T.Object3D | undefined) {
    if (unit === this.pulled) return;
    if (this.pulled) gsap.to(this.pulled.position, {z: 0, duration: 0.5, ease: 'power2.inOut'});
    if (unit) gsap.to(unit.position, {z: PULL_DISTANCE, duration: 0.6, ease: 'power2.out'});
    this.pulled = unit;
  }
}
