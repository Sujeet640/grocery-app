const { default: mongoose } = require("mongoose");

let adminSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  }
}, { timestamps: true });

const admin = mongoose.model("admin",adminSchema);

// Importing the admin model
module.exports = admin;