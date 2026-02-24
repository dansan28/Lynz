import { Router } from "express";
import { getAlbumData, createAlbum, updateAlbumData, deleteAlbum } from "../../controllers/ArtistAlbumSong/albums.controller.js";
import { authentication } from "../../middleware/authentication.middleware.js";
import { isAdmin, isModerator } from "../../middleware/authorization.middleware.js";
import { albumDataSchema } from "../../schema/albumData.schema.js";
import { validate } from "../../middleware/validation.middleware.js";

const router = Router()

router.get("/:id", getAlbumData)

router.use(authentication)
router.use(isModerator)

router.post("/", validate(albumDataSchema), createAlbum)
router.put("/:id", updateAlbumData)
router.delete("/:id", deleteAlbum)

export default router