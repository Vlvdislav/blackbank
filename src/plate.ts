import { economical } from "./quality";
import * as T from "three";
export function plate(host: HTMLElement) {
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-250, 250, 450, -450, 1, 2000);
  camera.position.z = 1000;
  const shape = new T.Shape();
  const h = 247.26,
    w = 156,
    r = 19;
  shape.moveTo(-w + r, -h);
  shape.lineTo(w - r, -h);
  shape.absarc(w - r, -h + r, r, -Math.PI / 2, 0, false);
  shape.lineTo(w, h - r);
  shape.absarc(w - r, h - r, r, 0, Math.PI / 2, false);
  shape.lineTo(-w + r, h);
  shape.absarc(-w + r, h - r, r, Math.PI / 2, Math.PI, false);
  shape.lineTo(-w, -h + r);
  shape.absarc(-w + r, -h + r, r, Math.PI, Math.PI * 1.5, false);
  const geo = new T.ExtrudeGeometry(shape, {
    depth: 4,
    bevelSize: 1.6,
    bevelThickness: 1.5,
    bevelSegments: 4,
  });
  const { position, uv } = geo.attributes;
  for (let i = 0; i < position.count; i++)
    uv.setXY(
      i,
      0.5 + position.getX(i) / 329.68,
      0.5 + position.getY(i) / 494.52,
    );
  let active = true,
    loaded = false;
  const fallback = host.firstElementChild as HTMLElement;
  const map = new T.TextureLoader().load(
    host.querySelector("img")!.currentSrc || host.querySelector("img")!.src,
    () => {
      if (!active) return;
      loaded = true;
      render();
      host.append(renderer.domElement);
      fallback.style.visibility = "hidden";
    },
  );
  map.colorSpace = T.SRGBColorSpace;
  const face = new T.MeshBasicMaterial({ map }),
    edge = new T.MeshPhongMaterial({ color: 0xaaaaaa, specular: 0xffffff });
  const mesh = new T.Mesh(geo, [face, edge]),
    sun = new T.DirectionalLight(0xffffff, 2);
  sun.position.set(-2, 3, 4);
  mesh.position.y = 6;
  scene.add(mesh, sun, new T.AmbientLight(0xffffff, 1.3));
  function render() {
    if (loaded && active) renderer.render(scene, camera);
  }
  function size() {
    renderer.setPixelRatio(
      Math.min(
        economical() ? 1 : 1.6,
        (devicePixelRatio * host.getBoundingClientRect().width) / 500,
      ),
    );
    renderer.setSize(500, 900);
    render();
  }
  const resize = new ResizeObserver(size);
  resize.observe(host);
  window.addEventListener("resize", size);
  renderer.domElement.addEventListener("webglcontextlost", () => {
    fallback.style.visibility = "";
    renderer.domElement.remove();
    loaded = false;
  });
  return {
    update(z: number, scale: number, p: number) {
      mesh.rotation.set(0, 0.22 * Math.sin(Math.PI * p), z, "ZYX");
      mesh.scale.setScalar(scale);
      render();
    },
    destroy() {
      active = false;
      resize.disconnect();
      window.removeEventListener("resize", size);
      fallback.style.visibility = "";
      renderer.domElement.remove();
      renderer.dispose();
      map.dispose();
      geo.dispose();
      face.dispose();
      edge.dispose();
    },
  };
}
