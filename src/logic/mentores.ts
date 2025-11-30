import { mentores } from "../data/relaciones";

export function esMentor(x: string, y: string): boolean {
  return mentores.some(rel => rel.x === x && rel.y === y);
}
