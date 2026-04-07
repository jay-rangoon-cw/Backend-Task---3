import { DataTypes } from "sequelize";
import { sequelize } from "../config/sequelize.js";
import bcrypt from "bcryptjs";

const User = sequelize.define("user", {
  _id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: { msg: "Name is required" },
    },
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: {
      msg: "Email must be unique",
    },
    validate: {
      isEmail: { msg: "Invalid email" },
    },
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM("user", "admin"),
    defaultValue: "user",
  },
});
User.beforeCreate(async (user) => {
  if (user.changed("password")) {
    user.password = await bcrypt.hash(user.password, 10);
  }
});
// userScehma.pre("save", async function () {
//   if (!this.isModified("password")) return;
//   this.password = await bcrypt.hash(this.password, 12);
// });
// userScehma.methods.comparePasswords = function (originalPassword) {
//   return bcrypt.compare(originalPassword, this.password);
// };

// const User = mongoose.model("User", userScehma);
export default User;
