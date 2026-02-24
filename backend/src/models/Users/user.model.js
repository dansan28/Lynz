import { sequelize } from "../../config/database.js";
import {DataTypes} from "sequelize";

export const User = sequelize.define("user", {
    id: {type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true},
    username: {type: DataTypes.STRING, allowNull: false},
    email: {type: DataTypes.STRING, allowNull: false, unique: true, validate: {isEmail:true}},
    password: {type: DataTypes.STRING, allowNull: false},
    bio: {type: DataTypes.STRING},
    role: {type: DataTypes.ENUM("user", "moderator", "admin"), allowNull: false, defaultValue: "user"},
    followers: {type: DataTypes.INTEGER, allowNull: false, defaultValue: 0},
    following: {type: DataTypes.INTEGER, allowNull: false, defaultValue: 0},
    country: {type: DataTypes.STRING},
    imgUrl: {type: DataTypes.STRING}
});