export function makeZonasController(useCases) {
  const listar = async (req, res) => {
    const zonas = await useCases.getZonas();
    res.status(200).json(zonas);
  };

  return { listar };
}