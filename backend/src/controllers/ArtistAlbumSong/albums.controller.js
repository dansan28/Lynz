import { Album, Artist, ArtistAlbum, Song } from "../../models/index.js"
import { ApiError } from "../../utils/ApiError.js"
import { validateExistence } from "../../utils/validationUtils.js"

export const getAlbumData = async (req, res) => {
    const {id} = req.body
    const data = await Album.findByPk(id, {
        include: [{model: Artist}]
    })
    if (!data) throw new ApiError("Album not found", 404);
    res.json(data)
}

export const getAllAlbums = async (req, res) => {
    const {artistId} = req.query

    const whereClause = {}

    if (artistId) whereClause['$Artists.id$'] = artistId
    const albums = await Album.findAll({
        where: whereClause,
        include: [
            {
                model: Artist,
                through: { attributes: ['role'] }
            },
            {
                model: Song,
                through: { attributes: ['tracknumber'] }
            }
        ]
    })
    res.json(albums)
}

export const searchAlbums = async (req, res) => {
    const { query } = req.query
    const albums = await Album.findAll({
        where: {
            title: {
                [Op.like]: `%${query}%`
            }
        }
    })
    res.json(albums)
}

export const createAlbum = async (req, res) => {
    const {
        title,
        releaseDate,
        coverUrl,
        label,
        lengthSeconds,
        type,
        artists // Array of [id1, id2, ...]
    } = req.body

    if (artists && artists.length > 0) {
        await validateExistence(Artist, artists, "One or more artists do not exist")
    }
    
    const album = await Album.create({
        title,
        releaseDate,
        coverUrl,
        label,
        lengthSeconds,
        type
    })

    if (artists && artists.length > 0) {
        const artistAlbums = artists.map(artist => ({
            albumId: album.id,
            artistId: artist.artistId,
        }))
        await ArtistAlbum.bulkCreate(artistAlbums)
    }

    res.json(album)
}

export const updateAlbumData = async (req, res) => {
    const {id} = req.params
    const {
        title,
        releaseDate,
        coverUrl,
        label,
        lengthSeconds,
        type,
        artists // Array of { artistId, role }
    } = req.body

    const album = await Album.findByPk(id)
    if (!album) throw new ApiError("Album not found", 404)

    if (artists && artists.length > 0) {
        await validateExistence(Artist, artists.map(a => a.artistId), "One or more artists do not exist")
    }

    await album.update({
        title,
        releaseDate,
        coverUrl,
        label,
        lengthSeconds,
        type
    })

    if (artists) {
        await ArtistAlbum.destroy({ where: { albumId: id } })
        
        if (artists.length > 0) {
            const artistAlbums = artists.map(artist => ({
                albumId: id,
                artistId: artist.artistId,
                role: artist.role || 'primary'
            }))
            await ArtistAlbum.bulkCreate(artistAlbums)
        }
    }

    res.json(album)
}

export const deleteAlbum = async (req, res) => {
    const { id } = req.body
    const album = await Album.findByPk(id)
    if (!album) throw new ApiError("Album not found", 404)

    await album.destroy()
    res.sendStatus(200)
}