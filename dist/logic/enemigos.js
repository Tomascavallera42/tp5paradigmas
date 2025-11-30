"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.esEnemigo = esEnemigo;
const relaciones_1 = require("../data/relaciones");
function esEnemigo(x, y) {
    return relaciones_1.enemigos.some(rel => rel.x === x && rel.y === y);
}
