export function makeDronesController(useCases) {
  const registrar = async (req, res) => {
    const resultado = await useCases.registrarReporte(req.body);
    if (!resultado.guardado) return res.status(400).json({ guardado: false });
    res.status(resultado.creado ? 201 : 200).json({ guardado: true, alerta: resultado.alerta });
  };

  const listar = async (req, res) => {
    const drones = await useCases.getDrones();
    res.status(200).json(drones);
  };

  return { registrar, listar };
}