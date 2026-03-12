import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [login,setLogin] = useState({
    email:"",
    password:""
  });

  const handleLogin = () => {

    // Admin Login
    if(
      login.email === "raju123@email.com" &&
      login.password === "raju@123"
    ){
      navigate("/admin");
      return;
    }

    // User Login
    let users = JSON.parse(localStorage.getItem("users")) || [];

    const validUser = users.find(
      (u)=>u.email === login.email && u.password === login.password
    );

    if(validUser){

      localStorage.setItem("currentUser",JSON.stringify(validUser));

      navigate("/availability");

    }else{
      alert("Invalid Login");
    }

  };

  return(

    <div
      style={{
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        height:"100vh",
        background:"#f4f6f8"
      }}
    >

      <div
        style={{
          background:"white",
          padding:"40px",
          borderRadius:"10px",
          width:"300px",
          boxShadow:"0 4px 10px rgba(0,0,0,0.1)",
          textAlign:"center"
        }}
      >

        <h2 style={{marginBottom:"20px"}}>Login</h2>

        <input
          type="email"
          placeholder="Email"
          onChange={(e)=>setLogin({...login,email:e.target.value})}
          style={{
            width:"100%",
            padding:"10px",
            margin:"10px 0",
            border:"1px solid #ccc",
            borderRadius:"5px"
          }}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e)=>setLogin({...login,password:e.target.value})}
          style={{
            width:"100%",
            padding:"10px",
            margin:"10px 0",
            border:"1px solid #ccc",
            borderRadius:"5px"
          }}
        />

        <button
          onClick={handleLogin}
          style={{
            width:"100%",
            padding:"10px",
            background:"#007bff",
            color:"white",
            border:"none",
            borderRadius:"5px",
            cursor:"pointer"
          }}
        >
          Login
        </button>

      </div>

    </div>
  );
}

export default Login;