export type Point = { x: number; y: number };
export type Branch = { id: string; name: string; point: Point; coordinateType: 'illustrative'; address?: string; description?: string };
export type Route = { id: string; path: string; tier: 'primary' | 'secondary' | 'minor' };
export type CanvasSize = { width: number; height: number; dpr: number };
export type MapTransform = { scale: number; offsetX: number; offsetY: number };
