import Log from "../models/log.js";
import User from "../models/user.js";
import { sequelize } from "./sequelize.js";

export const connectMySQL = async () => {

  Log.belongsTo(User, { foreignKey: "userId", targetKey: "_id" });
  User.hasMany(Log, { foreignKey: "userId", sourceKey: "_id" });

  try {
    await sequelize.sync();
    console.log("MySQL connected successfully");
  } catch (error) {
    console.log("MySQL connection error:", error);
  }
};
