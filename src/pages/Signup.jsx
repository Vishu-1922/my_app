import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    phone: ""
  });

  const handleSignup = () => {

    let users = JSON.parse(localStorage.getItem("users")) || [];

    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful");

    navigate("/"); // go to login
  };

  return (
    <div>

      <h2>Registration</h2>

      <input
        placeholder="Name"
        onChange={(e)=>setUser({...user,name:e.target.value})}
      />

      <input
        placeholder="Email"
        onChange={(e)=>setUser({...user,email:e.target.value})}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e)=>setUser({...user,password:e.target.value})}
      />

      <input
        placeholder="Phone"
        onChange={(e)=>setUser({...user,phone:e.target.value})}
      />

      <button onClick={handleSignup}>Register</button>

    </div>
  );
}

export default Signup;