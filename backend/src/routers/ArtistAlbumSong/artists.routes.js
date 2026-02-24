import { Router } from "express";
import { getArtistData, addArtist, editArtistData, deleteArtist } from "../../controllers/ArtistAlbumSong/artists.controller.js";
import { authentication } from "../../middleware/authentication.middleware.js";
import { isAdmin, isModerator } from "../../middleware/authorization.middleware.js";
import { artistDataSchema } from "../../schema/artistData.schema.js";
import { validate } from "../../middleware/validation.middleware.js";

const router = Router();

router.get("/:id", getArtistData)

router.use(authentication)
router.use(isModerator)

router.post("/", validate(artistDataSchema), addArtist)
router.put("/:id", editArtistData)
router.delete("/:id", deleteArtist)

export default router;

