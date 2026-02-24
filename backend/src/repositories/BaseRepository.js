class BaseRepository {
  constructor(model) {
    if (new.target === BaseRepository) {
      throw new TypeError(
        'BaseRepository es una clase abstracta y no puede ser instanciada directamente'
      );
    }
    this.model = model;
  }

  async findById(id) {
    try {
      return await this.model.findByPk(id);
    } catch (error) {
      throw new Error(`Error al buscar por ID: ${error.message}`);
    }
  }

  async findAll(options = {}) {
    try {
      return await this.model.findAndCountAll({
        distinct: true,
        ...options
      });
    } catch (error) {
      throw new Error(`Error al obtener registros: ${error.message}`);
    }
  }

  async findOne(where, options = {}) {
    try {
      return await this.model.findOne({
        where,
        ...options
      });
    } catch (error) {
      throw new Error(`Error al buscar registro: ${error.message}`);
    }
  }

  async create(data) {
    try {
      return await this.model.create(data);
    } catch (error) {
      throw new Error(`Error al crear registro: ${error.message}`);
    }
  }

  async update(data, where) {
    try {
      return await this.model.update(data, { where });
    } catch (error) {
      throw new Error(`Error al actualizar registro: ${error.message}`);
    }
  }

  async delete(where) {
    try {
      return await this.model.destroy({ where });
    } catch (error) {
      throw new Error(`Error al eliminar registro: ${error.message}`);
    }
  }

  async deleteById(id) {
    try {
      return await this.delete({ id });
    } catch (error) {
      throw new Error(`Error al eliminar por ID: ${error.message}`);
    }
  }

  async count(where = {}) {
    try {
      return await this.model.count({ where });
    } catch (error) {
      throw new Error(`Error al contar registros: ${error.message}`);
    }
  }

  async exists(where) {
    try {
      const count = await this.count(where);
      return count > 0;
    } catch (error) {
      throw new Error(`Error al verificar existencia: ${error.message}`);
    }
  }
}

export default BaseRepository;
