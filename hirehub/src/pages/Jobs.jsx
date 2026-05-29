import axios from "axios";
import { useEffect, useState } from "react"

export default function Jobs() {
  const[jobs,setJobs] = useState([]);

  useEffect(()=>{
    axios.get("http://localhost:5000/api/jobs")
    .then((res)=>{
      console.log(res.data);
      setJobs(res.data);
    })
    .catch((err)=>{
      console.log(err);
    });
  },[]);
  const handleApply = async (job) => {

  try {

    await axios.post(
      "http://localhost:5000/api/applications",
      {

        username: "Sreelakshmi",

        userEmail: "sree@gmail.com",

        jobTitle: job.title,

        company: job.company

      }
    );

    alert("Applied Successfully");

  } catch (err) {

    console.log(err);

  }

};

  return (

    <div
    style={{
      display:"grid",
      gridTemplateColumns:"repeat(2, 1fr)",
      gap:"25px",
      padding:"30px",
      backgroundColor:"#f5f7fa",
      minHeight:"100vh"
    }}  >

      {Array.isArray(jobs) && jobs.map((job) => (

        <div 
        key={job.id} 
        style={{
          border:"1px solid black",
         minHeight:"180px",
          padding:"25px",
          borderRadius:"15px",
          display:"flex",
          flexDirection:"column",
          justifyContent:"space-between",
          boxShadow:"0 2px 8px rgba(0,0,0,0.08)",
          backgroundColor:"white",
          color:"black"
          }}>

          <h2 style={{color:"#222",marginBottom:"10px"}}>{job.title}</h2>

          <p style={{color:"gray",fontSize:"16px"}}>{job.company}</p>

          <p>{job.location}</p>
          <button
          onClick={()=>handleApply(job)}
           style={{
            padding:"12px",
             borderRadius:"8px",
              backgroundColor:"#2563eb",
               color:"white",
                border:"none",
                marginTop:"20px",
                cursor:"pointer" }}>Apply Now</button>

        </div>

      ))}

    </div>
  );
}