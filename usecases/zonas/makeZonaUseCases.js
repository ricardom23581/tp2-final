import getZonas from "./getZonas.js";

function makeZonaUseCases({ zonasDao }) {
  const deps = { zonasDao };
  return {
    getZonas: () => getZonas(deps),
  };
}

export default makeZonaUseCases;