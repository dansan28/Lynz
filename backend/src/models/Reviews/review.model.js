import { DataTypes } from "sequelize";
import { sequelize } from "../../config/database.js";

export const Review = sequelize.define("review", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  rating: { type: DataTypes.INTEGER, allowNull: false },
  title: DataTypes.STRING,
  content: DataTypes.TEXT,
  targetType: {
    type: DataTypes.ENUM("album", "track", "artist"),
    allowNull: false,
  },
  targetId: { type: DataTypes.INTEGER, allowNull: false },
});
