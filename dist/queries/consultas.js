"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ejecutarConsultas = ejecutarConsultas;
const heroes_1 = require("../data/heroes");
const aliados_1 = require("../logic/aliados");
const enemigos_1 = require("../logic/enemigos");
const mentores_1 = require("../logic/mentores");
function ejecutarConsultas() {
    // A) Aliados de Batman
    const aliadosBatman = heroes_1.heroes.filter(h => (0, aliados_1.esAliado)("Batman", h));
    console.log("Aliados de Batman:", aliadosBatman);
    // B) Enemigos de Superman
    const enemigosSuperman = heroes_1.heroes.filter(h => (0, enemigos_1.esEnemigo)("Superman", h));
    console.log("Enemigos de Superman:", enemigosSuperman);
    // C) Mentor de Spider-Man
    const mentorSpiderman = heroes_1.heroes.find(h => (0, mentores_1.esMentor)(h, "Spider-Man"));
    console.log("Mentor de Spider-Man:", mentorSpiderman);
    // D) Todos los pares héroe–aliado
    const paresHeroeAliado = [];
    for (const h of heroes_1.heroes) {
        for (const a of heroes_1.heroes) {
            if ((0, aliados_1.esAliado)(h, a)) {
                paresHeroeAliado.push({ heroe: h, aliado: a });
            }
        }
    }
    console.log("Pares héroe-aliado:", paresHeroeAliado);
}
