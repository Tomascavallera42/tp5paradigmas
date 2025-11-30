"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.esMentor = esMentor;
const relaciones_1 = require("../data/relaciones");
function esMentor(x, y) {
    return relaciones_1.mentores.some(rel => rel.x === x && rel.y === y);
}
