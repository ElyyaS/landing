import { MAP } from '../data/map.config';
import type { CanvasSize } from '../map.types';
export function prepareCanvas(canvas:HTMLCanvasElement,size:CanvasSize) {
  const w=Math.max(1,Math.round(size.width*size.dpr)),h=Math.max(1,Math.round(size.height*size.dpr));
  if(canvas.width!==w)canvas.width=w;
  if(canvas.height!==h)canvas.height=h;
  const ctx=canvas.getContext('2d');
  if(ctx)ctx.setTransform(size.dpr,0,0,size.dpr,0,0);
  return ctx;
}
export function paintBackground(ctx:CanvasRenderingContext2D,width:number,height:number,density:number) {
  const g=ctx.createRadialGradient(width*.55,height*.42,0,width*.5,height*.5,Math.max(width,height)*.8);
  g.addColorStop(0,'#123244');g.addColorStop(.55,'#0a2231');g.addColorStop(1,MAP.colors.background);
  ctx.fillStyle=g;ctx.fillRect(0,0,width,height);
  ctx.strokeStyle='rgba(96,182,195,.045)';ctx.lineWidth=1;ctx.beginPath();
  const step=density<500?40:32;
  for(let x=0;x<width;x+=step){ctx.moveTo(x,0);ctx.lineTo(x,height);}
  for(let y=0;y<height;y+=step){ctx.moveTo(0,y);ctx.lineTo(width,y);}
  ctx.stroke();
}
