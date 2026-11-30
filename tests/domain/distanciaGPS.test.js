import { describe, it, expect } from "vitest";
import { distanciaGPS } from "../../domain/distanciaGPS.js";

describe("distanciaGPS (Haversine)", () => {
  it("el mismo punto está a 0 metros", () => {
    expect(distanciaGPS(-34.6037, -58.3816, -34.6037, -58.3816)).toBe(0);
  });

  it("Helipuerto (Z01) → Hospital (Z02) ≈ 402.8 m", () => {
    expect(distanciaGPS(-34.6037, -58.3816, -34.606, -58.385)).toBeCloseTo(402.8, 0);
  });

  it("es simétrica: A→B = B→A", () => {
    const ida = distanciaGPS(-34.6037, -58.3816, -34.6095, -58.392);
    const vuelta = distanciaGPS(-34.6095, -58.392, -34.6037, -58.3816);
    expect(ida).toBeCloseTo(vuelta, 6);
  });
});