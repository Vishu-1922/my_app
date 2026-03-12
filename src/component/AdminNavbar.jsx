import { Link, useNavigate } from "react-router-dom";

function AdminNavbar() {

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
        background:"#222",
        color:"white"
      }}
    >

      <h2 style={{margin:0}}>Admin Panel</h2>

      <div style={{display:"flex",gap:"20px"}}>

        <Link
          to="/admin"
          style={{color:"white",textDecoration:"none"}}
        >
          Train Availability
        </Link>

        <Link
          to="/passenger-list"
          style={{color:"white",textDecoration:"none"}}
        >
          Passenger List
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

export default AdminNavbar;