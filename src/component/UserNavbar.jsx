import { Link, useNavigate } from "react-router-dom";

function UserNavbar() {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  return (

    <div
      style={{
        display:"flex",
        justifyContent:"space-between",
        alignItems:"center",
        padding:"15px 30px",
        background:"#007bff",
        color:"white"
      }}
    >

      <h2 style={{margin:0}}>IRCTC Booking</h2>

      <div style={{display:"flex",gap:"20px"}}>


        <Link
          to="/availability"
          style={{color:"white",textDecoration:"none"}}
        >
          Train Availability
        </Link>

        <Link
          to="/passenger"
          style={{color:"white",textDecoration:"none"}}
        >
          Passenger
        </Link>

        <Link
          to="/search"
          style={{color:"white",textDecoration:"none"}}
        >
          Search
        </Link>


        <button
          onClick={handleLogout}
          style={{
            background:"red",
            border:"none",
            padding:"6px 12px",
            color:"white",
            borderRadius:"5px",
            cursor:"pointer"
          }}
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default UserNavbar;