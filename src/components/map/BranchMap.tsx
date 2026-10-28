"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type {
  CSSProperties,
  MouseEvent as ReactMouseEvent,
  PointerEvent as ReactPointerEvent,
} from "react";
import "./BranchMap.css";
import {
  DEFAULT_BRANCHES,
  DEFAULT_LANDMARKS,
  WORLD,
  googleMapsUrl,
  project,
} from "./data";
import { drawMap, loadRoadLayers, type RoadLayers } from "./roads";
import type { Branch, Landmark } from "./types";
import {
  BuildingIcon,
  ChevronIcon,
  CompassIcon,
  ExternalIcon,
  HaramIcon,
  LocateIcon,
  LocationIcon,
  LogoIcon,
  MinusIcon,
  MountainIcon,
  PinIcon,
  PlusIcon,
  TreeIcon,
} from "./icons";

export type BranchMapProps = {
  branches?: Branch[];
  landmarks?: Landmark[];
  title?: string | null;
  locationLabel?: string;
  onBranchClick?: (branch: Branch) => void | boolean;
  className?: string;
  style?: CSSProperties;
};

type View = { zoom: number; cx: number; cy: number };
type Size = { w: number; h: number };
type Cluster = {
  id: string;
  x: number;
  y: number;
  wx: number;
  wy: number;
  branches: Branch[];
};

const MAX_ZOOM = 6;
const CLUSTER_PX = 36;
const DRAG_THRESHOLD = 5;
const INITIAL_VIEW: View = {
  zoom: 1,
  cx: WORLD.width / 2,
  cy: WORLD.height / 2,
};

const faNum = (n: number) => n.toLocaleString("fa-IR");
const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));
const baseScale = (s: Size) => Math.min(s.w / WORLD.width, s.h / WORLD.height);
function clampView(v: View, s: Size): View {
  const zoom = clamp(v.zoom, 1, MAX_ZOOM);
  const k = baseScale(s) * zoom;

  if (k <= 0) return v;

  const hw = s.w / (2 * k);
  const hh = s.h / (2 * k);

  return {
    zoom,
    cx:
      hw >= WORLD.width / 2
        ? WORLD.width / 2
        : clamp(v.cx, hw, WORLD.width - hw),
    cy:
      hh >= WORLD.height / 2
        ? WORLD.height / 2
        : clamp(v.cy, hh, WORLD.height - hh),
  };
}

function clusterLabel(list: Branch[]) {
  if (list.every((b) => b.number != null)) {
    const nums = list.map((b) => b.number!).sort((a, b) => a - b);
    return `شعبه ${nums.map(faNum).join("،")}`;
  }
  return `${faNum(list.length)} شعبه`;
}

export default function BranchMap({
  branches = DEFAULT_BRANCHES,
  landmarks = DEFAULT_LANDMARKS,
  title = "مجموعه بعثت",
  locationLabel = "مشهد، استان خراسان رضوی",
  onBranchClick,
  className,
  style,
}: BranchMapProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [layers, setLayers] = useState<RoadLayers | null>(null);
  const [size, setSize] = useState<Size>({ w: 0, h: 0 });
  const [view, setView] = useState<View>(INITIAL_VIEW);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const viewRef = useRef(view);
  const sizeRef = useRef(size);
  const animRef = useRef<number | null>(null);
  const suppressClickRef = useRef(false);

  const commit = useCallback((next: View) => {
    const v = clampView(next, sizeRef.current);
    viewRef.current = v;
    setView(v);
  }, []);

  const stopAnimation = () => {
    if (animRef.current != null) cancelAnimationFrame(animRef.current);
    animRef.current = null;
  };

  const animateTo = useCallback(
    (target: View, duration = 650) => {
      stopAnimation();
      const from = viewRef.current;
      const to = clampView(target, sizeRef.current);
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const e = 1 - Math.pow(1 - t, 3);
        commit({
          zoom: from.zoom + (to.zoom - from.zoom) * e,
          cx: from.cx + (to.cx - from.cx) * e,
          cy: from.cy + (to.cy - from.cy) * e,
        });
        animRef.current = t < 1 ? requestAnimationFrame(step) : null;
      };
      animRef.current = requestAnimationFrame(step);
    },
    [commit],
  );

  const zoomAt = useCallback(
    (mx: number, my: number, nextZoom: number) => {
      const s = sizeRef.current;
      const v = viewRef.current;
      const k = baseScale(s) * v.zoom;
      const wx = v.cx + (mx - s.w / 2) / k;
      const wy = v.cy + (my - s.h / 2) / k;
      const zoom = clamp(nextZoom, 1, MAX_ZOOM);
      const k2 = baseScale(s) * zoom;
      commit({
        zoom,
        cx: wx - (mx - s.w / 2) / k2,
        cy: wy - (my - s.h / 2) / k2,
      });
    },
    [commit],
  );

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const s = { w: width, h: height };
      sizeRef.current = s;
      setSize(s);
      commit(viewRef.current);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [commit]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !size.w || !size.h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = Math.round(size.w * dpr);
    const ch = Math.round(size.h * dpr);
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const k = baseScale(size) * view.zoom;
    const frame = requestAnimationFrame(() =>
      drawMap(ctx, layers, {
        width: size.w,
        height: size.h,
        dpr,
        k,
        tx: size.w / 2 - view.cx * k,
        ty: size.h / 2 - view.cy * k,
        zoom: view.zoom,
      }),
    );
    return () => cancelAnimationFrame(frame);
  }, [size, view, layers]);

  useEffect(() => {
    let alive = true;
    loadRoadLayers().then((l) => alive && setLayers(l));
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if ((e.target as Element).closest("[data-map-ui]")) return;
      e.preventDefault();
      stopAnimation();
      const rect = el.getBoundingClientRect();
      zoomAt(
        e.clientX - rect.left,
        e.clientY - rect.top,
        viewRef.current.zoom * Math.exp(-e.deltaY * 0.0015),
      );
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomAt]);

  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef({ startX: 0, startY: 0, moved: false, pinchDist: 0 });

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as Element).closest("[data-map-ui]")) return;
    stopAnimation();
    const rect = e.currentTarget.getBoundingClientRect();
    pointers.current.set(e.pointerId, {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    const g = gesture.current;
    if (pointers.current.size === 1) {
      g.startX = e.clientX;
      g.startY = e.clientY;
      g.moved = false;
    } else if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      g.pinchDist = Math.hypot(a.x - b.x, a.y - b.y);
      g.moved = true;
    }
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const prev = pointers.current.get(e.pointerId);
    if (!prev) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const cur = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    const g = gesture.current;

    if (
      !g.moved &&
      Math.hypot(e.clientX - g.startX, e.clientY - g.startY) > DRAG_THRESHOLD
    ) {
      g.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }

    if (pointers.current.size === 2) {
      const other = [...pointers.current.entries()].find(
        ([id]) => id !== e.pointerId,
      )![1];
      const dist = Math.hypot(cur.x - other.x, cur.y - other.y);
      const midPrev = { x: (prev.x + other.x) / 2, y: (prev.y + other.y) / 2 };
      const mid = { x: (cur.x + other.x) / 2, y: (cur.y + other.y) / 2 };
      if (g.pinchDist > 0)
        zoomAt(mid.x, mid.y, viewRef.current.zoom * (dist / g.pinchDist));
      g.pinchDist = dist;
      const k = baseScale(sizeRef.current) * viewRef.current.zoom;
      const v = viewRef.current;
      commit({
        ...v,
        cx: v.cx - (mid.x - midPrev.x) / k,
        cy: v.cy - (mid.y - midPrev.y) / k,
      });
    } else if (g.moved) {
      const k = baseScale(sizeRef.current) * viewRef.current.zoom;
      const v = viewRef.current;
      commit({
        ...v,
        cx: v.cx - (cur.x - prev.x) / k,
        cy: v.cy - (cur.y - prev.y) / k,
      });
    }
    pointers.current.set(e.pointerId, cur);
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!pointers.current.delete(e.pointerId)) return;
    if (gesture.current.moved) {
      suppressClickRef.current = true;
      setTimeout(() => (suppressClickRef.current = false), 0);
    }
    if (pointers.current.size === 0) gesture.current.moved = false;
  };

  useEffect(() => {
    if (!menuOpen) return;
    const close = (e: PointerEvent) => {
      if (!(e.target as Element).closest(`.bm-locationWrap`))
        setMenuOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [menuOpen]);

  const k = baseScale(size) * view.zoom;
  const tx = size.w / 2 - view.cx * k;
  const ty = size.h / 2 - view.cy * k;
  const toScreen = (lat: number, lng: number) => {
    const p = project(lat, lng);
    return { x: p.x * k + tx, y: p.y * k + ty };
  };
  const placed = useMemo(
    () => branches.map((b) => ({ b, ...project(b.lat, b.lng) })),
    [branches],
  );

  const clusters = useMemo<Cluster[]>(() => {
    if (!size.w) return [];
    const pts = placed.map((p) => ({
      ...p,
      sx: p.x * k + tx,
      sy: p.y * k + ty,
    }));
    const used = new Set<string>();
    const out: Cluster[] = [];
    for (const p of pts) {
      if (used.has(p.b.id)) continue;
      const group = pts.filter(
        (q) =>
          !used.has(q.b.id) &&
          Math.hypot(q.sx - p.sx, q.sy - p.sy) < CLUSTER_PX,
      );
      group.forEach((q) => used.add(q.b.id));
      out.push({
        id: group.map((q) => q.b.id).join("-"),
        x: group.reduce((s, q) => s + q.sx, 0) / group.length,
        y: group.reduce((s, q) => s + q.sy, 0) / group.length,
        wx: group.reduce((s, q) => s + q.x, 0) / group.length,
        wy: group.reduce((s, q) => s + q.y, 0) / group.length,
        branches: group.map((q) => q.b),
      });
    }
    return out;
  }, [placed, k, tx, ty, size.w]);

  const handleBranchClick = (e: ReactMouseEvent, branch: Branch) => {
    if (suppressClickRef.current || onBranchClick?.(branch) === false)
      e.preventDefault();
  };

  const zoomToCluster = (c: Cluster) => {
    if (suppressClickRef.current) return;
    animateTo({
      zoom: Math.min(MAX_ZOOM, viewRef.current.zoom * 2.5),
      cx: c.wx,
      cy: c.wy,
    });
  };

  const flyToBranch = (b: Branch) => {
    setActiveId(b.id);
    setMenuOpen(false);
    const p = project(b.lat, b.lng);
    animateTo({ zoom: Math.max(viewRef.current.zoom, 3), cx: p.x, cy: p.y });
  };

  const zoomBy = (factor: number) => {
    const v = viewRef.current;
    animateTo({ ...v, zoom: v.zoom * factor }, 300);
  };

  return (
    <div dir="rtl" className={`bm-root ${className ?? ""}`} style={style}>
      {title !== null && (
        <header className="bm-header">
          <LogoIcon className="bm-logo" />
          <span>{title}</span>
        </header>
      )}

      <div
        ref={viewportRef}
        className="bm-viewport"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <canvas ref={canvasRef} className="bm-canvas" aria-hidden />

        <div className="bm-overlay">
          {landmarks.map((l) => {
            const p = toScreen(l.lat, l.lng);
            return (
              <div
                key={l.id}
                className={`bm-landmark bm-lm_${l.kind}`}
                style={{ transform: `translate(${p.x}px, ${p.y}px)` }}
              >
                <LandmarkGlyph landmark={l} />
              </div>
            );
          })}

          {clusters.map((c) => {
            if (c.branches.length === 1) {
              const b = c.branches[0];
              return (
                <a
                  key={c.id}
                  href={googleMapsUrl(b)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`bm-pin ${activeId === b.id ? "bm-active" : ""}`}
                  style={{ transform: `translate(${c.x}px, ${c.y}px)` }}
                  onClick={(e) => handleBranchClick(e, b)}
                  draggable={false}
                  aria-label={`${b.name} در گوگل مپ`}
                >
                  <span className="bm-pulse" />
                  <PinIcon className="bm-pinIcon" />
                  <span className="bm-pinLabel">{b.name}</span>
                  <span className="bm-tooltip">
                    مسیریابی در گوگل مپ
                    <ExternalIcon />
                  </span>
                </a>
              );
            }
            return (
              <button
                key={c.id}
                type="button"
                className="bm-cluster"
                style={{ transform: `translate(${c.x}px, ${c.y}px)` }}
                onClick={() => zoomToCluster(c)}
                aria-label={`${clusterLabel(c.branches)} — برای دیدن جزئیات زوم کنید`}
              >
                <span className="bm-clusterRing" />
                <PinIcon className={`bm-pinIcon bm-clusterPinBack`} />
                <PinIcon className={`bm-pinIcon bm-clusterPinFront`} />
                <span className="bm-badge">{faNum(c.branches.length)}</span>
                <span className="bm-clusterLabel">
                  {clusterLabel(c.branches)}
                </span>
              </button>
            );
          })}
        </div>

        <div className="bm-compass" data-map-ui aria-hidden>
          <span>N</span>
          <CompassIcon />
        </div>

        <div className="bm-controls" data-map-ui>
          <div className="bm-zoomGroup">
            <button
              type="button"
              onClick={() => zoomBy(1.6)}
              aria-label="بزرگ‌نمایی"
            >
              <PlusIcon />
            </button>
            <button
              type="button"
              onClick={() => zoomBy(1 / 1.6)}
              aria-label="کوچک‌نمایی"
            >
              <MinusIcon />
            </button>
          </div>
          <button
            type="button"
            className="bm-locateBtn"
            onClick={() => {
              setActiveId(null);
              animateTo(INITIAL_VIEW);
            }}
            aria-label="نمایش کل نقشه"
            title="نمایش کل نقشه"
          >
            <LocateIcon />
          </button>
        </div>

        <a
          className="bm-attribution"
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noopener noreferrer"
          data-map-ui
          dir="ltr"
        >
          © OpenStreetMap
        </a>

        <div className="bm-legend" data-map-ui>
          <span>
            <PinIcon className="bm-legendPin" />
            موقعیت شعب
          </span>
          <span>
            <i className="bm-legendRing" />
            گروه شعب نزدیک
          </span>
        </div>

        <div className="bm-locationWrap" data-map-ui>
          {menuOpen && (
            <ul className="bm-menu" role="listbox">
              {branches.map((b) => (
                <li key={b.id}>
                  <button
                    type="button"
                    onClick={() => flyToBranch(b)}
                    className={activeId === b.id ? "bm-menuActive" : ""}
                  >
                    <LocationIcon />
                    {b.name}
                  </button>
                </li>
              ))}
            </ul>
          )}
          <button
            type="button"
            className="bm-location"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
          >
            <LocationIcon />
            <span>{locationLabel}</span>
            <ChevronIcon className={menuOpen ? "bm-chevronOpen" : ""} />
          </button>
        </div>
      </div>
    </div>
  );
}

function LandmarkGlyph({ landmark: l }: { landmark: Landmark }) {
  switch (l.kind) {
    case "city":
      return (
        <>
          <strong>{l.label}</strong>
          {l.sublabel && <small>{l.sublabel}</small>}
        </>
      );
    case "dot":
      return <i />;
    default: {
      const Icon = {
        mountain: MountainIcon,
        park: TreeIcon,
        haram: HaramIcon,
        building: BuildingIcon,
      }[l.kind];
      return (
        <>
          <Icon />
          {l.label && <span>{l.label}</span>}
          {l.sublabel && <span>{l.sublabel}</span>}
        </>
      );
    }
  }
}
