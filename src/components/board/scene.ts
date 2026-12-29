import {
  ACESFilmicToneMapping,
  BackSide,
  BoxGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  Group,
  Mesh,
  MeshBasicMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  WebGLRenderer,
  type Material,
  type Texture,
} from "three";
import { BOARD_LENGTH, createBoardModel, WHEEL_RADIUS } from "./model";

/** Where the board is in the window, in CSS pixels, and how it lies in the air, in radians. */
export type BoardPose = {
  x: number;
  /** The line the wheels roll on. */
  ground: number;
  length: number;
  /** Around the upright: 0 has its nose to the right, half a turn has it to the left. */
  turn: number;
  /** Height of the jump above the line. */
  lift: number;
  /** Around its long axis. */
  flip: number;
  /** Nose up. */
  pitch: number;
};

export type BoardOptions = {
  canvas: HTMLCanvasElement;
  serif: string;
  /** Null when the board is nowhere in the window. */
  readPose: (now: number) => BoardPose | null;
  /** The longest the board will be, in CSS pixels; it is drawn at this size and scaled down. */
  readLongest: () => number;
  /** The board's box after each frame, for the hand to grab. */
  onMoved: (box: { x: number; y: number; width: number; height: number } | null) => void;
};

/** The camera looks down on the board a little, so the deck and the wheels both show. */
const ELEVATION = 0.4;
const DISTANCE = 44;
const TURN = 0.3;
/** The canvas is only a little larger than the board; sizes are shares of the board's length. */
const CANVAS_WIDTH = 1.6;
const CANVAS_HEIGHT = 1.5;
/** How far down the canvas the wheels stand. */
const GROUND_AT = 0.76;

const damp = (from: number, to: number, rate: number, seconds: number) =>
  to + (from - to) * Math.exp(-rate * seconds);

/** A photo studio: a few large soft lights around a grey room. */
function studioLight(renderer: WebGLRenderer) {
  const room = new Scene();
  const box = new BoxGeometry(1, 1, 1);
  const add = (power: number, size: [number, number, number], at: [number, number, number]) => {
    const light = new Mesh(box, new MeshBasicMaterial({ color: new Color(1, 0.985, 0.96).multiplyScalar(power) }));
    light.scale.set(...size);
    light.position.set(...at);
    room.add(light);
  };
  const walls = new Mesh(box, new MeshBasicMaterial({ color: 0x6f6d69, side: BackSide }));
  walls.scale.set(26, 16, 26);
  room.add(walls);
  add(7, [14, 0.1, 5], [0, 7.6, 3]);
  add(4, [0.1, 7, 6], [-12.6, 1, 5]);
  add(4, [0.1, 7, 4], [12.6, 2, 2]);
  add(3.5, [12, 2.2, 0.1], [0, 1.4, 12.6]);
  const generator = new PMREMGenerator(renderer);
  const target = generator.fromScene(room, 0.015);
  generator.dispose();
  box.dispose();
  return target;
}

function shadowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const context = canvas.getContext("2d");
  if (context) {
    context.filter = "blur(26px)";
    context.fillStyle = "rgb(0 0 0 / 0.85)";
    context.beginPath();
    context.roundRect(70, 84, 372, 88, 44);
    context.fill();
  }
  return new CanvasTexture(canvas);
}

/** Returns how to stop it, or null when the browser cannot draw WebGL 2. */
export function createBoard(options: BoardOptions): (() => void) | null {
  const { canvas } = options;
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    return null;
  }
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const studio = studioLight(renderer);
  scene.environment = studio.texture;
  scene.environmentIntensity = 0.8;
  const key = new DirectionalLight(0xfff4e6, 2.2);
  key.position.set(-5, 13, 8);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 5;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.02;
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 34 });
  scene.add(key);

  const camera = new PerspectiveCamera(16, 1, 1, 120);
  camera.position.set(0, Math.sin(ELEVATION) * DISTANCE, Math.cos(ELEVATION) * DISTANCE);
  camera.lookAt(0, 0, 0);

  // The board turns around its middle, not around the point on the ground.
  const middle = 0.75;
  const { board, wheels } = createBoardModel(options.serif);
  board.position.y = -middle;
  const holder = new Group();
  holder.rotation.order = "YZX";
  holder.add(board);
  scene.add(holder);
  const shadow = new Mesh(
    new PlaneGeometry(BOARD_LENGTH * 1.3, 4.6),
    new MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }),
  );
  shadow.rotation.order = "YXZ";
  shadow.rotation.x = -Math.PI / 2;
  shadow.renderOrder = -1;
  scene.add(shadow);

  const seen = 2 * Math.tan((camera.fov * Math.PI) / 360) * DISTANCE * (CANVAS_WIDTH / CANVAS_HEIGHT);
  camera.aspect = CANVAS_WIDTH / CANVAS_HEIGHT;
  camera.zoom = seen / (BOARD_LENGTH * CANVAS_WIDTH);
  camera.setViewOffset(1, 1, 0, 0.5 - GROUND_AT, 1, 1);

  let longest = 0;
  function layout() {
    longest = options.readLongest();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(longest * CANVAS_WIDTH, longest * CANVAS_HEIGHT);
  }

  let lastX: number | null = null;
  let lean = 0;
  let frame = 0;
  let last = performance.now();

  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    const seconds = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (document.hidden) return;
    const pose = options.readPose(now);
    if (!pose || pose.ground < -pose.length || pose.ground - pose.lift > window.innerHeight + pose.length) {
      canvas.style.visibility = "hidden";
      lastX = null;
      options.onMoved(null);
      return;
    }
    canvas.style.visibility = "visible";

    const unit = pose.length / BOARD_LENGTH;
    const rolled = lastX === null ? 0 : (pose.x - lastX) / unit;
    lastX = pose.x;
    for (const [i, wheel] of wheels.entries()) {
      // Wheels on the far side are mounted the other way round.
      wheel.rotation.z -= (rolled / WHEEL_RADIUS) * (i % 2 === 0 ? 1 : -1) * (Math.cos(pose.turn) < 0 ? -1 : 1);
    }
    lean = damp(lean, Math.max(-1, Math.min(1, rolled / Math.max(seconds, 0.004) / 40)), 6, seconds);

    const lift = pose.lift / unit;
    const yaw = pose.turn + TURN;
    holder.rotation.set(pose.flip, yaw, pose.pitch + Math.abs(lean) * 0.03);
    holder.position.y = middle + lift;
    shadow.rotation.y = yaw;
    const near = 1 / (1 + lift * 0.45);
    shadow.material.opacity = 0.45 * near;
    shadow.scale.setScalar(0.85 + 0.15 * near);

    const left = pose.x - (pose.length * CANVAS_WIDTH) / 2;
    const top = pose.ground - pose.length * CANVAS_HEIGHT * GROUND_AT;
    canvas.style.transform = `translate(${left.toFixed(2)}px, ${top.toFixed(2)}px) scale(${(pose.length / longest).toFixed(4)})`;
    renderer.render(scene, camera);

    const boxHeight = pose.length * 0.34;
    options.onMoved({
      x: pose.x - pose.length / 2,
      y: pose.ground - pose.lift - boxHeight,
      width: pose.length,
      height: boxHeight,
    });
  }

  window.addEventListener("resize", layout);
  layout();
  frame = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", layout);
    scene.traverse((object) => {
      if (!(object instanceof Mesh)) return;
      object.geometry.dispose();
      const material = object.material as Material & { map?: Texture | null };
      material.map?.dispose();
      material.dispose();
    });
    studio.dispose();
    renderer.dispose();
  };
}
