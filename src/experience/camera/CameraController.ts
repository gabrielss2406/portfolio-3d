import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {gsap} from 'gsap';
import layout from '../../config/office-layout.json';
import type {Vec3} from '../../domain/types';
import {prefersReducedMotion} from '../core/motion';

const HOME_TARGET = new T.Vector3(0, 1.12, 0);
const FOCUS_OFFSET = new T.Vector3(-6, 4, 8);
/** Default share of the viewport a focused screen may fill, and the slight look-down that keeps it from feeling flat. */
const DEFAULT_SCREEN_FILL = 0.72;
const SCREEN_ELEVATION = 1.2;
const SIT_FOV = 70;
const SIT_YAW = T.MathUtils.degToRad(30);
const SIT_PITCH = T.MathUtils.degToRad(15);
const LOOK_SPEED = 0.005;

/** Orthographic camera with limited orbit, aspect-aware framing and animated focus/home moves. */
export class CameraController {
  readonly camera = new T.OrthographicCamera(-4, 4, 4, -4, 0.1, 100);
  readonly controls: OrbitControls;
  private readonly eye = new T.PerspectiveCamera(70, 1, 0.05, 100);
  private tweens: gsap.core.Tween[] = [];
  private seated = false;
  /** True once the fly-in has finished and the head can be turned. */
  private settled = false;
  private sitTween: gsap.core.Tween | undefined;
  private zoomTween: gsap.core.Tween | undefined;
  private dragging = false;
  private baseYaw = 0;
  private basePitch = 0;
  /** Look offset from the base direction: x = yaw, y = pitch (radians). */
  private readonly look = new T.Vector2();
  private readonly last = new T.Vector2();

  constructor(private readonly dom: HTMLElement) {
    dom.addEventListener('pointerdown', this.dragStart);
    window.addEventListener('pointermove', this.dragMove);
    window.addEventListener('pointerup', this.dragEnd);
    this.camera.position.set(...(layout.camera.position as Vec3));
    const c = (this.controls = new OrbitControls(this.camera, dom));
    c.target.copy(HOME_TARGET);
    c.enableDamping = true;
    c.enablePan = false;
    c.minZoom = 0.65;
    c.maxZoom = 2.8;
    c.minPolarAngle = 0.38;
    c.maxPolarAngle = 1.35;
    c.minAzimuthAngle = -1.45;
    c.maxAzimuthAngle = 0.15;
  }

  resize(width: number, height: number) {
    const aspect = width / height;
    const span = Math.max(6.4, 8.3 / aspect);
    Object.assign(this.camera, {left: (-span * aspect) / 2, right: (span * aspect) / 2, top: span / 2, bottom: -span / 2});
    this.camera.updateProjectionMatrix();
    this.eye.aspect = aspect;
    this.eye.updateProjectionMatrix();
  }

  focusOn(center: T.Vector3, zoom = 2.1) {
    const position = center.clone().add(FOCUS_OFFSET);
    if (this.seated) void this.flyOut(position, center, zoom, false);
    else this.moveTo(center, zoom, position);
  }

  /** Straight-on view of a screen quad (centre + outward normal), zoomed so it fills most of the viewport. */
  focusScreen(center: T.Vector3, normal: T.Vector3, quadWidth: number, quadHeight: number, fill = DEFAULT_SCREEN_FILL): Promise<void> {
    const frustumW = this.camera.right - this.camera.left;
    const frustumH = this.camera.top - this.camera.bottom;
    const zoom = Math.min((fill * frustumW) / quadWidth, (fill * frustumH) / quadHeight);
    const position = center.clone().addScaledVector(normal, 10);
    position.y += SCREEN_ELEVATION;
    const overhead = normal.y > 0.99;
    // Straight above the sheet the orbit azimuth is atan2(x, z) of rounding noise, which left it turned sideways:
    // a 1 mm offset toward +Z pins it, so the top of the sheet (-Z) ends up at the top of the screen.
    if (overhead) position.set(center.x, position.y, center.z + 0.001);
    // Seated: fly straight from the seat to the screen view, no detour through the room view.
    if (this.seated) return this.flyOut(position, center, zoom, true);
    this.setScreenMode(true);
    return this.moveTo(center, zoom, position, overhead);
  }

  get isSeated(): boolean {
    return this.seated;
  }

  /** The camera the scene is rendered and picked with: the seated perspective view, or the orthographic one. */
  get active(): T.Camera {
    return this.seated ? this.eye : this.camera;
  }

  /** First-person view from `seat` toward `look`; drag to look around within SIT_YAW / SIT_PITCH of it. */
  sit(seat: T.Vector3, look: T.Vector3) {
    const d = look.clone().sub(seat);
    this.baseYaw = Math.atan2(-d.x, -d.z);
    this.basePitch = Math.asin(d.y / d.length());
    this.look.set(0, 0);
    if (!this.seated) {
      // Start from exactly what the orthographic camera shows (same spot, same framing), then fly down into the seat.
      this.seated = true;
      this.controls.enabled = false;
      this.eye.position.copy(this.camera.position);
      this.eye.fov = this.orthoFov(this.camera.position, this.controls.target, this.camera.zoom);
      this.eye.lookAt(this.controls.target);
    }
    this.fly(seat, look, SIT_FOV, () => {
      this.settled = true;
      this.aim();
    });
  }

  /** Stands up: flies back out to the home view. */
  private standUp(): Promise<void> {
    return this.flyOut(new T.Vector3(...(layout.camera.position as Vec3)), HOME_TARGET, 1, false);
  }

  /** Flies the seated camera straight to an orthographic pose, then hands control to the orthographic camera there. */
  private flyOut(position: T.Vector3, target: T.Vector3, zoom: number, screenMode: boolean): Promise<void> {
    return new Promise(resolve =>
      this.fly(position, target, this.orthoFov(position, target, zoom), () => {
        this.seated = false;
        this.camera.position.copy(position);
        this.controls.target.copy(target);
        this.camera.zoom = zoom;
        this.camera.updateProjectionMatrix();
        this.setScreenMode(screenMode);
        resolve();
      }),
    );
  }

  /** Vertical FOV that makes a perspective camera frame the same height as the orthographic one at this distance. */
  private orthoFov(position: T.Vector3, target: T.Vector3, zoom: number) {
    const height = (this.camera.top - this.camera.bottom) / zoom;
    return T.MathUtils.radToDeg(2 * Math.atan(height / 2 / position.distanceTo(target)));
  }

  /** Moves the seated camera from wherever it is now to a pose, easing position, aim and FOV together. */
  private fly(position: T.Vector3, target: T.Vector3, fov: number, onDone: () => void) {
    this.sitTween?.kill();
    this.settled = false;
    this.dragging = false;
    this.eye.updateMatrixWorld();
    const from = this.eye.position.clone();
    const fromLook = from.clone().addScaledVector(this.eye.getWorldDirection(new T.Vector3()), 10);
    const fromFov = this.eye.fov;
    const state = {t: 0};
    const place = () => {
      this.eye.position.lerpVectors(from, position, state.t);
      this.eye.fov = T.MathUtils.lerp(fromFov, fov, state.t);
      this.eye.updateProjectionMatrix();
      this.eye.lookAt(new T.Vector3().lerpVectors(fromLook, target, state.t));
    };
    this.sitTween = gsap.to(state, {t: 1, duration: prefersReducedMotion() ? 0 : 1.8, ease: 'power2.inOut', onUpdate: place, onComplete: onDone});
    this.tweens.push(this.sitTween);
  }

  private aim() {
    this.eye.rotation.set(this.basePitch + this.look.y, this.baseYaw + this.look.x, 0, 'YXZ');
  }

  private dragStart = (e: PointerEvent) => {
    this.dragging = this.seated && this.settled;
    this.last.set(e.clientX, e.clientY);
  };

  private dragMove = (e: PointerEvent) => {
    if (!this.dragging) return;
    this.look.x = T.MathUtils.clamp(this.look.x + (e.clientX - this.last.x) * LOOK_SPEED, -SIT_YAW, SIT_YAW);
    this.look.y = T.MathUtils.clamp(this.look.y + (e.clientY - this.last.y) * LOOK_SPEED, -SIT_PITCH, SIT_PITCH);
    this.last.set(e.clientX, e.clientY);
    this.aim();
  };

  private dragEnd = () => (this.dragging = false);

  home() {
    if (this.seated) return this.standUp();
    return this.moveTo(HOME_TARGET, 1, new T.Vector3(...(layout.camera.position as Vec3))).then(() => this.setScreenMode(false));
  }

  update() {
    this.controls.update();
  }

  dispose() {
    this.tweens.forEach(t => t.kill());
    this.dom.removeEventListener('pointerdown', this.dragStart);
    window.removeEventListener('pointermove', this.dragMove);
    window.removeEventListener('pointerup', this.dragEnd);
    this.controls.dispose();
  }

  /** Orbit and zoom limits are lifted while a screen is in focus, and restored when the camera is back home. */
  private setScreenMode(on: boolean) {
    const c = this.controls;
    c.enabled = !on;
    c.minZoom = on ? 0.1 : 0.65;
    c.maxZoom = on ? 80 : 2.8;
    c.minPolarAngle = on ? 0 : 0.38;
    c.maxPolarAngle = on ? Math.PI : 1.35;
    c.minAzimuthAngle = on ? -Infinity : -1.45;
    c.maxAzimuthAngle = on ? Infinity : 0.15;
  }

  private applyZoom(from: number, to: number, t: number) {
    this.camera.zoom = from * Math.pow(to / from, t);
    this.camera.updateProjectionMatrix();
  }

  /** Resolves when the move finishes; never resolves if another move interrupts it. */
  private moveTo(target: T.Vector3, zoom: number, position: T.Vector3, overhead = false): Promise<void> {
    gsap.killTweensOf(this.camera.position);
    gsap.killTweensOf(this.controls.target);
    gsap.killTweensOf(this.camera);
    this.zoomTween?.kill();
    // Looking straight down at a flat sheet: a slower, eased flight, so it visibly turns upright before the reader opens.
    const duration = prefersReducedMotion() ? 0 : overhead ? 1.5 : 0.8;
    const from = this.camera.zoom;
    const progress = {t: 0};
    // Overhead: the orbit (azimuth/tilt) finishes early, while the object is still small, and the rest is a straight zoom-in;
    // turning at 60x would make the card spin across the screen.
    const ease = overhead ? 'power2.inOut' : 'power1.out';
    const orbitEase = overhead ? 'power3.out' : ease;
    return new Promise(resolve => {
      this.tweens.push(
        gsap.to(this.camera.position, {x: position.x, y: position.y, z: position.z, duration, ease: orbitEase}),
        gsap.to(this.controls.target, {x: target.x, y: target.y, z: target.z, duration, ease: orbitEase}),
        // Zoom is perceived as a ratio: easing the ratio (not the number) keeps a 60x close-up from happening all at the end.
        (this.zoomTween = gsap.to(progress, {t: 1, duration, ease, onUpdate: () => this.applyZoom(from, zoom, progress.t), onComplete: resolve})),
      );
    });
  }
}
