import { Router } from "express";
import { getDronesDao, getZonasDao } from "../dao/daoFactory.js";
import makeDronUseCases from "../usecases/drones/makeDronUseCases.js";
import makeZonaUseCases from "../usecases/zonas/makeZonaUseCases.js";
import { makeDronesController } from "../controllers/dronesController.js";
import { makeZonasController } from "../controllers/zonasController.js";
import { crearDronesRouter } from "../routes/dronesRoutes.js";
import { crearZonasRouter } from "../routes/zonasRoutes.js";

export function crearContainer(config) {
  const daos = {
    dronesDao: getDronesDao(config.persistenceType),
    zonasDao: getZonasDao(config.persistenceType),
  };

  const ahora = config.ahora ?? (() => new Date().toISOString());

  const useCases = {
    drones: makeDronUseCases({ ...daos, radioAlertaMetros: config.radioAlertaMetros, ahora }),
    zonas: makeZonaUseCases(daos),
  };

  const controllers = {
    drones: makeDronesController(useCases.drones),
    zonas: makeZonasController(useCases.zonas),
  };

  const router = Router();
  router.use("/drones", crearDronesRouter(controllers.drones));
  router.use("/zonas", crearZonasRouter(controllers.zonas));

  return { daos, useCases, controllers, router };
}