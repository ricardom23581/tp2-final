import { distanciaGPS } from "./distanciaGPS.js";

const redondear = (n) => Math.round(n * 100) / 100;

export function buscarAlertaZona(dron, zonas, radioMetros) {
  let masCercana = null;

  for (const zona of zonas) {
    const distancia = distanciaGPS(dron.latitud, dron.longitud, zona.latitud, zona.longitud);
    const enAlerta = distancia < radioMetros && dron.altura < zona.alturaMaxima;
    if (enAlerta && (masCercana === null || distancia < masCercana.distancia)) {
      masCercana = { zona, distancia };
    }
  }

  if (!masCercana) return null;
  return {
    idZona: masCercana.zona.idZona,
    nombre: masCercana.zona.nombre,
    distanciaGPS: redondear(masCercana.distancia),
    altura: dron.altura,
  };
}