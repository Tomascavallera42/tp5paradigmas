"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.esAliado = esAliado;
const relaciones_1 = require("../data/relaciones");
function esAliado(x, y) {
    return relaciones_1.aliados.some(rel => rel.x === x && rel.y === y);
}
