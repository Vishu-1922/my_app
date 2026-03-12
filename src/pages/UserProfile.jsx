import { useEffect, useState } from "react";

function UserProfile() {

  const [user, setUser] = useState(null);

  useEffect(() => {

    const storedUser = JSON.parse(localStorage.getItem("currentUser"));

    setUser(storedUser);

  }, []);

  if(!user){
    return <h3>No User Logged In</h3>;
  }

  return (
    <div>

      <h2>User Profile</h2>

      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>

    </div>
  );
}

export default UserProfile;