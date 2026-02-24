import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import cors from "cors";

import userRoutes from "./routers/Users/users.routes.js"
import artistRoutes from "./routers/ArtistAlbumSong/artists.routes.js"
import albumRoutes from "./routers/ArtistAlbumSong/albums.routes.js"
import songRoutes from "./routers/ArtistAlbumSong/song.routes.js"
import reviewRoutes from "./routers/Reviews/review.routes.js"

import { errorMiddleware } from "./middleware/error.middleware.js";

const app = express();

app.use(helmet())
app.use(morgan("dev"))
app.use(cors({ 
  origin: ['http://localhost:5173', 'http://localhost:5174'],
  credentials: true 
}))
app.use(express.json());
app.use(cookieParser())

app.use("/api/users", userRoutes);
app.use("/api/artists", artistRoutes);
app.use("/api/albums", albumRoutes)
app.use("/api/songs", songRoutes)
app.use("/api/reviews", reviewRoutes)

app.use(errorMiddleware)

export default app;