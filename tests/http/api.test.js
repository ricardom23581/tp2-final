import { describe, it, expect, beforeEach, vi } from "vitest";
import request from "supertest";
import { createApp } from "../../app.js";

const CONFIG = { persistenceType: "memory", radioAlertaMetros: 120, ahora: () => "2026-11-30T12:00:00.000Z" };

let app;
beforeEach(() => {
  vi.spyOn(console, "log").mockImplementation(() => {}); 
  app = createApp(CONFIG); 
});

const reporte = { id: "DRN105", latitud: -34.6037, longitud: -58.3816, altura: 45 };

describe("API de drones", () => {
  it("POST /drones nuevo → 201; mismo id → 200; GET /drones lo lista actualizado", async () => {
    const alta = await request(app).post("/drones").send(reporte);
    expect(alta.status).toBe(201);
    expect(alta.body).toEqual({
      guardado: true,
      alerta: { idZona: "Z01", nombre: "Helipuerto", distanciaGPS: 0, altura: 45 },
    });

    const actualizacion = await request(app).post("/drones").send({ ...reporte, latitud: -34.62, longitud: -58.4 });
    expect(actualizacion.status).toBe(200);
    expect(actualizacion.body).toEqual({ guardado: true, alerta: null });

    const lista = await request(app).get("/drones");
    expect(lista.status).toBe(200);
    expect(lista.body).toEqual([
      { id: "DRN105", latitud: -34.62, longitud: -58.4, altura: 45, fechaActualizacion: "2026-11-30T12:00:00.000Z" },
    ]);
  });

  it.each([
    ["id de 5 caracteres", { ...reporte, id: "DRN10" }],
    ["id no alfanumérico", { ...reporte, id: "DRN-05" }],
    ["latitud como string", { ...reporte, latitud: "-34.6" }],
    ["altura negativa", { ...reporte, altura: -1 }],
    ["falta la longitud", { id: "DRN105", latitud: -34.6, altura: 10 }],
    ["body vacío", {}],
  ])("%s → 400 { guardado: false }", async (_, body) => {
    const res = await request(app).post("/drones").send(body);
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ guardado: false });
  });

  it("GET /zonas → 200 con las 4 zonas fijas", async () => {
    const res = await request(app).get("/zonas");
    expect(res.status).toBe(200);
    expect(res.body.map((z) => z.idZona)).toEqual(["Z01", "Z02", "Z03", "Z04"]);
  });

  it("ruta inexistente → 404", async () => {
    expect((await request(app).get("/dron")).status).toBe(404);
  });
});