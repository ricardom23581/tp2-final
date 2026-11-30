async function getZonas({ zonasDao }) {
  return zonasDao.getAll();
}

export default getZonas;