export default class ZonasMemoryDao {
  #zonas;

  constructor(zonas = []) {
    this.#zonas = zonas.map((z) => ({ ...z }));
  }

  async getAll() {
    return this.#zonas.map((z) => ({ ...z }));
  }
}