const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  res.json([
    {
      id:1,
      title:"Frontend Developer",
      company:"Google",
      location:"Bangalore"
    },
    {
      id:2,
      title:"Backend Developer",
      company:"Amazon",
      location:"Hyderabad"
    },
    {
      id:3,
      title:"Full Stack Developer",
      company:"Microsoft",
      location:"Pune"
    },
    {
      id:4,
      title:"Data Scientist",
      company:"Facebook",
      location:"Chennai"
    },
    {
      id:5,
      title:"DevOps Engineer",
      company:"Apple",
      location:"Noida"
    },
    {
      id:6,
      title:"UI/UX Designer",
      company:"Netflix",
      location:"Gurgaon"
    },
    {
      id:7,
      title:"Mobile App Developer",
      company:"Uber",
      location:"Bangalore"
    },
    {
      id:8,
      title:"QA Engineer",
      company:"LinkedIn",
      location:"Hyderabad"
    },
    {
      id:9,
      title:"Product Manager",
      company:"Salesforce",
      location:"Pune"
    },
    {
      id:10,
      title:"Data Analyst",
      company:"Twitter",
      location:"Chennai"
    }
  ]);
});

module.exports = router;