const numero = (valor, porDefecto) => (valor === undefined ? porDefecto : Number(valor));

const config = {
  port: numero(process.env.PORT, 3000),
  persistenceType: process.env.PERSISTENCE_TYPE || "memory",
  radioAlertaMetros: numero(process.env.RADIO_ALERTA_METROS, 120),
};

export default config;