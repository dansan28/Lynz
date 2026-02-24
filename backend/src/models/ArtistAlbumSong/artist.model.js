import { sequelize } from "../../config/database.js";
import {DataTypes} from "sequelize";

export const Artist = sequelize.define("artist", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  type: { type: DataTypes.ENUM("solo", "band"), allowNull: false },
  country: DataTypes.STRING,
  startYear: DataTypes.INTEGER,
  endYear: DataTypes.INTEGER,
  bio: DataTypes.TEXT,
  imageUrl: DataTypes.STRING,
  rating: DataTypes.FLOAT
});