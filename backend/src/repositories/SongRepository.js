import BaseRepository from './BaseRepository.js';

class SongRepository extends BaseRepository {
  constructor(songModel) {
    super(songModel);
  }

  async findByArtistId(artistId, options = {}) {
    try {
      return await this.findAll({
        where: { artistId },
        order: [['title', 'ASC']],
        ...options
      });
    } catch (error) {
      throw new Error(`Error al buscar canciones del artista: ${error.message}`);
    }
  }

  async findByAlbumId(albumId, options = {}) {
    try {
      return await this.findAll({
        where: { albumId },
        order: [['trackNumber', 'ASC']],
        ...options
      });
    } catch (error) {
      throw new Error(`Error al buscar canciones del álbum: ${error.message}`);
    }
  }

  async findByTitle(title) {
    try {
      return await this.findOne({ title });
    } catch (error) {
      throw new Error(`Error al buscar canción por título: ${error.message}`);
    }
  }

  async searchSongs(searchTerm, options = {}) {
    try {
      const { Op } = this.model.sequelize.Sequelize;

      return await this.findAll({
        where: {
          title: {
            [Op.iLike]: `%${searchTerm}%`
          }
        },
        ...options
      });
    } catch (error) {
      throw new Error(`Error al buscar canciones: ${error.message}`);
    }
  }

  async createSong(songData) {
    try {
      if (!songData.title || !songData.artistId) {
        throw new Error('Título e ID del artista son requeridos');
      }

      return await this.create(songData);
    } catch (error) {
      throw new Error(`Error al crear canción: ${error.message}`);
    }
  }

  async findTopRatedSongs(options = {}) {
    try {
      return await this.findAll({
        order: [['averageRating', 'DESC']],
        ...options
      });
    } catch (error) {
      throw new Error(`Error al obtener canciones destacadas: ${error.message}`);
    }
  }

  async findByDateRange(startDate, endDate, options = {}) {
    try {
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
      throw new Error(`Error al buscar canciones por fecha: ${error.message}`);
    }
  }

  async findRecentSongs(limit = 10) {
    try {
      return await this.findAll({
        order: [['releaseDate', 'DESC']],
        limit
      });
    } catch (error) {
      throw new Error(`Error al obtener canciones recientes: ${error.message}`);
    }
  }

  async getTotalDurationByArtist(artistId) {
    try {
      const result = await this.model.findAll({
        attributes: [
          [this.model.sequelize.fn('SUM', this.model.sequelize.col('duration')), 'totalDuration']
        ],
        where: { artistId },
        raw: true
      });

      return result[0]?.totalDuration || 0;
    } catch (error) {
      throw new Error(`Error al obtener duración total: ${error.message}`);
    }
  }
}

export default SongRepository;
