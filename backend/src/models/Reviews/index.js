import { Review } from "./review.model.js";
import {Comment } from "./comment.model.js";
import { CommentVote } from "./commentvote.model.js";
import { User } from "../Users/user.model.js";

// User - Review (1:N)
User.hasMany(Review, { foreignKey: "userId" });
Review.belongsTo(User, { foreignKey: "userId" });

// User - Comment (1:N)
User.hasMany(Comment, { foreignKey: "userId" });
Comment.belongsTo(User, { foreignKey: "userId" });

// Review - Comment (1:N)
Review.hasMany(Comment, { foreignKey: "reviewId" });
Comment.belongsTo(Review, { foreignKey: "reviewId" });

// User - CommentVote (1:N)
User.hasMany(CommentVote, { foreignKey: "userId" });
CommentVote.belongsTo(User, { foreignKey: "userId" });

// Comment - CommentVote (1:N)
Comment.hasMany(CommentVote, { foreignKey: "commentId" });
CommentVote.belongsTo(Comment, { foreignKey: "commentId" });

export { Review, Comment, CommentVote };
