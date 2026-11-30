import { Router } from "express";

export function crearDronesRouter(controller) {
  const router = Router();
  router.post("/", controller.registrar);
  router.get("/", controller.listar);
  return router;
}