import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); 
  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post(
      "http://localhost:5000/api/user/login",
      {
        email,
        password
      }
    );

    alert(res.data.message); // 👈 shows "Login successful"

  } catch (err) {
    console.log(err);
  }
};
  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleLogin}>
        <h1>Login to Hirehub</h1>

        <input type="email" placeholder="Enter Email" value={email} onChange={(e)=>setEmail(e.target.value)} style={styles.input}  />

        <input type="password"placeholder="Enter Password" value={password} onChange={(e)=>setPassword(e.target.value)}style={styles.input} />
        
     <button onClick={handleLogin}>
          Login
        </button>
        </form>
      </div>
      
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    background: "white",
    color: "black",
    padding: "20px",
    borderRadius: "10px",
    width: "300px",
    textAlign: "center",
    gap:"15px"
  },

  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "5px",
    border: "1px solid gray",
    fontSize: "16px",
  },

  button: {
    width: "100%",
    padding: "10px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Login;