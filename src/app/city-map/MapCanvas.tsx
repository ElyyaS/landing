'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { branches } from './data/markers';
import { routes } from './data/routes';
import { MAP } from './data/map.config';
import { useMapCanvas } from './hooks/useMapCanvas';
import { prepareCanvas, paintBackground } from './utils/canvas.utils';
import { fitMap, toScreen, clampCamera } from './utils/map.utils';
import type { CanvasSize, MapTransform, Point } from './map.types';

type Geometry = {
  mainPaths: { tier: (typeof routes)[number]['tier']; path: Path2D }[];
  detailPaths: Path2D[];
  blockPaths: Path2D[];
};
function createGeometry(): Geometry {
  const mainPaths = routes.map(r => ({ tier: r.tier, path: new Path2D(r.path) }));
  const detailPaths: Path2D[] = [];
  const blockPaths: Path2D[] = [];
  let seed = 1871;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let row = 0; row < 16; row++) for (let col = 0; col < 25; col++) {
    const x = col * 31 - 26 + (rand() - .5) * 14;
    const y = row * 33 - 26 + (rand() - .5) * 13;
    const w = 13 + rand() * 19, h = 12 + rand() * 19;
    const block = new Path2D();
    block.moveTo(x, y); block.lineTo(x + w, y + rand() * 3);
    block.lineTo(x + w + rand() * 3, y + h); block.lineTo(x - 2, y + h - 2);
    block.closePath(); blockPaths.push(block);
    if (rand() > .21) {
      const road = new Path2D();
      road.moveTo(x - 7, y - 8);
      road.quadraticCurveTo(x + w * .4, y - 12, x + w + 13, y - 7);
      if (rand() > .4) road.lineTo(x + w + 16, y + h + 8);
      detailPaths.push(road);
    }
  }
  return { mainPaths, detailPaths, blockPaths };
}
type Camera={zoom:number;dx:number;dy:number};
type Hit={id:string;name:string;x:number;y:number};
export default function MapCanvas2(){
  const geometry=useRef<Geometry|null>(null);
  const camera=useRef<Camera>({zoom:1,dx:0,dy:0});
  const pointers=useRef(new Map<number,Point>());
  const lastGesture=useRef<{distance:number;center:Point}|null>(null);
  const dragged=useRef(false);
  const gestureMoved=useRef(0);
  const hits=useRef<Hit[]>([]);
  const [tooltip,setTooltip]=useState<Hit|null>(null);
  const [selection,setSelection]=useState<string|null>(null);
  const reduced=useRef(false);
  const viewport=useRef<HTMLDivElement>(null);
  const paint=useCallback((canvas:HTMLCanvasElement,size:CanvasSize)=>{
    const ctx=prepareCanvas(canvas,size);if(!ctx)return;
    if (!geometry.current) geometry.current=createGeometry();
    const {mainPaths,detailPaths,blockPaths}=geometry.current;
    const {width,height}=size;
    ctx.clearRect(0,0,width,height);
    paintBackground(ctx,width,height,width);
    const fit=fitMap(width,height),c=camera.current;
    const scale=fit.scale*c.zoom;
    const t:MapTransform={scale,offsetX:fit.offsetX+c.dx,offsetY:fit.offsetY+c.dy};
    ctx.save();ctx.beginPath();ctx.rect(0,0,width,height);ctx.clip();
    ctx.translate(t.offsetX,t.offsetY);ctx.scale(scale,scale);
    ctx.fillStyle='rgba(21,61,65,.35)';
    for(let i=0;i<blockPaths.length;i++){
      ctx.fillStyle=i%13===0?'rgba(28,82,75,.43)':'rgba(26,58,76,.35)';
      ctx.fill(blockPaths[i]);
      ctx.strokeStyle='rgba(72,122,140,.11)';ctx.lineWidth=.7;ctx.stroke(blockPaths[i]);
    }
    ctx.strokeStyle='rgba(45,107,131,.27)';ctx.lineWidth=.85;ctx.beginPath();
    for(const path of detailPaths)ctx.stroke(path);
    for(const {tier,path} of mainPaths){
      const major=tier==='primary';
      ctx.lineCap='round';ctx.strokeStyle=major?'rgba(54,159,177,.12)':'rgba(45,110,138,.09)';
      ctx.lineWidth=major?12:6;ctx.stroke(path);
      ctx.strokeStyle=major?MAP.colors.primary:tier==='secondary'?MAP.colors.secondary:MAP.colors.minor;
      ctx.lineWidth=major?2.6:tier==='secondary'?1.8:1.1;ctx.stroke(path);
      if(major){ctx.strokeStyle='rgba(165,239,237,.3)';ctx.lineWidth=.55;ctx.stroke(path);}
    }
    ctx.restore();
    const compact=width<650;
    const occupied:{x:number;y:number;w:number;h:number}[]=[];
    const nextHits:Hit[]=[];
    for(const branch of branches){
      const point=toScreen(branch.point,t),{x,y}=point;
      if(x<0||y<0||x>width||y>height)continue;
      const active=selection===branch.id;
      const radius=active?7:compact?4.8:5.7;
      const halo=ctx.createRadialGradient(x,y,0,x,y,25);
      halo.addColorStop(0,active?'rgba(112,255,230,.55)':'rgba(95,230,220,.32)');
      halo.addColorStop(1,'rgba(95,230,220,0)');
      ctx.fillStyle=halo;ctx.beginPath();ctx.arc(x,y,25,0,Math.PI*2);ctx.fill();
      ctx.strokeStyle=active?'#e7fffa':'rgba(110,229,218,.7)';
      ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(x,y,radius+4,0,Math.PI*2);ctx.stroke();
      ctx.fillStyle=MAP.colors.accent;ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);ctx.fill();
      ctx.fillStyle='#f2fffe';ctx.beginPath();ctx.arc(x,y,2,0,Math.PI*2);ctx.fill();
      nextHits.push({id:branch.id,name:branch.name,x,y});
      if(!compact){
        ctx.font='12px sans-serif';ctx.direction='rtl';ctx.textAlign='left';
        const textWidth=ctx.measureText(branch.name).width;
        const labelX=x+14,labelY=y-14;
        const box={x:labelX-5,y:labelY-14,w:textWidth+10,h:20};
        if(box.x+box.w<width-5&&box.y>5&&!occupied.some(b=>box.x<b.x+b.w&&box.x+box.w>b.x&&box.y<b.y+b.h&&box.y+box.h>b.y)){
          occupied.push(box);ctx.fillStyle='rgba(5,20,32,.85)';ctx.fillRect(box.x,box.y,box.w,box.h);
          ctx.fillStyle=MAP.colors.text;ctx.fillText(branch.name,labelX,labelY);
        }
      }
    }
    hits.current=nextHits;
  },[selection]);
  const ref=useMapCanvas(paint);
  const redraw=useCallback(()=>{
    const canvas=ref.current,box=viewport.current;
    if(canvas&&box){const r=box.getBoundingClientRect();if(r.width&&r.height)paint(canvas,{width:r.width,height:r.height,dpr:Math.min(window.devicePixelRatio||1,3)});}
  },[paint,ref]);
  useEffect(()=>{redraw();},[redraw]);
  useEffect(()=>{
    const query=window.matchMedia('(prefers-reduced-motion: reduce)');
    const update=()=>{reduced.current=query.matches;};
    update();query.addEventListener('change',update);
    return()=>query.removeEventListener('change',update);
  },[]);
  const zoomAt=useCallback((factor:number,x:number,y:number)=>{
    const box=viewport.current;if(!box)return;
    const {width,height}=box.getBoundingClientRect(),fit=fitMap(width,height),c=camera.current;
    const next=Math.min(MAP.maxZoom,Math.max(MAP.minZoom,c.zoom*factor));
    const ratio=next/c.zoom;
    const dx=x-fit.offsetX-(x-fit.offsetX-c.dx)*ratio;
    const dy=y-fit.offsetY-(y-fit.offsetY-c.dy)*ratio;
    const bound=clampCamera(fit.offsetX+dx,fit.offsetY+dy,fit.scale*next,width,height);
    camera.current={zoom:next,dx:bound.x-fit.offsetX,dy:bound.y-fit.offsetY};
    redraw();
  },[redraw]);
  const zoomRef=useRef(zoomAt);
  zoomRef.current=zoomAt;
  useEffect(()=>{
    const element=viewport.current;
    if(!element)return;
    const wheel=(event:WheelEvent)=>{
      event.preventDefault();
      const r=element.getBoundingClientRect();
      zoomRef.current(Math.exp(-event.deltaY*.001),event.clientX-r.left,event.clientY-r.top);
    };
    element.addEventListener('wheel',wheel,{passive:false});
    return()=>element.removeEventListener('wheel',wheel);
  },[]);
  const local=(e:React.PointerEvent):Point=>{const r=e.currentTarget.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};};
  const onPointerDown=(e:React.PointerEvent<HTMLDivElement>)=>{
    if ((e.target as HTMLElement).closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);pointers.current.set(e.pointerId,local(e));
    if (pointers.current.size===1) { dragged.current=false;gestureMoved.current=0; }
    lastGesture.current=null;
  };
  const onPointerMove=(e:React.PointerEvent<HTMLDivElement>)=>{
    if ((e.target as HTMLElement).closest('button')) return;
    const point=local(e),previous=pointers.current.get(e.pointerId);
    if(!previous){
      const hit=hits.current.find(h=>Math.hypot(h.x-point.x,h.y-point.y)<15);
      setTooltip(old=>old?.id===hit?.id?old:hit||null);return;
    }
    pointers.current.set(e.pointerId,point);
    const box=viewport.current;if(!box)return;
    const {width,height}=box.getBoundingClientRect(),fit=fitMap(width,height);
    if(pointers.current.size===2){
      const [a,b]=[...pointers.current.values()];
      const distance=Math.hypot(a.x-b.x,a.y-b.y);
      const center={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
      if(lastGesture.current){
        zoomAt(distance/Math.max(1,lastGesture.current.distance),center.x,center.y);
        const c=camera.current;c.dx+=center.x-lastGesture.current.center.x;c.dy+=center.y-lastGesture.current.center.y;
      }
      lastGesture.current={distance,center};dragged.current=true;
    }else{
      const c=camera.current;c.dx+=point.x-previous.x;c.dy+=point.y-previous.y;
      gestureMoved.current+=Math.hypot(point.x-previous.x,point.y-previous.y);
      if(gestureMoved.current>5)dragged.current=true;
    }
    const c=camera.current,bound=clampCamera(fit.offsetX+c.dx,fit.offsetY+c.dy,fit.scale*c.zoom,width,height);
    c.dx=bound.x-fit.offsetX;c.dy=bound.y-fit.offsetY;
    setTooltip(null);redraw();
  };
  const onPointerUp=(e:React.PointerEvent<HTMLDivElement>)=>{
    const point=local(e);
    if(!dragged.current&&pointers.current.size===1){
      const hit=hits.current.find(h=>Math.hypot(h.x-point.x,h.y-point.y)<17);
      setSelection(hit?.id||null);setTooltip(hit||null);
    }
    pointers.current.delete(e.pointerId);lastGesture.current=null;
    if (!pointers.current.size) gestureMoved.current=0;
    if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);
  };
  const onPointerCancel=(e:React.PointerEvent<HTMLDivElement>)=>{
    pointers.current.delete(e.pointerId);lastGesture.current=null;dragged.current=true;
    if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);
  };
  const reset=()=>{
    camera.current={zoom:1,dx:0,dy:0};setSelection(null);setTooltip(null);redraw();
  };
  const controlZoom=(factor:number)=>{
    const r=viewport.current?.getBoundingClientRect();if(r)zoomAt(factor,r.width/2,r.height/2);
  };
  return <>
    <div ref={viewport} className="cityMapViewport" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerCancel}
      onPointerLeave={()=>{if(!pointers.current.size)setTooltip(null);}}
      >
      <canvas ref={ref} role="img" aria-label="نقشه شماتیک تعاملی شامل سیزده شعبه نمایشی؛ موقعیت‌ها واقعی نیستند" />
      {tooltip&&<div className="cityMapTooltip" style={{left:tooltip.x,top:tooltip.y}}>{tooltip.name}</div>}
        <div className="cityMapControls" role="group" aria-label="کنترل‌های نقشه">
      <button type="button" aria-label="بزرگ‌نمایی" onClick={()=>controlZoom(1.3)}>+</button>
      <button type="button" aria-label="کوچک‌نمایی" onClick={()=>controlZoom(1/1.3)}>−</button>
      <button type="button" aria-label="بازنشانی نقشه" onClick={reset} style={{fontSize:18}}>↺</button>
      </div>
    </div>
    <div className="cityMapSr" dir="rtl"><p>نقشه مفهومی است و موقعیت‌ها تأییدشده نیستند.</p><ul>{branches.map(b=><li key={b.id}>{b.name}</li>)}</ul></div>
  </>;
}
