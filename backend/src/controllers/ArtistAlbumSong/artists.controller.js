import { Song, Artist, Album } from "../../models/index.js"
import { ApiError} from "../../utils/ApiError.js"

export const getArtistData = async (req, res) => {
    const {id} = req.body
    const data = await Artist.findByPk(id)
    if (!data) throw new ApiError("Artist not found", 400);
    res.json(data)
}

export const getAllArtists = async (req, res) => {
    const whereClause = {}
    const artists = await Artist.findAll({
        where: whereClause,
        include: [
            {
                model: Album,
                through: { attributes: ['role'] }
            },
            {
                model: Song,
                through: { attributes: ['tracknumber'] }
            }
        ]
    })
    res.json(artists)
}

export const searchArtists = async (req, res) => {
    const { query } = req.query
    const artists = await Artist.findAll({
        where: {
            name: {
                [Op.like]: `%${query}%`
            }
        }
    })
    res.json(artists)
}

export const addArtist = async (req, res) => {
    const {
        name,
        type,
        country,
        startYear,
        endYear,
        bio,
        imageUrl
    } = req.body
    await Artist.create({name, type, country, startYear, endYear, bio, imageUrl})
    res.sendStatus(200)
}

export const editArtistData = async (req, res) => {
    const {
        id,
        name,
        type,
        country,
        startYear,
        endYear,
        bio,
        imageUrl
    } = req.body

    const artist = await Artist.findByPk(id)
    if (!artist) throw new ApiError("Artist not found", 404)

    await artist.update({
        name,
        type,
        country,
        startYear,
        endYear,
        bio,
        imageUrl
    })

    res.json(artist)
}

export const deleteArtist = async (req, res) => {
    const { id } = req.body
    const artist = await Artist.findByPk(id)
    if (!artist) throw new ApiError("Artist not found", 404)

    await artist.destroy()
    res.sendStatus(200)
}