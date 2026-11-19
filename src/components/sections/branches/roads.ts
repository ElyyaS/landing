import { WORLD } from "./data";

type RoadFile = {
  width: number;
  height: number;
  scale: number;
  layers: Record<RoadClass, number[][]>;
};

type RoadClass = "minor" | "tertiary" | "secondary" | "primary" | "highway" | "water" | "rail";

export type RoadLayers = Record<RoadClass, Path2D>;

export type DrawView = {
  width: number;
  height: number;
  dpr: number;
  k: number;
  tx: number;
  ty: number;
  zoom: number;
};

let cache: Promise<RoadLayers> | null = null;

export function loadRoadLayers(): Promise<RoadLayers> {
  cache ??= fetch("/maps/mashhad-roads-v1.json", { cache: "force-cache" })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Unable to load map data: ${response.status}`);
      }

      return response.json() as Promise<RoadFile>;
    })
    .then(buildLayers)
    .catch((error: unknown) => {
      cache = null;
      throw error;
    });

  return cache;
}

function buildLayers(file: RoadFile): RoadLayers {
  const sx = WORLD.width / file.width / file.scale;
  const sy = WORLD.height / file.height / file.scale;
  const layers = {} as RoadLayers;
  for (const name of Object.keys(file.layers) as RoadClass[]) {
    const path = new Path2D();
    for (const line of file.layers[name]) {
      let x = 0;
      let y = 0;
      for (let i = 0; i < line.length; i += 2) {
        x += line[i];
        y += line[i + 1];
        if (i === 0) path.moveTo(x * sx, y * sy);
        else path.lineTo(x * sx, y * sy);
      }
    }
    layers[name] = path;
  }
  return layers;
}

export function drawMap(ctx: CanvasRenderingContext2D, layers: RoadLayers | null, v: DrawView) {
  const { width, height, dpr, k, tx, ty, zoom } = v;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const bg = ctx.createRadialGradient(width * 0.45, height * 0.5, 0, width * 0.45, height * 0.5, Math.max(width, height) * 0.8);
  bg.addColorStop(0, "#0a1a24");
  bg.addColorStop(1, "#040b11");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  ctx.setTransform(dpr * k, 0, 0, dpr * k, dpr * tx, dpr * ty);
  const strokeScale = Math.pow(zoom, 0.45) / k;
  const px = (w: number) => w * strokeScale;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const cx = WORLD.width * 0.45;
  const cy = WORLD.height * 0.48;
  const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, WORLD.width * 0.42);
  glow.addColorStop(0, "rgba(30, 140, 170, 0.14)");
  glow.addColorStop(1, "rgba(30, 140, 170, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, WORLD.width, WORLD.height);

  if (layers) {
    const stroke = (path: Path2D, color: string, w: number, dash?: number[]) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = px(w);
      ctx.setLineDash(dash ? dash.map((d) => px(d)) : []);
      ctx.stroke(path);
    };

    stroke(layers.water, "rgba(34, 198, 181, 0.08)", 7);
    stroke(layers.water, "rgba(34, 198, 181, 0.4)", 1.4);

    stroke(layers.minor, "rgba(70, 155, 185, 0.16)", 0.5);
    stroke(layers.tertiary, "rgba(70, 170, 200, 0.26)", 0.7);
    stroke(layers.secondary, "rgba(70, 180, 210, 0.36)", 0.85);

    stroke(layers.rail, "rgba(120, 160, 180, 0.35)", 0.8, [3, 3]);

    stroke(layers.primary, "rgba(40, 190, 225, 0.07)", 5);
    stroke(layers.primary, "rgba(80, 200, 230, 0.48)", 1);

    stroke(layers.highway, "rgba(40, 200, 235, 0.06)", 10);
    stroke(layers.highway, "rgba(40, 200, 235, 0.12)", 4);
    stroke(layers.highway, "rgba(120, 228, 248, 0.7)", 1.3);
    ctx.setLineDash([]);
  }

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const vig = ctx.createRadialGradient(width / 2, height / 2, Math.min(width, height) * 0.35, width / 2, height / 2, Math.max(width, height) * 0.75);
  vig.addColorStop(0, "rgba(3, 9, 14, 0)");
  vig.addColorStop(1, "rgba(3, 9, 14, 0.7)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, width, height);
}
