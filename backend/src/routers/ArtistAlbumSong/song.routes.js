import { Router } from "express";
import { getSongData, createSong, updateSongData, deleteSong } from "../../controllers/ArtistAlbumSong/songs.controller.js";
import { authentication } from "../../middleware/authentication.middleware.js";
import { isAdmin, isModerator } from "../../middleware/authorization.middleware.js";
import { songDataSchema } from "../../schema/songData.schema.js";
import { validate } from "../../middleware/validation.middleware.js";

const router = Router();

router.get("/:id", getSongData);

router.use(authentication);
router.use(isModerator);

router.post("/", validate(songDataSchema), createSong);
router.put("/:id", updateSongData);
router.delete("/:id", deleteSong);

export default router;
