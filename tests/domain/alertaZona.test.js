import { describe, it, expect } from "vitest";
import { buscarAlertaZona } from "../../domain/alertaZona.js";

const RADIO = 120;
const HELIPUERTO = { idZona: "Z01", nombre: "Helipuerto", latitud: -34.6037, longitud: -58.3816, alturaMaxima: 150 };
const dron = (cambios = {}) => ({ id: "DRN105", latitud: -34.6037, longitud: -58.3816, altura: 45, ...cambios });

describe("buscarAlertaZona", () => {
  it("cerca y por debajo de la altura máxima → alerta con idZona, nombre, distanciaGPS y altura", () => {
    expect(buscarAlertaZona(dron({ latitud: -34.6042 }), [HELIPUERTO], RADIO)).toEqual({
      idZona: "Z01",
      nombre: "Helipuerto",
      distanciaGPS: 55.6,
      altura: 45,
    });
  });

  it("altura IGUAL a la máxima no alerta (tiene que ser inferior)", () => {
    expect(buscarAlertaZona(dron({ altura: 150 }), [HELIPUERTO], RADIO)).toBeNull();
  });

  it("a más de 120 m no alerta aunque vuele bajo", () => {
    expect(buscarAlertaZona(dron({ latitud: -34.6048 }), [HELIPUERTO], RADIO)).toBeNull();
  });

  it("sin zonas → null", () => {
    expect(buscarAlertaZona(dron(), [], RADIO)).toBeNull();
  });

  it("si varias zonas cumplen, elige la MÁS CERCANA", () => {
    const lejos = { ...HELIPUERTO, idZona: "ZL", nombre: "Lejos", latitud: -34.6045 }; 
    const cerca = { ...HELIPUERTO, idZona: "ZC", nombre: "Cerca", latitud: -34.6039 }; 
    expect(buscarAlertaZona(dron(), [lejos, cerca], RADIO).idZona).toBe("ZC");
  });

  it("una zona más cercana pero con el dron por ENCIMA de su altura no cuenta", () => {
    const cercaPeroBaja = { ...HELIPUERTO, idZona: "ZB", latitud: -34.6038, alturaMaxima: 30 }; 
    const lejos = { ...HELIPUERTO, idZona: "ZL", latitud: -34.6045 };
    expect(buscarAlertaZona(dron(), [cercaPeroBaja, lejos], RADIO).idZona).toBe("ZL");
  });
});