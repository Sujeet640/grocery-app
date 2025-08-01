const { default: mongoose } = require("mongoose");




const signUpModel = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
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
    confirmPassword: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const signUpModels = mongoose.model("signUp", signUpModel);

module.exports = signUpModels;
