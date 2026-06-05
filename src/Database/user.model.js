const { DataTypes } = require("sequelize");
const sequelize = require("./connection");

// ── User Model (using sequelize.define) ──────────────────────────────────────
const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      // Custom validation: name must be longer than 2 characters
      validate: {
        checkNameLength(value) {
          if (value.length <= 2) {
            throw new Error("Name must be greater than 2 characters.");
          }
        },
      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      // Built-in validation: validate email format
      validate: {
        isEmail: true,
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      // Custom validation: password must be longer than 6 characters
      validate: {
        checkPasswordLength(value) {
          if (value.length <= 6) {
            throw new Error("Password must be greater than 6 characters.");
          }
        },
      },
    },
    role: {
      type: DataTypes.ENUM("user", "admin"),
      defaultValue: "user",
    },
    createdAt: {
      type: DataTypes.DATE,
    },
    updatedAt: {
      type: DataTypes.DATE,
    },
  },
  {
    tableName: "users",
    timestamps: true,
  }
);

// ── beforeCreate hook: checkNameLength ───────────────────────────────────────
User.addHook("beforeCreate", "checkNameLength", (user) => {
  if (user.name.length <= 2) {
    throw new Error("Name must be greater than 2 characters.");
  }
});

module.exports = User;
