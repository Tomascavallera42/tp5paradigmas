import { aliados } from "../data/relaciones";

export function esAliado(x: string, y: string): boolean {
  return aliados.some(rel => rel.x === x && rel.y === y);
}
