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

const MAX_ZOOM = 40;
const CLUSTER_PX = 28;
const DRAG_THRESHOLD = 5;
const INITIAL_VIEW: View = {
  zoom: 1.7,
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
  const [expandedClusterId, setExpandedClusterId] = useState<string | null>(
    null,
  );

  const viewRef = useRef(view);
  const sizeRef = useRef(size);
  const animRef = useRef<number | null>(null);
  const suppressClickRef = useRef(false);

  const commit = useCallback((next: View) => {
    const v = clampView(next, sizeRef.current);
    viewRef.current = v;
    setView(v);
  }, []);

  const stopAnimation = useCallback(() => {
    if (animRef.current != null) cancelAnimationFrame(animRef.current);
    animRef.current = null;
  }, []);

  useEffect(() => () => stopAnimation(), [stopAnimation]);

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
    [commit, stopAnimation],
  );

  const zoomAt = useCallback(
    (mx: number, my: number, nextZoom: number) => {
      const s = sizeRef.current;
      const v = viewRef.current;
      const scale = baseScale(s) * v.zoom;

      if (scale <= 0) return;

      const wx = v.cx + (mx - s.w / 2) / scale;
      const wy = v.cy + (my - s.h / 2) / scale;
      const zoom = clamp(nextZoom, 1, MAX_ZOOM);
      const nextScale = baseScale(s) * zoom;

      commit({
        zoom,
        cx: wx - (mx - s.w / 2) / nextScale,
        cy: wy - (my - s.h / 2) / nextScale,
      });
    },
    [commit],
  );

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const ro = new ResizeObserver(([entry]) => {
      const nextSize = {
        w: entry.contentRect.width,
        h: entry.contentRect.height,
      };
      sizeRef.current = nextSize;
      setSize(nextSize);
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

    const scale = baseScale(size) * view.zoom;
    const frame = requestAnimationFrame(() =>
      drawMap(ctx, layers, {
        width: size.w,
        height: size.h,
        dpr,
        k: scale,
        tx: size.w / 2 - view.cx * scale,
        ty: size.h / 2 - view.cy * scale,
        zoom: view.zoom,
      }),
    );

    return () => cancelAnimationFrame(frame);
  }, [size, view, layers]);

  useEffect(() => {
    let alive = true;

    loadRoadLayers().then((result) => {
      if (alive) setLayers(result);
    });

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
  }, [zoomAt, stopAnimation]);

  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef({
    startX: 0,
    startY: 0,
    moved: false,
    pinchDist: 0,
  });

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as Element).closest("[data-map-ui], .bm-branchMarker")) {
      return;
    }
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
      )?.[1];

      if (!other) return;

      const dist = Math.hypot(cur.x - other.x, cur.y - other.y);
      const midPrev = {
        x: (prev.x + other.x) / 2,
        y: (prev.y + other.y) / 2,
      };
      const mid = {
        x: (cur.x + other.x) / 2,
        y: (cur.y + other.y) / 2,
      };

      if (g.pinchDist > 0) {
        zoomAt(mid.x, mid.y, viewRef.current.zoom * (dist / g.pinchDist));
      }

      g.pinchDist = dist;

      const scale = baseScale(sizeRef.current) * viewRef.current.zoom;
      const v = viewRef.current;

      if (scale > 0) {
        commit({
          ...v,
          cx: v.cx - (mid.x - midPrev.x) / scale,
          cy: v.cy - (mid.y - midPrev.y) / scale,
        });
      }
    } else if (g.moved) {
      const scale = baseScale(sizeRef.current) * viewRef.current.zoom;
      if (scale <= 0) return;

      const v = viewRef.current;

      commit({
        ...v,
        cx: v.cx - (cur.x - prev.x) / scale,
        cy: v.cy - (cur.y - prev.y) / scale,
      });
    }

    pointers.current.set(e.pointerId, cur);
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!pointers.current.delete(e.pointerId)) return;

    if (gesture.current.moved) {
      suppressClickRef.current = true;
      setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);
    }

    if (pointers.current.size === 0) {
      gesture.current.moved = false;
      gesture.current.pinchDist = 0;
    }
  };

  useEffect(() => {
    if (!menuOpen) return;

    const close = (e: PointerEvent) => {
      if (!(e.target as Element).closest(".bm-locationWrap")) {
        setMenuOpen(false);
      }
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
    () =>
      branches.map((branch) => ({
        b: branch,
        ...project(branch.lat, branch.lng),
      })),
    [branches],
  );

  const clusters = useMemo<Cluster[]>(() => {
    if (!size.w || !size.h) return [];

    const points = placed.map((p) => ({
      ...p,
      sx: p.x * k + tx,
      sy: p.y * k + ty,
    }));

    const groups: (typeof points)[] = [];
    const used = new Set<string>();

    for (const point of points) {
      if (used.has(point.b.id)) continue;

      const group = [point];
      used.add(point.b.id);

      for (let i = 0; i < group.length; i++) {
        const current = group[i];

        for (const candidate of points) {
          if (used.has(candidate.b.id)) continue;

          if (
            Math.hypot(candidate.sx - current.sx, candidate.sy - current.sy) <
            CLUSTER_PX
          ) {
            group.push(candidate);
            used.add(candidate.b.id);
          }
        }
      }

      groups.push(group);
    }

    return groups.flatMap((group) => {
      const branchesInGroup = group.map((p) => p.b);
      const id = branchesInGroup.map((b) => b.id).join("-");

      if (expandedClusterId === id && group.length > 1) {
        const centerX = group.reduce((sum, p) => sum + p.sx, 0) / group.length;
        const centerY = group.reduce((sum, p) => sum + p.sy, 0) / group.length;
        const radius = Math.max(32, group.length * 10);

        return group.map((point, index) => {
          const angle = -Math.PI / 2 + (2 * Math.PI * index) / group.length;

          return {
            id: `${id}-${point.b.id}`,
            x: centerX + Math.cos(angle) * radius,
            y: centerY + Math.sin(angle) * radius,
            wx: point.x,
            wy: point.y,
            branches: [point.b],
          };
        });
      }

      return [
        {
          id,
          x: group.reduce((sum, p) => sum + p.sx, 0) / group.length,
          y: group.reduce((sum, p) => sum + p.sy, 0) / group.length,
          wx: group.reduce((sum, p) => sum + p.x, 0) / group.length,
          wy: group.reduce((sum, p) => sum + p.y, 0) / group.length,
          branches: branchesInGroup,
        },
      ];
    });
  }, [placed, k, tx, ty, size.w, size.h, expandedClusterId]);

  const handleBranchClick = (
    e: ReactMouseEvent<HTMLAnchorElement>,
    branch: Branch,
  ) => {
    if (suppressClickRef.current || onBranchClick?.(branch) === false) {
      e.preventDefault();
    }
  };

  const zoomToCluster = (cluster: Cluster) => {
    if (suppressClickRef.current) return;

    if (cluster.branches.length > 1 && viewRef.current.zoom >= MAX_ZOOM - 0.1) {
      setExpandedClusterId((current) =>
        current === cluster.id ? null : cluster.id,
      );
      return;
    }

    setExpandedClusterId(null);

    const points = cluster.branches.map((branch) =>
      project(branch.lat, branch.lng),
    );

    const minX = Math.min(...points.map((p) => p.x));
    const maxX = Math.max(...points.map((p) => p.x));
    const minY = Math.min(...points.map((p) => p.y));
    const maxY = Math.max(...points.map((p) => p.y));

    animateTo({
      zoom: Math.min(MAX_ZOOM, Math.max(viewRef.current.zoom * 2.5, 6)),
      cx: (minX + maxX) / 2,
      cy: (minY + maxY) / 2,
    });
  };

  const flyToBranch = (branch: Branch) => {
    setActiveId(branch.id);
    setMenuOpen(false);
    setExpandedClusterId(null);

    const p = project(branch.lat, branch.lng);

    animateTo({
      zoom: Math.max(viewRef.current.zoom, 4),
      cx: p.x,
      cy: p.y,
    });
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
          {landmarks.map((landmark) => {
            const p = toScreen(landmark.lat, landmark.lng);

            return (
              <div
                key={landmark.id}
                className={`bm-landmark bm-lm_${landmark.kind}`}
                style={{ transform: `translate(${p.x}px, ${p.y}px)` }}
              >
                <LandmarkGlyph landmark={landmark} />
              </div>
            );
          })}

          {clusters.map((cluster) => {
            if (cluster.branches.length === 1) {
              const branch = cluster.branches[0];

              return (
                <a
                  key={cluster.id}
                  href={googleMapsUrl(branch)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`bm-pin ${activeId === branch.id ? "bm-active" : ""}`}
                  style={{
                    transform: `translate(${cluster.x}px, ${cluster.y}px)`,
                  }}
                  onClick={(e) => handleBranchClick(e, branch)}
                  draggable={false}
                  aria-label={`${branch.name} در گوگل مپ`}
                >
                  <span className="bm-pulse" />
                  <PinIcon className="bm-pinIcon" />
                  <span className="bm-pinLabel">{branch.name}</span>
                  <span className="bm-tooltip">
                    مسیریابی در گوگل مپ
                    <ExternalIcon />
                  </span>
                </a>
              );
            }

            return (
              <button
                key={cluster.id}
                type="button"
                className="bm-cluster"
                style={{
                  transform: `translate(${cluster.x}px, ${cluster.y}px)`,
                }}
                onClick={() => zoomToCluster(cluster)}
                aria-label={`${clusterLabel(cluster.branches)} — برای دیدن جزئیات زوم کنید`}
              >
                <span className="bm-clusterRing" />
                {cluster.branches.slice(0, 4).map((branch, index, array) => {
                  const offset = index - (array.length - 1) / 2;

                  return (
                    <span
                      key={branch.id}
                      className="bm-clusterPinLayer"
                      style={{
                        position: "absolute",
                        inset: 0,
                        transform: `translate(${offset * 9}px, ${-index * 5}px)`,
                        zIndex: index + 1,
                        pointerEvents: "none",
                      }}
                    >
                      <PinIcon className="bm-pinIcon" />
                    </span>
                  );
                })}
                <span className="bm-badge">
                  {faNum(cluster.branches.length)}
                </span>
                <span className="bm-clusterLabel">
                  {clusterLabel(cluster.branches)}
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
              setExpandedClusterId(null);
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
              {branches.map((branch) => (
                <li key={branch.id}>
                  <button
                    type="button"
                    onClick={() => flyToBranch(branch)}
                    className={activeId === branch.id ? "bm-menuActive" : ""}
                  >
                    <LocationIcon />
                    {branch.name}
                  </button>
                </li>
              ))}
            </ul>
          )}

          <button
            type="button"
            className="bm-location"
            onClick={() => setMenuOpen((open) => !open)}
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

function LandmarkGlyph({ landmark }: { landmark: Landmark }) {
  switch (landmark.kind) {
    case "city":
      return (
        <>
          <strong>{landmark.label}</strong>
          {landmark.sublabel && <small>{landmark.sublabel}</small>}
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
      }[landmark.kind];

      return (
        <>
          <Icon />
          {landmark.label && <span>{landmark.label}</span>}
          {landmark.sublabel && <span>{landmark.sublabel}</span>}
        </>
      );
    }
  }
}
