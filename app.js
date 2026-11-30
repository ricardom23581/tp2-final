import express from "express";
import { crearContainer } from "./container/container.js";
import logger from "./middlewares/logger.js";
import notFound from "./middlewares/notFound.js";
import errorHandler from "./middlewares/errorHandler.js";

export function createApp(config) {
  const container = crearContainer(config);
  const app = express();

  app.use(logger); 
  app.use(express.json()); 

  app.get("/health", (req, res) => res.json({ status: "ok", persistence: config.persistenceType }));

  app.use(container.router); 
  app.use(notFound); 
  app.use(errorHandler); 

  return app;
}