import { sequelize } from "../../config/database.js";
import {DataTypes} from "sequelize";

export const SongAlbum = sequelize.define("songalbum", {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    tracknumber: {type: DataTypes.INTEGER, allowNull: false},
});