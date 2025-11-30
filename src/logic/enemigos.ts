import { enemigos } from "../data/relaciones";

export function esEnemigo(x: string, y: string): boolean {
  return enemigos.some(rel => rel.x === x && rel.y === y);
}
