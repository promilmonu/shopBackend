const mongooges = require("mongoose");

userSchema = new mongooges.Schema(
  {
    userName: {
      required: true,
      type: String,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    refreshToken: [{ type: String }],
  },

  {
    timestamps: true,
  },{ versionKey: false }
);

const UserModel = mongooges.model("User", userSchema);
module.exports = UserModel;
