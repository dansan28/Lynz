import { Artist } from "./artist.model.js";
import { Album } from "./album.model.js";
import { Song } from "./song.model.js";
import { ArtistAlbum } from "./artistalbum.model.js";
import { ArtistSong } from "./artistsong.model.js";
import { SongAlbum } from "./songalbum.model.js";

// Artist - Album (N:M)
Artist.belongsToMany(Album, { through: ArtistAlbum, foreignKey: "artistId", otherKey: "albumId" });
Album.belongsToMany(Artist, { through: ArtistAlbum, foreignKey: "albumId", otherKey: "artistId" });

// Artist - Song (N:M)
Artist.belongsToMany(Song, { through: ArtistSong, foreignKey: "artistId", otherKey: "songId" });
Song.belongsToMany(Artist, { through: ArtistSong, foreignKey: "songId", otherKey: "artistId" });

// Album - Song (N:M)
Album.belongsToMany(Song, { through: SongAlbum, foreignKey: "albumId", otherKey: "songId" });
Song.belongsToMany(Album, { through: SongAlbum, foreignKey: "songId", otherKey: "albumId" });

export { Artist, Album, Song, ArtistAlbum, ArtistSong, SongAlbum };
