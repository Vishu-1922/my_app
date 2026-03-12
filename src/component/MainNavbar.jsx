import Navbar from "./Navbar";
import UserNavbar from "./UserNavbar";
import AdminNavbar from "./AdminNavbar";

function MainNavbar() {

  const user = JSON.parse(localStorage.getItem("currentUser"));

  // Admin credentials
  const adminEmail = "raju123@email.com";

  if(user && user.email === adminEmail){
    return <AdminNavbar />;
  }

  if(user){
    return <UserNavbar />;
  }

  return <Navbar />;
}

export default MainNavbar;