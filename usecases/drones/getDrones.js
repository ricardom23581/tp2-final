async function getDrones({ dronesDao }) {
  const drones = await dronesDao.getAll();
  return drones.sort((a, b) => a.id.localeCompare(b.id));
}

export default getDrones;