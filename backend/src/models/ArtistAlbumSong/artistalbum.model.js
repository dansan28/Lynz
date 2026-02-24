import { sequelize } from "../../config/database.js";
import { DataTypes } from "sequelize";

export const ArtistAlbum = sequelize.define("artistalbum", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
});
