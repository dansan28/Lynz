import { DataTypes } from "sequelize";
import { sequelize } from "../../config/database.js";

export const Album = sequelize.define("album", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING, allowNull: false },
  releaseDate: DataTypes.DATEONLY,
  coverUrl: DataTypes.STRING,
  label: DataTypes.STRING,
  lengthSeconds: DataTypes.INTEGER,
  rating: DataTypes.FLOAT,
  type: DataTypes.ENUM("single", "album")
});
