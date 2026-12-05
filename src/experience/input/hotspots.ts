import * as T from 'three';

/**
 * Moves the HTML hotspot buttons (children of `layer`) onto their 3D objects each frame.
 * Each button names its asset in data-id and may pin a point in the asset's local space in data-anchor ("x,y,z");
 * without an anchor it sits on the centre of the asset's bounds.
 */
export class Hotspots {
  layer?: HTMLElement;
  private readonly box = new T.Box3();
  private readonly point = new T.Vector3();

  project(width: number, height: number, camera: T.Camera, objects: Map<string, T.Object3D>) {
    if (!this.layer) return;
    for (const el of Array.from(this.layer.children) as HTMLElement[]) {
      const object = objects.get(el.dataset.id || '');
      if (!object) continue;
      if (el.dataset.anchor) {
        const [x, y, z] = el.dataset.anchor.split(',').map(Number);
        object.updateWorldMatrix(true, false);
        object.localToWorld(this.point.set(x, y, z));
      } else {
        this.box.setFromObject(object).getCenter(this.point);
      }
      const c = this.point.project(camera);
      el.style.transform = `translate(${((c.x + 1) / 2) * width}px,${((1 - c.y) / 2) * height}px)`;
    }
  }
}
