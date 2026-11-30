import { describe, it, expect } from "vitest";
import DronesMemoryDao from "../../dao/memory/DronesMemoryDao.js";
import ZonasMemoryDao from "../../dao/memory/ZonasMemoryDao.js";
import { ZONAS } from "../../dao/memory/zonasData.js";
import makeDronUseCases from "../../usecases/drones/makeDronUseCases.js";

function escenario(fecha = "2026-11-30T12:00:00.000Z") {
  const dronesDao = new DronesMemoryDao();
  const zonasDao = new ZonasMemoryDao(ZONAS);
  let ahora = fecha;
  const useCases = makeDronUseCases({ dronesDao, zonasDao, radioAlertaMetros: 120, ahora: () => ahora });
  return { dronesDao, useCases, setAhora: (f) => (ahora = f) };
}

const reporte = (cambios = {}) => ({ id: "DRN105", latitud: -34.62, longitud: -58.4, altura: 45, ...cambios });

describe("registrarReporte", () => {
  it("dron nuevo lejos de las zonas → guardado, creado y sin alerta", async () => {
    const { useCases, dronesDao } = escenario();

    const r = await useCases.registrarReporte(reporte());

    expect(r).toEqual({ guardado: true, creado: true, alerta: null });
    expect(await dronesDao.getById("DRN105")).toEqual({ ...reporte(), fechaActualizacion: "2026-11-30T12:00:00.000Z" });
  });

  it("mismo id → actualiza posición, altura y fecha (no duplica)", async () => {
    const { useCases, dronesDao, setAhora } = escenario();
    await useCases.registrarReporte(reporte());
    setAhora("2026-11-30T12:05:00.000Z");

    const r = await useCases.registrarReporte(reporte({ latitud: -34.63, altura: 60 }));

    expect(r.creado).toBe(false);
    expect(await dronesDao.getAll()).toEqual([
      { id: "DRN105", latitud: -34.63, longitud: -58.4, altura: 60, fechaActualizacion: "2026-11-30T12:05:00.000Z" },
    ]);
  });

  it("sobre el Helipuerto y por debajo de 150 m → alerta Z01", async () => {
    const { useCases } = escenario();

    const r = await useCases.registrarReporte(reporte({ latitud: -34.6037, longitud: -58.3816 }));

    expect(r.alerta).toEqual({ idZona: "Z01", nombre: "Helipuerto", distanciaGPS: 0, altura: 45 });
  });

  it("datos inválidos → guardado false y NO modifica el dron existente", async () => {
    const { useCases, dronesDao } = escenario();
    await useCases.registrarReporte(reporte());

    const r = await useCases.registrarReporte(reporte({ altura: -5 }));

    expect(r.guardado).toBe(false);
    expect(r.errores[0].campo).toBe("altura");
    expect((await dronesDao.getById("DRN105")).altura).toBe(45);
  });
});