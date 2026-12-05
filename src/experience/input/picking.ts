import * as T from 'three';

const CLICK_DRAG_LIMIT = 7;

export type PickHandlers = {
  onAction: (action: string, id: string) => void;
  onHover: (name: string, object: T.Object3D | null) => void;
};

/** Pointer raycasting: hover feedback and click-to-action, ignoring clicks that were really drags. */
export class Picking {
  private readonly ray = new T.Raycaster();
  private readonly pointer = new T.Vector2();
  private readonly start = new T.Vector2();
  /** Off while a screen is in focus, so clicks reach the HTML on top of the canvas. */
  enabled = true;
  private hovered = '';

  constructor(
    private readonly dom: HTMLElement,
    private readonly camera: () => T.Camera,
    private readonly scene: T.Scene,
    private readonly handlers: PickHandlers,
  ) {
    dom.addEventListener('pointerdown', this.down);
    dom.addEventListener('pointerup', this.up);
    dom.addEventListener('pointermove', this.move);
  }

  dispose() {
    this.dom.removeEventListener('pointerdown', this.down);
    this.dom.removeEventListener('pointerup', this.up);
    this.dom.removeEventListener('pointermove', this.move);
  }

  /** First interactive ancestor under the cursor; solid non-interactive meshes block what is behind them. */
  private pick(e: PointerEvent): T.Object3D | null {
    const rect = this.dom.getBoundingClientRect();
    this.pointer.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    this.ray.setFromCamera(this.pointer, this.camera());
    for (const hit of this.ray.intersectObjects(this.scene.children, true)) {
      // Invisible target planes (camera framing) must not block what is behind them.
      if (hit.object instanceof T.Mesh && !(hit.object.material as T.Material).visible) continue;
      for (let o: T.Object3D | null = hit.object; o; o = o.parent) if (o.userData.interaction) return o;
      const transparent = hit.object instanceof T.Mesh && hit.object.material instanceof T.MeshStandardMaterial && hit.object.material.transparent;
      if (hit.object instanceof T.Mesh && !transparent) break;
    }
    return null;
  }

  private down = (e: PointerEvent) => this.start.set(e.clientX, e.clientY);

  private up = (e: PointerEvent) => {
    if (!this.enabled) return;
    if (this.start.distanceTo(new T.Vector2(e.clientX, e.clientY)) > CLICK_DRAG_LIMIT) return;
    const o = this.pick(e);
    if (o) this.handlers.onAction(o.userData.interaction, o.userData.id);
  };

  private move = (e: PointerEvent) => {
    if (!this.enabled) return;
    const o = this.pick(e);
    const name: string = o?.userData.name || '';
    if (name === this.hovered) return;
    this.hovered = name;
    this.handlers.onHover(name, o);
    this.dom.style.cursor = name ? 'pointer' : 'grab';
  };
}
