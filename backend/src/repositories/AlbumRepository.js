import BaseRepository from './BaseRepository.js';

class AlbumRepository extends BaseRepository {
  constructor(albumModel) {
    super(albumModel);
  }

  async findByArtistId(artistId, options = {}) {
    try {
      return await this.findAll({
        where: { artistId },
        order: [['releaseDate', 'DESC']],
        ...options
      });
    } catch (error) {
      throw new Error(`Error al buscar álbumes del artista: ${error.message}`);
    }
  }

  async findByTitle(title) {
    try {
      return await this.findOne({ title });
    } catch (error) {
      throw new Error(`Error al buscar álbum por título: ${error.message}`);
    }
  }


  async findByReleaseYear(year, options = {}) {
    try {
      const startDate = new Date(`${year}-01-01`);
      const endDate = new Date(`${year}-12-31`);

      return await this.findAll({
        where: {
          releaseDate: {
            [this.model.sequelize.Sequelize.Op.between]: [startDate, endDate]
          }
        },
        order: [['releaseDate', 'DESC']],
        ...options
      });
    } catch (error) {
      throw new Error(`Error al buscar álbumes por año: ${error.message}`);
    }
  }

  async createAlbum(albumData) {
    try {
      if (!albumData.title || !albumData.artistId) {
        throw new Error('Título y ID del artista son requeridos');
      }

      return await this.create(albumData);
    } catch (error) {
      throw new Error(`Error al crear álbum: ${error.message}`);
    }
  }

  async findPopularAlbums(options = {}) {
    try {
      return await this.findAll({
        order: [['averageRating', 'DESC']],
        ...options
      });
    } catch (error) {
      throw new Error(`Error al obtener álbumes populares: ${error.message}`);
    }
  }

  async findRecentAlbums(limit = 10) {
    try {
      return await this.findAll({
        order: [['releaseDate', 'DESC']],
        limit
      });
    } catch (error) {
      throw new Error(`Error al obtener álbumes recientes: ${error.message}`);
    }
  }

  async countSongsByAlbumId(albumId) {
    try {
      const album = await this.findById(albumId);
      if (!album) throw new Error('Álbum no encontrado');

      return await album.countSongs();
    } catch (error) {
      throw new Error(`Error al contar canciones: ${error.message}`);
    }
  }
}

export default AlbumRepository;
