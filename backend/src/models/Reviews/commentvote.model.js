import { sequelize } from "../../config/database.js";
import {DataTypes} from "sequelize";

export const CommentVote = sequelize.define("commentvote", {
  voteType: {
    type: DataTypes.ENUM("like", "dislike"),
    allowNull: false,
  },
}, {
  indexes: [
    {
      unique: true,
      fields: ["userId", "commentId"],
    },
  ],
});