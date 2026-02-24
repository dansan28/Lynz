import { sequelize } from "../../config/database.js";
import {DataTypes} from "sequelize";

export const UserFollow = sequelize.define("userfollow", {}, {
  timestamps: true
});