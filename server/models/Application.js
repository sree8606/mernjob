const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  userName: String,
  userEmail: String,
  jobTitle: String,
  company: String
});

module.exports = mongoose.model(
  "Application",
  applicationSchema
);