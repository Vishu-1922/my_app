import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        backgroundColor: "#007bff",
        color: "white"
      }}
    >

      <h2 style={{ margin: "0" }}>IRCTC Booking</h2>

      <div style={{ display: "flex", gap: "20px" }}>

        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "16px"
          }}
        >
          Login
        </Link>

        <Link
          to="/signup"
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "16px"
          }}
        >
          Signup
        </Link>

      </div>

    </div>
  );
}

export default Navbar;