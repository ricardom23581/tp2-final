import { Router } from "express";

export function crearZonasRouter(controller) {
  const router = Router();
  router.get("/", controller.listar);
  return router;
}