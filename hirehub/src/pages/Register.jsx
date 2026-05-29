import axios from "axios";
import { useState } from "react";
export default function Register() {
  const[name,setName]=useState("");
  const[email,setEmail]=useState("");
  const[password,setPassword]=useState(""); 
  const handleRegister=async()=>{
    try {
      const res = await axios.post("http://localhost:5000/api/user/register", {
       name: name,
        email: email,
        password: password,
      }
    );
    alert("user registered successfully");
    navigate("/login");
  }catch(error){
    console.log(error);
  }
  };
  return (
    <div style={styles.container}>
      <h2>Create Account</h2>

      <input type="text" placeholder="Enter Name" style={styles.input} onChange={(e)=>setName(e.target.value)}/>
      <input type="email"placeholder="Enter Email" style={styles.input} onChange={(e)=>setEmail(e.target.value)}/>
      <input type="password" placeholder="Password" style={styles.input} onChange={(e)=>setPassword(e.target.value)}/>

      <button style={styles.button} onClick={handleRegister}>Register</button>
    </div>
    
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    marginTop: "100px",
  },
  input: {
    width: "250px",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "5px",
    border: "1px solid gray",
  },
  button: {
    padding: "10px 20px",
    background: "#22c55e",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    color: "white",
    fontWeight: "bold",
  },
};