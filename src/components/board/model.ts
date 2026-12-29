import {
  BufferGeometry,
  CanvasTexture,
  CapsuleGeometry,
  CylinderGeometry,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  LatheGeometry,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  RepeatWrapping,
  Shape,
  SRGBColorSpace,
  TorusGeometry,
  Vector2,
  type Material,
} from "three";

/** Nose at +x, up is +y, the wheels stand on y = 0. One unit is ten centimetres. */
export const BOARD_LENGTH = 8;
export const WHEEL_RADIUS = 0.34;
const HALF = BOARD_LENGTH / 2;
const HALF_WIDTH = 1.04;
const THICKNESS = 0.15;
const DECK_HEIGHT = 1.0;
const AXLE_AT = 2.05;
const ALONG = 160;
const ACROSS = 20;

const PAINT = {
  cream: "#f6efe2",
  sky: "#8dc0e6",
  peach: "#ffc795",
  apricot: "#ff9a55",
  orange: "#ff5a26",
  red: "#c22f12",
  ink: "#15151a",
};

/** The outline seen from above: straight sides and two full, round ends. */
function halfWidthAt(x: number) {
  const past = (Math.abs(x) - 2.75) / (HALF - 2.75);
  return past <= 0 ? HALF_WIDTH : HALF_WIDTH * Math.pow(Math.max(0, 1 - Math.pow(past, 2.25)), 1 / 2.25);
}

/** Flat between the wheels, then both ends bend up; the sides stand a little higher than the middle. */
function heightAt(x: number, side: number) {
  const past = Math.max(0, Math.abs(x) - 2.45);
  const kick = past < 0.5 ? past * past * 0.4 : 0.1 + (past - 0.5) * 0.4;
  return DECK_HEIGHT + kick + 0.13 * side * side * (1 - Math.min(1, past) * 0.6);
}

const alongAt = (i: number) => -Math.cos((i / ALONG) * Math.PI) * HALF;

function geometryFrom(positions: number[], uvs: number[], index: number[]) {
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

function deckFace(isTop: boolean) {
  const positions: number[] = [];
  const uvs: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= ALONG; i++) {
    const x = alongAt(i);
    for (let j = 0; j <= ACROSS; j++) {
      const side = (j / ACROSS) * 2 - 1;
      const z = side * halfWidthAt(x);
      positions.push(x, heightAt(x, z / HALF_WIDTH) + (isTop ? 0 : -THICKNESS), z);
      // Each face reads the right way round when it is turned towards the viewer.
      uvs.push(x / BOARD_LENGTH + 0.5, isTop ? 0.5 - z / (HALF_WIDTH * 2) : 0.5 + z / (HALF_WIDTH * 2));
    }
  }
  const row = ACROSS + 1;
  for (let i = 0; i < ALONG; i++) {
    for (let j = 0; j < ACROSS; j++) {
      const a = i * row + j;
      if (isTop) index.push(a, a + 1, a + row, a + 1, a + row + 1, a + row);
      else index.push(a, a + row, a + 1, a + 1, a + row, a + row + 1);
    }
  }
  return geometryFrom(positions, uvs, index);
}

/** The edge all the way round, slightly rounded, where the layers of wood show. */
function deckEdge() {
  const positions: number[] = [];
  const uvs: number[] = [];
  const index: number[] = [];
  const profile = [
    [0, 0],
    [0.022, 0.12],
    [0.034, 0.35],
    [0.034, 0.65],
    [0.022, 0.88],
    [0, 1],
  ];
  const loop: { x: number; z: number }[] = [];
  for (let i = 0; i <= ALONG; i++) loop.push({ x: alongAt(i), z: halfWidthAt(alongAt(i)) });
  for (let i = ALONG - 1; i > 0; i--) loop.push({ x: alongAt(i), z: -halfWidthAt(alongAt(i)) });
  const count = loop.length;
  for (let i = 0; i <= count; i++) {
    const at = loop[i % count];
    const before = loop[(i - 1 + count) % count];
    const after = loop[(i + 1) % count];
    const length = Math.hypot(after.x - before.x, after.z - before.z) || 1;
    const out = { x: -(after.z - before.z) / length, z: (after.x - before.x) / length };
    for (const [away, down] of profile) {
      positions.push(at.x + out.x * away, heightAt(at.x, at.z / HALF_WIDTH) - down * THICKNESS, at.z + out.z * away);
      uvs.push(i / count, 1 - down);
    }
  }
  const row = profile.length;
  for (let i = 0; i < count; i++) {
    for (let j = 0; j < row - 1; j++) {
      const a = i * row + j;
      index.push(a, a + 1, a + row, a + 1, a + row + 1, a + row);
    }
  }
  return geometryFrom(positions, uvs, index);
}

function picture(width: number, height: number, draw: (context: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (context) draw(context);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 16;
  return texture;
}

/** The same waves as on the first screen, running along the board. */
function paintWaves(context: CanvasRenderingContext2D, width: number, height: number, from: number, step: number) {
  const sheets = [PAINT.sky, PAINT.cream, PAINT.peach, PAINT.apricot, PAINT.orange, PAINT.red];
  sheets.forEach((color, n) => {
    context.save();
    context.shadowColor = "rgb(0 0 0 / 0.38)";
    context.shadowBlur = height * 0.05;
    context.fillStyle = color;
    context.beginPath();
    context.moveTo(-60, height + 60);
    for (let x = -60; x <= width + 60; x += 16) {
      const t = x / width;
      const rise = (from + n * step) * height;
      const y =
        rise -
        t * height * 0.42 +
        Math.sin(t * 7.5 + n * 0.8) * height * 0.1 +
        Math.sin(t * 15 - n * 1.3) * height * 0.03;
      context.lineTo(x, y);
    }
    context.lineTo(width + 60, height + 60);
    context.fill();
    context.restore();
  });
}

function topPicture() {
  return picture(4096, 1064, (context) => {
    const { width, height } = context.canvas;
    context.fillStyle = PAINT.ink;
    context.fillRect(0, 0, width, height);
    paintWaves(context, width, height, 0.5, 0.15);
    // Grip tape: fine sand over everything.
    for (let i = 0; i < 90000; i++) {
      context.fillStyle = Math.random() < 0.55 ? "rgb(0 0 0 / 0.16)" : "rgb(255 255 255 / 0.13)";
      context.fillRect(Math.random() * width, Math.random() * height, 3, 3);
    }
  });
}

function bottomPicture(serif: string) {
  return picture(4096, 1064, (context) => {
    const { width, height } = context.canvas;
    context.fillStyle = PAINT.cream;
    context.fillRect(0, 0, width, height);
    paintWaves(context, width, height, 0.52, 0.13);
    context.fillStyle = PAINT.ink;
    context.font = `italic 430px ${serif}`;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText("Tuan Tran", width / 2, height * 0.5);
  });
}

function edgePicture() {
  const texture = picture(64, 140, (context) => {
    const layers = ["#e3b985", "#d9a86f", PAINT.orange, "#e6bf8d", PAINT.sky, "#d9a86f", "#e3b985"];
    layers.forEach((color, i) => {
      context.fillStyle = color;
      context.fillRect(0, i * 20, 64, 20);
      context.fillStyle = "rgb(60 30 10 / 0.35)";
      context.fillRect(0, i * 20, 64, 1.5);
    });
  });
  texture.wrapS = RepeatWrapping;
  return texture;
}

function turned(points: readonly (readonly [number, number])[], segments = 56) {
  const geometry = new LatheGeometry(points.map(([radius, along]) => new Vector2(radius, along)), segments);
  geometry.rotateX(Math.PI / 2);
  return geometry;
}

/** Its axle runs along z, its outer face looks to +z. */
function createWheel(urethane: Material, core: Material, metal: Material, dark: Material) {
  const wheel = new Group();
  const r = WHEEL_RADIUS;
  const tyre = turned([
    [0.17, -0.2],
    [0.25, -0.21],
    [r - 0.05, -0.2],
    [r - 0.012, -0.16],
    [r, -0.1],
    [r, 0.1],
    [r - 0.012, 0.16],
    [r - 0.05, 0.2],
    [0.25, 0.21],
    [0.17, 0.17],
  ]);
  const add = (geometry: BufferGeometry, material: Material, z = 0) => {
    const mesh = new Mesh(geometry, material);
    mesh.position.z = z;
    wheel.add(mesh);
  };
  add(tyre, urethane);
  add(turned([[0.1, 0.165], [0.175, 0.172], [0.178, 0.1]]), core);
  add(new TorusGeometry(0.118, 0.018, 12, 40), metal, 0.17);
  add(turned([[0, 0.168], [0.105, 0.168]]), dark);
  const nut = new CylinderGeometry(0.062, 0.062, 0.09, 6);
  nut.rotateX(Math.PI / 2);
  add(nut, metal, 0.2);
  // Three marks on the face make the turning visible.
  for (let i = 0; i < 3; i++) {
    const mark = new CapsuleGeometry(0.014, 0.05, 4, 10);
    mark.translate(0, 0.235, 0);
    mark.rotateZ((i / 3) * Math.PI * 2);
    add(mark, core, 0.207);
  }
  return wheel;
}

function rod(radius: number, length: number, axis: "y" | "z") {
  const geometry = new CylinderGeometry(radius, radius, length, 28);
  if (axis === "z") geometry.rotateX(Math.PI / 2);
  return geometry;
}

function hangerShape() {
  const shape = new Shape();
  shape.moveTo(-0.62, -0.09);
  shape.lineTo(0.62, -0.09);
  shape.quadraticCurveTo(0.7, -0.02, 0.62, 0.06);
  shape.quadraticCurveTo(0.3, 0.1, 0.17, 0.3);
  shape.lineTo(-0.17, 0.3);
  shape.quadraticCurveTo(-0.3, 0.1, -0.62, 0.06);
  shape.quadraticCurveTo(-0.7, -0.02, -0.62, -0.09);
  return shape;
}

function plateShape() {
  const shape = new Shape();
  const [w, h, r] = [0.5, 0.36, 0.1];
  shape.moveTo(-w + r, -h);
  shape.lineTo(w - r, -h);
  shape.quadraticCurveTo(w, -h, w, -h + r);
  shape.lineTo(w, h - r);
  shape.quadraticCurveTo(w, h, w - r, h);
  shape.lineTo(-w + r, h);
  shape.quadraticCurveTo(-w, h, -w, h - r);
  shape.lineTo(-w, -h + r);
  shape.quadraticCurveTo(-w, -h, -w + r, -h);
  return shape;
}

export type BoardModel = { board: Group; wheels: readonly Group[] };

/** `serif` is the font family of the name on the bottom; it must be loaded already. */
export function createBoardModel(serif: string): BoardModel {
  const board = new Group();
  const wheels: Group[] = [];
  const add = (parent: Group, geometry: BufferGeometry, material: Material, x = 0, y = 0, z = 0) => {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };

  add(board, deckFace(true), new MeshStandardMaterial({ map: topPicture(), roughness: 0.92 }));
  add(
    board,
    deckFace(false),
    new MeshPhysicalMaterial({ map: bottomPicture(serif), roughness: 0.42, clearcoat: 1, clearcoatRoughness: 0.08 }),
  );
  add(board, deckEdge(), new MeshPhysicalMaterial({ map: edgePicture(), roughness: 0.5, clearcoat: 0.5 }));

  const metal = new MeshStandardMaterial({ color: 0xdfe2e6, metalness: 1, roughness: 0.24 });
  const dark = new MeshStandardMaterial({ color: 0x1b1b20, metalness: 0.4, roughness: 0.45 });
  const urethane = new MeshPhysicalMaterial({ color: PAINT.cream, roughness: 0.38, clearcoat: 0.35 });
  const core = new MeshPhysicalMaterial({ color: PAINT.orange, roughness: 0.35, clearcoat: 0.6 });

  const bevel = { bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.03, bevelSegments: 4 };
  const plate = new ExtrudeGeometry(plateShape(), { depth: 0.05, ...bevel });
  plate.rotateX(Math.PI / 2);
  const hanger = new ExtrudeGeometry(hangerShape(), { depth: 0.12, curveSegments: 16, ...bevel });
  hanger.translate(0, 0, -0.06);
  hanger.rotateY(Math.PI / 2);

  for (const end of [1, -1]) {
    const truck = new Group();
    truck.position.x = AXLE_AT * end;
    const under = DECK_HEIGHT - THICKNESS;
    add(truck, plate, metal, 0, under - 0.01, 0);
    add(truck, hanger, metal, 0, WHEEL_RADIUS, 0).rotation.z = 0.16 * end;
    add(truck, rod(0.05, 2.14, "z"), metal, 0, WHEEL_RADIUS, 0);
    add(truck, rod(0.15, 0.1, "y"), core, -0.03 * end, under - 0.16, 0);
    add(truck, rod(0.12, 0.05, "y"), metal, -0.03 * end, under - 0.09, 0);
    for (const x of [-0.34, 0.34]) {
      for (const z of [-0.24, 0.24]) {
        add(truck, rod(0.05, 0.03, "y"), metal, x, DECK_HEIGHT + 0.018, z);
      }
    }
    for (const side of [1, -1]) {
      const wheel = createWheel(urethane, core, metal, dark);
      const holder = new Group();
      holder.position.set(0, WHEEL_RADIUS, 0.86 * side);
      holder.rotation.y = side === 1 ? 0 : Math.PI;
      holder.add(wheel);
      truck.add(holder);
      wheels.push(wheel);
    }
    board.add(truck);
  }
  board.traverse((object) => {
    object.castShadow = true;
    object.receiveShadow = true;
  });
  return { board, wheels };
}
