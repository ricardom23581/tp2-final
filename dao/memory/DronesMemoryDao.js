export default class DronesMemoryDao {
  #drones = new Map();

  async getAll() {
    return [...this.#drones.values()].map((d) => ({ ...d }));
  }

  async getById(id) {
    const dron = this.#drones.get(id);
    return dron ? { ...dron } : null;
  }

  async save(dron) {
    this.#drones.set(dron.id, { ...dron });
    return { ...dron };
  }
}