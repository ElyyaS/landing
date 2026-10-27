import { MAP } from '../data/map.config';
import type { MapTransform, Point } from '../map.types';
export function fitMap(width: number, height: number): MapTransform {
  const scale = Math.max(.01, Math.min((width - 2 * MAP.padding) / MAP.width, (height - 2 * MAP.padding) / MAP.height));
  return {scale, offsetX:(width-MAP.width*scale)/2,offsetY:(height-MAP.height*scale)/2};
}
export function toScreen(point: Point,t: MapTransform): Point {
  return {x:point.x*t.scale+t.offsetX,y:point.y*t.scale+t.offsetY};
}
export function clampCamera(x:number,y:number,scale:number,width:number,height:number) {
  const margin=100;
  const extentX=MAP.width*scale,extentY=MAP.height*scale;
  return {x:Math.max(margin-extentX,Math.min(width-margin,x)),y:Math.max(margin-extentY,Math.min(height-margin,y))};
}
