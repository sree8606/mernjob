const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  res.send("User Route Working");
});
router.post("/register",async(req, res) => {
  console.log(req.body);
  try{
    res.send("User Registered Successfully");
  } catch(error){
    res.status(500).send("Registration Failed");
  }
});
//login API
router.post("/login", (req, res) => {
  console.log("LOGIN WORKING");
  res.json({ message: "Login successful" });
});
module.exports = router;