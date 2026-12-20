import { economical } from "./quality";
import * as T from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
export function mountCard(host, ready, fail) {
  let raf = 0,
    active = false,
    loaded = false;
  function check(value) {
    if (value && !loaded) {
      loaded = true;
      pose();
      ready();
    }
  }

  const $ = (s) => document.querySelector(s),
    V = T.Vector3,
    pi = Math.PI,
    ang = (15.1 * pi) / 180,
    clamp = T.MathUtils.clamp;
  let r = new T.WebGLRenderer({ antialias: true, alpha: true }),
    scene = new T.Scene(),
    cam = new T.OrthographicCamera(-1, 1, 1, -1, 1, 5000);
  host.append(r.domElement);
  cam.position.z = 2200;
  let env = new RoomEnvironment(),
    pm = new T.PMREMGenerator(r);
  scene.environment = pm.fromScene(env, 0.04, 0.1, 100, { size: 32 }).texture;
  env.dispose();
  pm.dispose();
  function group(p, name, x = 0, y = 0, z = 0) {
    let a = new T.Group();
    a.name = name;
    p.add(a);
    a.position.set(x, y, z);
    return a;
  }
  function mat(color, metalness = 0.7, roughness = 0.29, props = {}) {
    return new T.MeshStandardMaterial({
      color,
      metalness,
      roughness,
      ...props,
    });
  }
  function mesh(p, g, m, x = 0, y = 0, z = 0) {
    let a = new T.Mesh(g, m);
    p.add(a);
    a.position.set(x, y, z);
    return a;
  }
  let steel = mat(0xb0b0b4, 0.99, 0.105),
    dark = mat(0x28272a, 0.85, 0.25),
    orange = mat(0xff4904, 0, 0.68, { side: T.DoubleSide }),
    thread = mat(0x8c2103, 0, 0.75);
  let light = new T.DirectionalLight(0xfffaf0, 1.26);
  light.position.set(-500, 700, 780);
  scene.add(light);
  let root = group(scene, "Black Bank"),
    pivot = group(root, "Swivel"),
    body = group(pivot, "Titanium card");
  function tube(p, pts, rad, m = steel, closed = false) {
    return mesh(
      p,
      new T.TubeGeometry(
        new T.CatmullRomCurve3(
          pts.map((a) => new V(...a)),
          closed,
        ),
        64,
        rad,
        12,
        closed,
      ),
      m,
    );
  }
  function cyl(p, rt, rb, h, x, y, z, m = steel) {
    return mesh(p, new T.CylinderGeometry(rt, rb, h, 48), m, x, y, z);
  }
  function plate(w, h, rad, x, y, hole = false) {
    let s = new T.Shape(),
      l = x - w / 2,
      b = y - h / 2,
      R = l + w,
      u = b + h;
    s.moveTo(l + rad, b);
    s.lineTo(R - rad, b);
    s.quadraticCurveTo(R, b, R, b + rad);
    s.lineTo(R, u - rad);
    s.quadraticCurveTo(R, u, R - rad, u);
    s.lineTo(l + rad, u);
    s.quadraticCurveTo(l, u, l, u - rad);
    s.lineTo(l, b + rad);
    s.quadraticCurveTo(l, b, l + rad, b);
    if (hole) {
      let q = new T.Path();
      q.absarc(0, 0, 13, 0, 2 * pi, true);
      s.holes.push(q);
    }
    return s;
  }
  let geo = new T.ExtrudeGeometry(plate(296, 488, 20, 17, -217, true), {
    depth: 4,
    bevelThickness: 1.2,
    bevelSize: 1.6,
    bevelSegments: 4,
    curveSegments: 32,
  });
  function coord(x, y) {
    return [
      250 + Math.cos(ang) * x + Math.sin(ang) * y,
      63 + Math.sin(ang) * x - Math.cos(ang) * y,
    ];
  }
  function contour(g) {
    let pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i),
        y = pos.getY(i);
      if (y > 15 || (y > -25 && Math.abs(x) > 100))
        pos.setY(i, y - (x + 127) * 0.035);
    }
    g.computeVertexNormals();
    return g;
  }
  function uv(g) {
    let a = g.attributes.position;
    for (let i = 0; i < a.count; i++) {
      let [x, y] = coord(a.getX(i), a.getY(i));
      g.attributes.uv.setXY(i, x / 418, 1 - y / 558);
    }
    return g;
  }
  let face = mat(0xbdbdbd, 0.24, 0.59),
    black = mat(0x252629, 0.5, 0.5);
  let card = mesh(
    body,
    uv(contour(geo)),
    [face, steel.clone(), black],
    0,
    0,
    -2,
  );
  card.material[1].emissive.set(0xbfbfb9);
  for (let g of geo.groups)
    if (g.materialIndex === 0) {
      g.materialIndex = 2;
    }
  let front = mesh(
    body,
    uv(contour(new T.ShapeGeometry(plate(296, 488, 20, 17, -217, true), 32))),
    face,
    0,
    0,
    3.25,
  );
  function flat(s, m, z) {
    return mesh(body, new T.ShapeGeometry(s), m, 0, 0, z);
  }
  flat(
    plate(287, 77, 1, 18, -86),
    mat(0x090909, 0.3, 0.44),
    -3.3,
  ).material.side = T.DoubleSide;
  let back = flat(plate(225, 35, 3, 18, -169), mat(0x929292), -3.3);
  back.material.side = T.DoubleSide;
  let eye = mesh(body, new T.TorusGeometry(14, 1.8, 12, 48), dark, 0, 0, 3);
  function fromPix(x, y, z) {
    let a = x - 250,
      b = 63 - y;
    return [
      a * Math.cos(ang) - b * Math.sin(ang),
      a * Math.sin(ang) + b * Math.cos(ang),
      z,
    ];
  }
  let crown = group(body, "Faceted crown");
  const points = [
    [149, 231, 4],
    [181, 274, 4],
    [222, 205, 4],
    [221, 280, 4],
    [271, 264, 4],
    [226, 342, 4],
    [149, 318, 4],
    [192, 305, 15],
    [169, 292, 9],
    [219, 312, 12],
  ];
  let pos = [];
  for (let tri of [
    [0, 1, 8],
    [0, 8, 6],
    [1, 7, 8],
    [8, 7, 6],
    [1, 2, 7],
    [2, 3, 7],
    [3, 9, 7],
    [3, 4, 9],
    [4, 5, 9],
    [9, 5, 7],
    [6, 7, 5],
  ])
    for (let k of tri) pos.push(...fromPix(...points[k]));
  let cg = new T.BufferGeometry();
  cg.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  cg.setAttribute(
    "uv",
    new T.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2),
  );
  cg.computeVertexNormals();
  let crest = mat(0x999999, 0.17, 0.48, { side: T.DoubleSide });
  mesh(crown, uv(cg), crest);
  let chip = mesh(
    body,
    uv(
      new T.ExtrudeGeometry(plate(39, 61, 6, 19, -65), {
        depth: 0.65,
        bevelSize: 0.4,
        bevelThickness: 0.35,
        bevelSegments: 2,
      }),
    ),
    [face, steel],
    0,
    0,
    3.4,
  );
  let textureImg = new Image();
  textureImg.onload = () => {
    let c = document.createElement("canvas");
    c.width = 418;
    c.height = 558;
    let g = c.getContext("2d");
    g.fillStyle = "#242426";
    g.fillRect(0, 0, 418, 558);
    g.drawImage(textureImg, 0, 0);
    let patch = g.getImageData(0, 0, 418, 558),
      buf = patch.data;
    for (let y = 0; y < 84; y++)
      for (let x = 208; x < 270; x++) {
        let k = (y * 418 + x) * 4,
          d = Math.hypot((x - 238) / 30, (y - 46) / 38);
        if (d >= 1) continue;
        let w = Math.min(1, (1 - d) * 6),
          lum =
            26 +
            (270 - x) * 0.24 +
            Math.random() * 5 +
            2 * Math.cos(y * 0.85 - x * 0.2);
        for (let i = 0; i < 3; i++) buf[k + i] = buf[k + i] * (1 - w) + lum * w;
      }
    g.putImageData(patch, 0, 0);
    let tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 8;
    finishTexture(face, tex, 0.994, 0.46);
    finishTexture(crest, tex, 0.96, 0.58);
    face.needsUpdate = crest.needsUpdate = true;
    check(hardwareReady);
    dirty = true;
  };
  textureImg.onerror = fail;
  textureImg.src = host.querySelector(".poster img").src;
  let gear = group(pivot, "Forged swivel • split ring");
  const pt = ([x, y, z = 0]) => [x * 1.28 - 43.64, 454 - y * 1.28, z];
  const rail = (name, a, w, loop = false) => {
    let n = tube(gear, a.map(pt), w * 1.28, steel, loop);
    n.name = name;
    return n;
  };
  for (let j of [-3, 3])
    rail(
      "Split ring",
      [
        [229 / 8 + j, 351, 0],
        [17 + j, 329, 32],
        [17 + j, 291, 52],
        [28 + j, 259, 44],
        [51 + j, 237, 17],
        [83 + j, 233, -4],
        [99 + j, 254, -31],
        [100 + j, 296, -47],
        [82 + j, 332, -42],
        [49 + j, 350, -20],
      ],
      4.6,
      true,
    );
  rail(
    "D-ring",
    [
      [122, 122, -3],
      [104, 109, 0],
      [107, 94, 0],
      [137, 48, 0],
      [155, 44, 0],
      [210, 81, 0],
      [216, 99, 0],
      [197, 128, 0],
      [179, 134, 0],
    ],
    4.8,
    true,
  );
  rail(
    "Hook bow",
    [
      [93, 171, 0],
      [71, 192, 0],
      [54, 216, 2],
      [57, 239, -1],
      [78, 253, 1],
      [107, 245, 21],
      [118, 220, 15],
      [133, 173, 5],
      [147, 140, 0],
    ],
    8,
  );
  rail(
    "Spring gate",
    [
      [116, 221, 15],
      [124, 194, 16],
      [141, 151, 15],
    ],
    7,
  );
  let hook = group(gear, "Barrel", ...pt([118, 155, 10]));
  hook.rotation.z = -0.49;
  for (let [x, y, a, b] of [
    [-40, -25, 27, 28],
    [-25, 12, 28, 21],
    [12, 20, 22, 22],
    [20, 24, 24, 24],
    [24, 39, 30, 30],
    [39, 43, 29, 25],
    [43, 61, 24, 22],
    [61, 74, 21, 14],
  ])
    cyl(hook, b, a, y - x, 0, (x + y) / 2, 0);
  cyl(hook, 9, 9, 6, -6, -21, 27).rotation.x = pi / 2;
  cyl(hook, 4, 4, 3, -6, -21, 30, dark).rotation.x = pi / 2;
  let joint = group(gear, "Lanyard anchor", ...pt([164, 79, 0]));
  let textiles = [];
  let baking = new Image(),
    hardwareReady = false;
  function finishTexture(m, map, gain, rough = 0.25) {
    m.color.setScalar(0.015);
    m.metalness = 0.97;
    m.roughness = rough;
    m.envMapIntensity = 0.015;
    m.map = map;
    m.emissive.setScalar(1);
    m.emissiveIntensity = gain;
    m.emissiveMap = map;
    m.needsUpdate = true;
  }
  baking.onload = () => {
    let c = document.createElement("canvas");
    c.width = 438;
    c.height = 364;
    let ctx = c.getContext("2d");
    ctx.fillStyle = "#27272b";
    ctx.fillRect(0, 0, 438, 364);
    ctx.drawImage(baking, 0, 0);
    let tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 8;
    gear.updateWorldMatrix(true, true);
    let metal = steel.clone();
    finishTexture(metal, tex, 0.98, 0.44);
    gear.traverse((n) => {
      if (!n.isMesh) return;
      let g = n.geometry,
        a = g.attributes.position;
      for (let i = 0; i < a.count; i++) {
        let p = new V().fromBufferAttribute(a, i);
        for (let parent = n; parent !== gear; parent = parent.parent) {
          parent.updateMatrix();
          p.applyMatrix4(parent.matrix);
        }
        g.attributes.uv.setXY(
          i,
          (p.x + 43.64) / 560.64,
          1 - (454 - p.y) / 465.92,
        );
      }
      g.attributes.uv.needsUpdate = true;
      n.material = metal;
    });
    let d = document.createElement("canvas");
    d.width = 438;
    d.height = 364;
    let dc = d.getContext("2d");
    dc.drawImage(baking, 0, 0);
    let raw = dc.getImageData(0, 0, 438, 364),
      v = raw.data;
    for (let i = 0; i < v.length; i += 4) {
      if (v[i] < v[i + 1] * 1.35 || v[i] < 50 || v[i + 3] < 120) {
        v[i] = 173 + Math.random() * 35;
        v[i + 1] = 39;
        v[i + 2] = 3;
      }
      v[i + 3] = 255;
    }
    dc.putImageData(raw, 0, 0);
    let nylon = new T.CanvasTexture(d);
    nylon.colorSpace = T.SRGBColorSpace;
    nylon.anisotropy = 8;
    for (let m of textiles) {
      finishTexture(m, nylon, 0.98, 0.85);
      m.bumpMap = null;
    }
    hardwareReady = true;
    check(!!face.map);
    dirty = true;
  };
  baking.onerror = fail;
  baking.src = host.querySelector(".poster img + img").src;
  let brand = document.createElement("canvas");
  brand.width = 512;
  brand.height = 96;
  let bc = brand.getContext("2d");
  bc.fillStyle = "#cacacd";
  bc.font = "bold 34px Arial";
  bc.fillText("B L A C K   B A N K", 14, 63);
  let logo = mesh(
    body,
    new T.PlaneGeometry(177, 34),
    mat(0xffffff, 0.2, 0.4, {
      map: new T.CanvasTexture(brand),
      transparent: true,
    }),
    29,
    -404,
    -3.35,
  );
  logo.rotation.y = pi;
  let weave = document.createElement("canvas");
  weave.width = 256;
  weave.height = 256;
  let ctx = weave.getContext("2d");
  for (let j = 0; j < 256; j++)
    for (let i = 0; i < 256; i++) {
      let b =
        170 +
        55 * Math.sin((j * pi) / 6) +
        27 * Math.cos((i * pi) / 2 + j * 0.24) +
        Math.random() * 39;
      ctx.fillStyle = "rgb(" + b + "," + b + "," + b + ")";
      ctx.fillRect(i, j, 1, 1);
    }
  let cloth = new T.CanvasTexture(weave);
  cloth.wrapT = T.RepeatWrapping;
  cloth.repeat.y = 6;
  cloth.anisotropy = 8;
  orange.bumpMap = cloth;
  orange.bumpScale = 0.66;
  orange.map = cloth;
  orange.color.set(0xff4200);
  let fabric = group(root, "Jacquard • two ply nylon");
  let straps = [];
  function strip(tail) {
    const N = economical() ? 48 : 80,
      M = economical() ? 10 : 16,
      a = [],
      idx = [],
      uvs = [],
      local = [];
    // cross sections: left selvedge, right selvedge, depth at fold
    let knots = tail
      ? [
          [228, -190, 305, -190, -85],
          [240, -42, 344, -42, -78],
          [252, 14, 360, 0, -69],
          [269, 70, 380, 70, -59],
          [293, 109, 395, 126, -78],
          [325, 150, 417, 178, -58],
          [375, 191, 438, 219, -36],
          [474, 234, 502, 231, -16],
          [660, 208, 652, 291, 10],
          [860, 100, 877, 210, 25],
        ]
      : [
          [133, 51, 247, 40, -17],
          [125, 61, 221, 89, -10],
          [130, 74, 205, 98, 15],
          [142, 33, 226, 54, 20],
          [161, 0, 261, 0, 17],
          [194, -56, 290, -56, 12],
          [272, -211, 366, -211, 0],
        ];
    let curve = new T.CatmullRomCurve3(
      knots.map((k) => new V(k[0], k[1], k[4])),
    );
    let other = new T.CatmullRomCurve3(
      knots.map((k) => new V(k[2], k[3], k[4] + (tail ? 36 : 4))),
    );
    let mats = orange.clone();
    mats.color.set(0xff4803);
    mats.side = T.DoubleSide;
    mats.roughness = 0.85;
    mats.envMapIntensity = 0.26;
    mats.bumpScale = 0.82;
    textiles.push(mats);
    for (let i = 0; i <= N; i++)
      for (let j = 0; j <= M; j++) {
        let t = i / N,
          u = j / M,
          k = a.length / 3,
          h = curve.getPoint(t).lerp(other.getPoint(t), u);
        let [x, y, z] = pt(h.toArray());
        z += Math.sin(u * pi) * 6;
        a.push(x, y, z);
        local.push(new V(x, y, z));
        uvs.push(h.x / 438, 1 - h.y / 364);
        if (i * j) idx.push(k - M - 2, k - M - 1, k, k - M - 2, k, k - 1);
      }
    let g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(a, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    g.setIndex(idx);
    let n = mesh(fabric, g, mats);
    n.name = tail ? "Ribbon • return" : "Ribbon • load";
    n.frustumCulled = false;
    const point = new V(),
      rotated = new V(),
      axis = new V(0, 0, 1);
    let restAnchor = joint.position.clone();
    straps.push(() => {
      let disp = joint.getWorldPosition(new V()).sub(restAnchor);
      for (let k = 0; k < local.length; k++) {
        let q = local[k],
          t = clamp((q.y - 358) / 240, 0, 1),
          p = point.copy(q);
        if (!tail) {
          let d = rotated
            .copy(q)
            .applyAxisAngle(axis, pivot.rotation.z)
            .add(pivot.position);
          p.lerp(d, 1 - t * t * (3 - 2 * t));
          p.z += disp.x * 0.11 * Math.sin(t * pi);
        } else {
          p.x += disp.x * 0.07;
          p.y += disp.y * 0.05;
        }
        g.attributes.position.setXYZ(k, p.x, p.y, p.z);
      }
      g.attributes.position.needsUpdate = true;
      g.computeVertexNormals();
    });
  }
  strip(true);
  strip(false);
  const gloss = { value: 0 },
    cursor = { value: 0 };
  for (let m of [face, crest]) {
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uSheen = gloss;
      shader.uniforms.uCursor = cursor;
      shader.fragmentShader =
        "uniform float uSheen; uniform float uCursor;\n" +
        shader.fragmentShader.replace(
          "#include <opaque_fragment>",
          `
 #ifdef USE_MAP
 float d=vMapUv.x+.47*vMapUv.y-uCursor;
 float reflection=exp(-d*d*24.)*.115+exp(-d*d*530.)*.028;
 outgoingLight+=uSheen*reflection*vec3(1.,.945,.84)*(.45+.55*abs(normal.z));
 #endif
 #include <opaque_fragment>`,
        );
    };
  }
  let pointer = 0,
    shine = 0;
  let dirty = true,
    drag = null,
    halfRate = economical();
  let state = [0, 0, 0, 0, 0],
    vel = state.slice(),
    target = state.slice();
  // Keep the pivot 517 units from the right edge at every viewport width.
  let samples = 0,
    elapsed = 0;
  function size() {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    cam.right = 517;
    cam.left = 517 - w;
    cam.top = 389;
    cam.bottom = 389 - h;
    cam.updateProjectionMatrix();
    const density = (devicePixelRatio * host.getBoundingClientRect().width) / w;
    // Keep detail stable across scroll and frame-time spikes. The backing
    // buffer depends only on the viewport, display density and pixel budget.
    const ratio = Math.min(1.5, density, Math.sqrt(2350000 / (w * h)));
    const width = Math.round(w * ratio);
    const height = Math.round(h * ratio);
    if (!width || !height) return;
    if (r.domElement.width !== width || r.domElement.height !== height) {
      r.setSize(width, height, false);
    }
    dirty = true;
    wake();
  }
  const resize = new ResizeObserver(size);
  resize.observe(host);
  window.addEventListener("resize", size);
  size();
  function pose() {
    let [x, y, a, b, c] = state;
    cursor.value = 0.62 + ((pointer - x) / 869) * 1.4 + Math.sin(b) * 0.6;
    gloss.value =
      shine +
      Math.abs(Math.sin(b)) * 0.5 +
      Math.min(0.38, Math.abs(vel[0]) / 1800);
    cursor.value += Math.sin(x / 260) * 0.32;
    pivot.position.set(x, y, 0);
    pivot.rotation.z = a;
    body.rotation.order = "ZYX";
    body.rotation.set(0.012, b, -ang + c);
    root.updateMatrixWorld();
    for (let update of straps) update();

    r.render(scene, cam);
  }
  function replay() {
    delete host.dataset.settled;
    state = [-172, 947, 0.34, 1.05, 0.42];
    vel = [405, -400, -0.7, -2, -1];
    target = [0, 0, 0, 0, 0];
    dirty = true;
  }

  function flip() {
    delete host.dataset.settled;
    target[3] = Math.abs(target[3]) > 1 ? 0 : pi;
    host
      .querySelector("button")
      .setAttribute("aria-pressed", String(target[3] !== 0));
    dirty = true;
    wake();
  }

  let canvas = r.domElement;
  const hero = host.closest("#hero"),
    events = new AbortController();
  function listen(type, handler) {
    hero.addEventListener(type, handler, { signal: events.signal });
  }
  listen("pointerdown", (e) => {
    if (drag || !e.isPrimary || e.button !== 0 || e.target.closest("a,button"))
      return;
    const rect = canvas.getBoundingClientRect(),
      ray = new T.Raycaster();
    ray.setFromCamera(
      new T.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        1 - ((e.clientY - rect.top) / rect.height) * 2,
      ),
      cam,
    );
    if (!ray.intersectObject(root, true).length) return;
    if (e.pointerType === "mouse") e.preventDefault();
    hero.setPointerCapture(e.pointerId);
    hero.classList.add("dragging");
    delete host.dataset.settled;
    drag = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      a: state[0],
      b: state[1],
      turn: e.shiftKey,
      old: target[3],
    };
  });
  listen("pointermove", (e) => {
    if (!e.isPrimary) return;
    const rect = canvas.getBoundingClientRect(),
      ratio = rect.width / host.clientWidth;
    const localX = (e.clientX - rect.right) / ratio + 517 - state[0];
    const dx = localX / 869,
      dy = (e.clientY - rect.top) / rect.height - 0.5;
    if (!drag) {
      hero.classList.toggle(
        "hover-card",
        Math.abs(localX + 42) < 153 && dy > -0.17 && dy < 0.29,
      );
      if (Math.abs(localX) > 430) return;
    }
    pointer = localX + state[0];
    shine = 0.66;
    light.position.set(-500 + dx * 1450, 700 - dy * 950, 780);
    dirty = true;
    wake();
    if (!drag) return;
    const x = (e.clientX - drag.x) / ratio,
      y = (drag.y - e.clientY) / ratio;
    if (drag.turn) {
      target[3] = drag.old + x / 125;
      return;
    }
    target[0] = clamp(
      drag.a + x,
      cam.left + (innerWidth < 640 ? 250 : 395),
      cam.right - 239 - (innerWidth < 640 ? 239 : innerWidth < 1024 ? 205 : 0),
    );
    target[1] = clamp(drag.b + y, -85, 192);
    // Saturate rotation independently of horizontal travel.
    const lean = Math.tanh(target[0] / 420);
    target[2] = lean * 0.23;
    target[4] = lean * 0.14;
    target[3] = drag.old + Math.tanh(x / 400) * 0.34;
  });
  function release(e) {
    if (!drag || e.pointerId !== drag.id) return;
    hero.classList.remove("dragging");
    let turn = Math.round(target[3] / pi) * pi;
    target = [0, 0, 0, turn, 0];
    if (
      e.type === "pointerup" &&
      Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6
    )
      flip();
    drag = null;
    dirty = true;
    wake();
  }
  for (const name of ["pointerup", "pointercancel", "lostpointercapture"])
    listen(name, release);
  let prev = 0;
  function wake() {
    if (active && !raf) {
      prev = performance.now();
      raf = requestAnimationFrame(frame);
    }
  }
  function frame(t) {
    raf = 0;
    if (!active) return;
    const delta = t - prev;
    if (delta < (halfRate ? 31 : 15)) {
      raf = requestAnimationFrame(frame);
      return;
    }
    const dt = Math.min(3, delta / 1000);
    prev = t;
    if (!halfRate) {
      elapsed += delta;
      samples++;
      if (samples >= 18 || (samples >= 4 && elapsed / samples > 70)) {
        halfRate = elapsed / samples > 24;
        elapsed = samples = 0;
      }
    }
    let moving = false;
    if (shine > 0.002) {
      shine *= Math.exp(-dt * 2);
      moving = true;
    }
    const iterations = Math.max(6, Math.ceil(dt * 60));
    for (let k = 0; k < iterations; k++)
      for (let i = 0; i < 5; i++) {
        let stiffness = drag ? 420 : [24, 48, 25, 48, 23][i],
          damp = drag ? 39 : [6.8, 9, 4.2, 11, 4.2][i],
          err = target[i] - state[i];
        vel[i] += ((stiffness * err - damp * vel[i]) * dt) / iterations;
        state[i] += (vel[i] * dt) / iterations;
        if (Math.abs(err) + Math.abs(vel[i]) > (i < 2 ? 0.04 : 0.0005))
          moving = true;
      }
    if (moving || dirty) {
      pose();
      dirty = false;
    }
    if (moving && !raf) raf = requestAnimationFrame(frame);
    if (!moving && !drag && !host.hasAttribute("data-settled"))
      host.dataset.settled = "true";
  }

  function play(on) {
    if (active === on) return;
    active = on;
    samples = elapsed = 0;
    if (on) {
      // Repaint even when the spring was already at rest before leaving.
      dirty = true;
      wake();
    } else {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }
  canvas.addEventListener("webglcontextlost", fail);
  return {
    replay,
    flip,
    play,
    destroy() {
      play(false);
      resize.disconnect();
      events.abort();
      hero.classList.remove("dragging", "hover-card");
      window.removeEventListener("resize", size);
      textureImg.onload =
        baking.onload =
        textureImg.onerror =
        baking.onerror =
          null;
      canvas.removeEventListener("webglcontextlost", fail);
      root.traverse((n) => {
        n.geometry?.dispose();
        for (let m of [].concat(n.material || [])) {
          m.map?.dispose();
          m.dispose();
        }
      });
      cloth.dispose();
      scene.environment.dispose();
      r.dispose();
      canvas.remove();
    },
  };
}
