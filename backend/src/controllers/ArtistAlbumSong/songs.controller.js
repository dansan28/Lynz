import { Song, Artist, Album, ArtistSong, SongAlbum, ArtistAlbum } from "../../models/index.js"
import { ApiError } from "../../utils/ApiError.js"
import { validateExistence} from "../../utils/validationUtils.js"

export const getSongData = async (req, res) => {
    const id = req.params.id || req.body.id
    const data = await Song.findByPk(id, {
        include: [
            {
                model: Artist,
                through: { attributes: ['role'] }
            },
            {
                model: Album,
                through: { attributes: ['tracknumber'] }
            }
        ]
    })
    if (!data) throw new ApiError("Song not found", 404);
    res.json(data)
}

export const getAllSongs = async (req, res) => {
    const {artistId, albumId} = req.query

    const whereClause = {}

    if (artistId) whereClause['$Artists.id$'] = artistId
    if (albumId) whereClause['$Albums.id$'] = albumId
    const songs = await Song.findAll({
        where: whereClause,
        include: [
            {
                model: Artist,
                through: { attributes: ['role'] }
            },
            {
                model: Album,
                through: { attributes: ['tracknumber'] }
            }
        ]
    })
    res.json(songs)
}

export const searchSongs = async (req, res) => {
    const { query } = req.query
    const songs = await Song.findAll({
        where: {
            title: {
                [Op.like]: `%${query}%`
            }
        }
    })
    res.json(songs)
}

export const createSong = async (req, res) => {
    const { title, artists, albums } = req.body
    //artists: Array of { artistId: id, role: 'primary' | 'feature' }
    //albums: Array of { albumId: id, tracknumber: number }
    //if albums is empty, create a single album

    // Validate Artists
    if (artists && artists.length > 0) {
        await validateExistence(Artist, artists.map(a => a.artistId), "One or more artists do not exist")
    }

    // Validate Albums
    if (albums && albums.length > 0) {
        await validateExistence(Album, albums.map(a => a.albumId), "One or more albums do not exist")
    }

    const song = await Song.create({ title })

    if (artists && artists.length > 0) {
        const artistSongs = artists.map(artist => ({
            songId: song.id,
            artistId: artist.artistId,
            role: artist.role || 'primary'
        }))
        await ArtistSong.bulkCreate(artistSongs)
    }

    if (albums && albums.length > 0) {
        const songAlbums = albums.map(album => ({
            songId: song.id,
            albumId: album.albumId,
            tracknumber: album.tracknumber || 1
        }))
        await SongAlbum.bulkCreate(songAlbums)
    } else {
        // Create Single Album
        const newAlbum = await Album.create({
            title: title,
            type: 'single'
        })

        await SongAlbum.create({
            songId: song.id,
            albumId: newAlbum.id,
            tracknumber: 1
        })

        if (artists && artists.length > 0) {
            const artistAlbums = artists.map(artist => ({
                albumId: newAlbum.id,
                artistId: artist.artistId,
            }))
            await ArtistAlbum.bulkCreate(artistAlbums)
        }
    }

    res.json(song)
}

export const updateSongData = async (req, res) => {
    const id = req.params.id || req.body.id
    const { title, artists, albums } = req.body
    //artists: Array of { artistId: id, role: 'primary' | 'feature' }
    //albums: Array of { albumId: id, tracknumber: number }
    //if albums is empty, create a single album

    const song = await Song.findByPk(id)
    if (!song) throw new ApiError("Song not found", 404)

    // Validate Artists
    if (artists && artists.length > 0) {
        await validateExistence(Artist, artists.map(a => a.artistId), "One or more artists do not exist")
    }

    // Validate Albums
    if (albums && albums.length > 0) {
        await validateExistence(Album, albums.map(a => a.albumId), "One or more albums do not exist")
    }

    await song.update({ title })

    if (artists) {
        await ArtistSong.destroy({ where: { songId: id } })
        if (artists.length > 0) {
            const artistSongs = artists.map(artist => ({
                songId: id,
                artistId: artist.artistId,
                role: artist.role || 'primary'
            }))
            await ArtistSong.bulkCreate(artistSongs)
        }
    }

    if (albums) {
        await SongAlbum.destroy({ where: { songId: id } })
        if (albums.length > 0) {
            const songAlbums = albums.map(album => ({
                songId: id,
                albumId: album.albumId,
                tracknumber: album.tracknumber || 1
            }))
            await SongAlbum.bulkCreate(songAlbums)
        }
    }

    res.json(song)
}

export const deleteSong = async (req, res) => {
    const id = req.params.id || req.body.id
    const song = await Song.findByPk(id)
    if (!song) throw new ApiError("Song not found", 404)

    await song.destroy()
    res.sendStatus(200)
}