import { z } from "zod";

const REGEX_ID_DRON = /^[A-Za-z0-9]{6}$/;

const numeroValido = (campo) =>
  z
    .number({ error: (i) => (i.input === undefined ? `${campo} es obligatoria` : `${campo} debe ser numérica`) })
    .finite(`${campo} debe ser un número válido`);

export const reporteDronSchema = z.object({
  id: z
    .string({ error: (i) => (i.input === undefined ? "id es obligatorio" : "id debe ser un string") })
    .regex(REGEX_ID_DRON, "id debe tener exactamente 6 caracteres alfanuméricos")
    .toUpperCase(), 
  latitud: numeroValido("latitud").min(-90, "latitud debe estar entre -90 y 90").max(90, "latitud debe estar entre -90 y 90"),
  longitud: numeroValido("longitud").min(-180, "longitud debe estar entre -180 y 180").max(180, "longitud debe estar entre -180 y 180"),
  altura: numeroValido("altura").min(0, "altura debe ser mayor o igual a 0"),
});

export function validarReporteDron(datos) {
  const resultado = reporteDronSchema.safeParse(datos);
  if (resultado.success) return { ok: true, data: resultado.data };
  return {
    ok: false,
    errores: resultado.error.issues.map((i) => ({ campo: i.path.join(".") || "(raíz)", mensaje: i.message })),
  };
}