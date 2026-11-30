import { validarReporteDron } from "../../models/dronModel.js";
import { buscarAlertaZona } from "../../domain/alertaZona.js";

async function registrarReporte(datos, { dronesDao, zonasDao, radioAlertaMetros, ahora }) {
  const validacion = validarReporteDron(datos);
  if (!validacion.ok) return { guardado: false, errores: validacion.errores };

  const { id, latitud, longitud, altura } = validacion.data;
  const existente = await dronesDao.getById(id);

  const dron = await dronesDao.save({ id, latitud, longitud, altura, fechaActualizacion: ahora() });

  const zonas = await zonasDao.getAll();
  const alerta = buscarAlertaZona(dron, zonas, radioAlertaMetros);

  return { guardado: true, creado: !existente, alerta };
}

export default registrarReporte;