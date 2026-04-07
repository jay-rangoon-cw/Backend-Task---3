import { sequelize } from "../config/sequelize.js";
import { Sequelize } from "sequelize";

const Log = sequelize.define("log", {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  email: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  action: {
    type: Sequelize.STRING,
    allowNull: false,
    defaultValue: "login",
  },
});
export default Log;
