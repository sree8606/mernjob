import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>Hirehub</h2>

      <div style={styles.btnContainer}>
        <Link to="/" style={styles.button}>Home</Link>
        <Link to="/jobs" style={styles.button}>Jobs</Link>
        <Link to="/login" style={styles.button}>Login</Link>
        <Link to="/register" style={styles.button}>Register</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 30px",
    background: "rgba(0,0,0,0.6)",
    backdropFilter: "blur(10px)",
    zIndex: 1000,
  },

  logo: {
    color: "#38bdf8",
    fontSize: "22px",
    fontWeight: "bold",
  },

  btnContainer: {
    display: "flex",
    gap: "12px",
  },

  button: {
    padding: "8px 14px",
    background: "#38bdf8",
    color: "black",
    borderRadius: "8px",
    fontWeight: "bold",
    border: "none",
    textDecoration: "none",
    transition: "0.3s",
  },
};