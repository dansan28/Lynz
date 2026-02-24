import { sequelize } from "../../config/database.js";
import {DataTypes} from "sequelize";

export const Song = sequelize.define("song", {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    title: {type: DataTypes.STRING, allowNull: false},
    rating: {type: DataTypes.FLOAT},
});