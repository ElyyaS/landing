"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";

import "./BranchMap.css";

import { DEFAULT_BRANCHES, DEFAULT_LANDMARKS, WORLD, project } from "./data";

import { drawMap, loadRoadLayers, type RoadLayers } from "./roads";

import type { Branch, Landmark } from "./types";

import {
  BuildingIcon,
  CompassIcon,
  HaramIcon,
  LocateIcon,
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

  onBranchClick?: (branch: Branch) => void | boolean;

  className?: string;

  style?: CSSProperties;

  onReset?: () => void;
};

type View = { zoom: number; cx: number; cy: number };

type Size = { w: number; h: number };

type MapPoint = {
  branch: Branch;
  actualX: number;
  actualY: number;
};

type BranchGroup = {
  key: string;
  points: MapPoint[];
  centerX: number;
  centerY: number;
};

const MAX_ZOOM = 40;

const BRANCH_FOCUS_ZOOM = 16;

const MOBILE_BRANCH_FOCUS_ZOOM = 24;

const MAX_CLUSTER_RADIUS = 28;

const MIN_CLUSTER_RADIUS = 8;

const DRAG_THRESHOLD = 5;

const INITIAL_VIEW: View = {
  zoom: 2.5,

  cx: WORLD.width / 2,

  cy: WORLD.height / 2,
};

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

function getResponsiveInitialView(size: Size, branches: Branch[]): View {
  if (!size.w || !size.h || size.w > 768 || !branches.length) {
    return clampView(INITIAL_VIEW, size);
  }

  const points = branches.map((branch) => project(branch.lat, branch.lng));
  const minX = Math.min(...points.map((point) => point.x));
  const maxX = Math.max(...points.map((point) => point.x));
  const minY = Math.min(...points.map((point) => point.y));
  const maxY = Math.max(...points.map((point) => point.y));
  const spanX = Math.max(maxX - minX, 80);
  const spanY = Math.max(maxY - minY, 80);
  const paddingX = clamp(size.w * 0.12, 28, 64);
  const paddingY = clamp(size.h * 0.12, 48, 86);
  const fitZoom =
    Math.min((size.w - paddingX * 2) / spanX, (size.h - paddingY * 2) / spanY) /
    baseScale(size);
  // Keep every branch inside the mobile frame while using the available space
  // more efficiently so nearby branches remain visually distinguishable.
  const compactBoost = size.w <= 430 ? 1.12 : 1.06;

  return clampView(
    {
      zoom: fitZoom * compactBoost,
      cx: (minX + maxX) / 2,
      cy: (minY + maxY) / 2,
    },
    size,
  );
}

export default function BranchMap({
  branches = DEFAULT_BRANCHES,

  landmarks = DEFAULT_LANDMARKS,

  title = "واحدهای آموزشی مدارس بعثت",

  onBranchClick,

  onReset,

  className,

  style,
}: BranchMapProps) {
  const viewportRef = useRef<HTMLDivElement>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [layers, setLayers] = useState<RoadLayers | null>(null);

  const [roadDataUnavailable, setRoadDataUnavailable] = useState(false);

  const [size, setSize] = useState<Size>({ w: 0, h: 0 });

  const [view, setView] = useState<View>(INITIAL_VIEW);

  const [activeId, setActiveId] = useState<string | null>(null);

  const [expandedClusterKey, setExpandedClusterKey] = useState<string | null>(
    null,
  );

  const viewRef = useRef(view);

  const sizeRef = useRef(size);

  const animRef = useRef<number | null>(null);

  const suppressClickRef = useRef(false);

  const commit = useCallback((next: View) => {
    const v = clampView(next, sizeRef.current);

    const previous = viewRef.current;
    if (
      v.zoom === previous.zoom &&
      v.cx === previous.cx &&
      v.cy === previous.cy
    ) {
      return;
    }

    if (v.zoom !== previous.zoom) {
      setExpandedClusterKey(null);
    }

    viewRef.current = v;

    setView(v);
  }, []);

  const stopAnimation = useCallback(() => {
    if (animRef.current != null) cancelAnimationFrame(animRef.current);

    animRef.current = null;
  }, []);

  useEffect(() => () => stopAnimation(), [stopAnimation]);

  const animateTo = useCallback(
    (target: View, duration = 820) => {
      stopAnimation();

      const from = viewRef.current;

      const to = clampView(target, sizeRef.current);

      const start = performance.now();

      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);

        const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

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

      if (
        nextSize.w === sizeRef.current.w &&
        nextSize.h === sizeRef.current.h
      ) {
        return;
      }

      const wasUnmeasured = !sizeRef.current.w && !sizeRef.current.h;

      sizeRef.current = nextSize;

      setSize(nextSize);

      if (wasUnmeasured) {
        const initialView = getResponsiveInitialView(nextSize, branches);
        viewRef.current = initialView;
        setView(initialView);
      } else {
        commit(viewRef.current);
      }
    });

    ro.observe(el);

    return () => ro.disconnect();
  }, [branches, commit]);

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
    const viewport = viewportRef.current;

    if (!viewport) return;

    const load = () => {
      loadRoadLayers()
        .then((result) => {
          if (alive) {
            setLayers(result);
            setRoadDataUnavailable(false);
          }
        })
        .catch(() => {
          if (alive) setRoadDataUnavailable(true);
        });
    };

    if (!("IntersectionObserver" in window)) {
      load();

      return () => {
        alive = false;
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;

        observer.disconnect();
        load();
      },
      { rootMargin: "600px 0px" },
    );

    observer.observe(viewport);

    return () => {
      alive = false;
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const el = viewportRef.current;

    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if ((e.target as Element).closest("[data-map-ui]")) return;

      if (!e.cancelable) return;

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

    setExpandedClusterKey(null);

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
        branch,
        ...project(branch.lat, branch.lng),
      })),

    [branches],
  );

  const branchGroups = useMemo<BranchGroup[]>(() => {
    const points: MapPoint[] = placed.map((point) => ({
      branch: point.branch,
      actualX: point.x * k + tx,
      actualY: point.y * k + ty,
    }));

    const visited = new Set<number>();
    const result: BranchGroup[] = [];
    const proximity = clamp(
      MAX_CLUSTER_RADIUS - (view.zoom - INITIAL_VIEW.zoom) * 0.9,
      MIN_CLUSTER_RADIUS,
      MAX_CLUSTER_RADIUS,
    );
    const responsiveProximity =
      size.w <= 430
        ? Math.min(proximity, 5)
        : size.w <= 768
          ? Math.min(proximity, 8)
          : proximity;

    for (let i = 0; i < points.length; i++) {
      if (visited.has(i)) continue;
      const group = [i];
      visited.add(i);

      for (let cursor = 0; cursor < group.length; cursor++) {
        const current = points[group[cursor]];
        for (let j = 0; j < points.length; j++) {
          if (visited.has(j)) continue;
          if (
            Math.hypot(
              current.actualX - points[j].actualX,
              current.actualY - points[j].actualY,
            ) <= responsiveProximity
          ) {
            visited.add(j);
            group.push(j);
          }
        }
      }

      const count = group.length;
      const centerX =
        group.reduce((sum, index) => sum + points[index].actualX, 0) / count;
      const centerY =
        group.reduce((sum, index) => sum + points[index].actualY, 0) / count;

      result.push({
        key: group.map((index) => points[index].branch.id).join("-"),
        points: group.map((index) => points[index]),
        centerX,
        centerY,
      });
    }

    return result;
  }, [placed, k, tx, ty, view.zoom, size.w]);

  const spiderfyRadius = (count: number) => clamp(34 + count * 4, 34, 54);

  const getSpiderfyPosition = (group: BranchGroup, position: number) => {
    const radius = spiderfyRadius(group.points.length);
    const angle = -Math.PI / 2 + (2 * Math.PI * position) / group.points.length;
    const centerX = clamp(group.centerX, 42, Math.max(42, size.w - 42));
    const centerY = clamp(group.centerY, 42, Math.max(42, size.h - 42));

    return {
      x: clamp(
        centerX + Math.cos(angle) * radius,
        28,
        Math.max(28, size.w - 28),
      ),
      y: clamp(
        centerY + Math.sin(angle) * radius,
        28,
        Math.max(28, size.h - 28),
      ),
    };
  };

  const formatCount = (count: number) => count.toLocaleString("fa-IR");

  const selectBranch = (branch: Branch) => {
    setActiveId(branch.id);

    onBranchClick?.(branch);
  };

  const flyToBranch = (branch: Branch) => {
    selectBranch(branch);

    const p = project(branch.lat, branch.lng);

    const focusZoom =
      sizeRef.current.w <= 640 ? MOBILE_BRANCH_FOCUS_ZOOM : BRANCH_FOCUS_ZOOM;

    animateTo({
      zoom: Math.max(viewRef.current.zoom, focusZoom),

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

          <h2>{title}</h2>

          <div className="bm-locationWrap" data-map-ui>
            <select
              className="bm-location"
              value={activeId ?? ""}
              aria-label="انتخاب واحد آموزشی روی نقشه"
              onChange={(event) => {
                const value = event.target.value;

                if (!value) {
                  setActiveId(null);
                  onReset?.();
                  setExpandedClusterKey(null);
                  stopAnimation();

                  const initialView = getResponsiveInitialView(
                    sizeRef.current,
                    branches,
                  );

                  animateTo(initialView);
                  return;
                }

                const branch = branches.find((item) => item.id === value);

                if (branch) {
                  flyToBranch(branch);
                }
              }}
            >
              <option value="">انتخاب واحد آموزشی</option>
              {branches.map((branch) => (
                <option key={branch.id} value={branch.id}>
                  {branch.name}
                </option>
              ))}
            </select>
          </div>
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

        {roadDataUnavailable && (
          <p className="bm-dataStatus" role="status">
            جزئیات خیابان‌ها بارگذاری نشد؛ نشانگر واحدها همچنان در دسترس است.
          </p>
        )}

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

          <svg
            className="bm-markerConnector"
            viewBox={`0 0 ${Math.max(size.w, 1)} ${Math.max(size.h, 1)}`}
            aria-hidden="true"
          >
            {branchGroups.map((group) => {
              if (group.points.length < 2 || expandedClusterKey !== group.key) {
                return null;
              }

              return group.points.map((point, index) => {
                const position = getSpiderfyPosition(group, index);

                return (
                  <line
                    key={point.branch.id}
                    x1={point.actualX}
                    y1={point.actualY}
                    x2={position.x}
                    y2={position.y}
                  />
                );
              });
            })}
          </svg>

          {branchGroups.map((group) => {
            const isCluster = group.points.length > 1;
            const isExpanded = expandedClusterKey === group.key;

            if (isCluster && !isExpanded) {
              return (
                <button
                  key={group.key}
                  type="button"
                  data-map-ui
                  className="bm-clusterMarker"
                  style={{ left: group.centerX, top: group.centerY }}
                  onClick={(event) => {
                    event.stopPropagation();

                    if (suppressClickRef.current) return;

                    setExpandedClusterKey(group.key);
                  }}
                  aria-label={`نمایش ${formatCount(group.points.length)} واحد آموزشی نزدیک به هم`}
                  title="نمایش واحدهای آموزشی نزدیک به هم"
                >
                  <span className="bm-clusterMarker-ring" aria-hidden="true" />
                  <strong>{formatCount(group.points.length)}</strong>
                  <small>واحد</small>
                </button>
              );
            }

            return (
              <div key={group.key}>
                {isCluster && isExpanded && (
                  <button
                    type="button"
                    data-map-ui
                    className="bm-clusterMarker bm-clusterMarker--expanded"
                    style={{ left: group.centerX, top: group.centerY }}
                    onClick={(event) => {
                      event.stopPropagation();
                      setExpandedClusterKey(null);
                    }}
                    aria-label="بستن نمایش واحدهای آموزشی نزدیک"
                    title="بستن نمایش گروه"
                  >
                    <strong>{formatCount(group.points.length)}</strong>
                    <small>بستن</small>
                  </button>
                )}

                {group.points.map((point, index) => {
                  const position = isCluster
                    ? getSpiderfyPosition(group, index)
                    : { x: point.actualX, y: point.actualY };
                  const isActive = activeId === point.branch.id;

                  return (
                    <button
                      key={point.branch.id}
                      type="button"
                      data-map-ui
                      className={`bm-branchMarker bm-branchMarker--pin ${isActive ? "bm-branchMarker--active" : ""} ${isCluster ? "bm-branchMarker--clusterMember" : ""}`}
                      style={{ left: position.x, top: position.y }}
                      onClick={(event) => {
                        event.stopPropagation();

                        if (suppressClickRef.current) return;

                        flyToBranch(point.branch);
                      }}
                      aria-label={`مشاهده اطلاعات ${point.branch.name}`}
                      title={point.branch.name}
                    >
                      <PinIcon className="bm-branchMarkerIcon" />
                      <span className="bm-branchMarkerTooltip">
                        {point.branch.name}
                      </span>
                    </button>
                  );
                })}
              </div>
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
              setExpandedClusterKey(null);

              animateTo(getResponsiveInitialView(sizeRef.current, branches));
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
            موقعیت واحدها
          </span>

          <span>
            <i className="bm-legendRing" />
            گروه واحدهای نزدیک
          </span>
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
