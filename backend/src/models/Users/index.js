import { User } from "./user.model.js";
import { UserFollow } from "./userfollows.model.js";

// User - User (Follows)
User.belongsToMany(User, {
  through: UserFollow,
  as: "Following",
  foreignKey: "followerId",
  otherKey: "followingId"
});

User.belongsToMany(User, {
  through: UserFollow,
  as: "Followers",
  foreignKey: "followingId",
  otherKey: "followerId"
});


export { User, UserFollow};
