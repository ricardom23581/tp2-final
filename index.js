import config from "./config/config.js";
import { createApp } from "./app.js";

const app = createApp(config);

app.listen(config.port, () => {
  console.log(`Servidor en http://localhost:${config.port} (${config.persistenceType})`);
});