function Home() {
  return (
    <div className="home">
      <div className="home-content">
        <h1>Welcome to Hirehub 🚀</h1>

        <p>
          Find your dream job easily and quickly
        </p>

        <button>Explore Jobs</button>
      </div>
    </div>
  );
}


const styles = {
  container: {
    textAlign: "center",
    marginTop: "120px",
  },
  button: {
    padding: "12px 20px",
    marginTop: "20px",
    background: "#38bdf8",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    color: "black",
    fontWeight: "bold",
  },
};
export default Home;
