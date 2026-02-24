import { sequelize } from "../../config/database.js";
import {DataTypes} from "sequelize";

export const Comment = sequelize.define("comment", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  content: { type: DataTypes.TEXT, allowNull: false },
});