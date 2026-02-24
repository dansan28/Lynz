import { sequelize } from "../config/database.js";
import { Artist, Album, Song, ArtistAlbum, ArtistSong, SongAlbum } from "./ArtistAlbumSong/index.js";
import { Review, Comment, CommentVote } from "./Reviews/index.js";
import { User, UserFollow } from "./Users/index.js";

export {
  Artist,
  Album,
  Song,
  ArtistAlbum,
  ArtistSong,
  SongAlbum,
  Review,
  Comment,
  CommentVote,
  User,
  UserFollow
};
