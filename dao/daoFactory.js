import DronesMemoryDao from "./memory/DronesMemoryDao.js";
import ZonasMemoryDao from "./memory/ZonasMemoryDao.js";
import { ZONAS } from "./memory/zonasData.js";

const tipoInvalido = (tipo) => new Error(`PERSISTENCE_TYPE inválido: ${tipo}`);

export function getDronesDao(tipo) {
  if (tipo === "memory") return new DronesMemoryDao();
  throw tipoInvalido(tipo);
}

export function getZonasDao(tipo) {
  if (tipo === "memory") return new ZonasMemoryDao(ZONAS);
  throw tipoInvalido(tipo);
}