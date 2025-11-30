import { heroes } from "../data/heroes";
import { esAliado } from "../logic/aliados";
import { esEnemigo } from "../logic/enemigos";
import { esMentor } from "../logic/mentores";

export function ejecutarConsultas() {

  const aliadosBatman = heroes.filter(h => esAliado("Batman", h));
  console.log("Aliados de Batman:", aliadosBatman);


  const enemigosSuperman = heroes.filter(h => esEnemigo("Superman", h));
  console.log("Enemigos de Superman:", enemigosSuperman);


  const mentorSpiderman = heroes.find(h => esMentor(h, "Spider-Man"));
  console.log("Mentor de Spider-Man:", mentorSpiderman);

  const paresHeroeAliado = [];

  for (const h of heroes) {
    for (const a of heroes) {
      if (esAliado(h, a)) {
        paresHeroeAliado.push({ heroe: h, aliado: a });
      }
    }
  }

  console.log("Pares héroe-aliado:", paresHeroeAliado);
}
