import { sequelize } from "../../config/database.js";
import { DataTypes } from "sequelize";

export const ArtistSong = sequelize.define("artistsong", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  role: { type: DataTypes.ENUM("primary", "feature"), allowNull: false },
});
