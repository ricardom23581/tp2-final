import registrarReporte from "./registrarReporte.js";
import getDrones from "./getDrones.js";

function makeDronUseCases({ dronesDao, zonasDao, radioAlertaMetros, ahora }) {
  const deps = { dronesDao, zonasDao, radioAlertaMetros, ahora };
  return {
    registrarReporte: (datos) => registrarReporte(datos, deps),
    getDrones: () => getDrones(deps),
  };
}

export default makeDronUseCases;