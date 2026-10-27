import type { Branch } from '../map.types';
const positions = [[85,86],[246,65],[413,89],[602,83],[145,171],[339,166],[532,180],[73,292],[244,270],[435,283],[632,298],[193,380],[505,383]];
export const branches: Branch[] = positions.map(([x,y], i) => ({
  id: `branch-${String(i+1).padStart(2,'0')}`,
  name: `شعبه ${String(i+1).padStart(2,'0').replace(/\\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[Number(d)])}`,
  point: { x, y }, coordinateType: 'illustrative',
}));
