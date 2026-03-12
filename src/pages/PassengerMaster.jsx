import { useEffect, useState } from "react";

function PassengerMasterList(){

  const [passengers,setPassengers] = useState([]);

  useEffect(()=>{

    const data = JSON.parse(localStorage.getItem("passengers")) || [];

    setPassengers(data);

  },[]);

  return(
    <div>

      <h2>Passenger Master List</h2>

      <table border="1">

        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Berth</th>
          </tr>
        </thead>

        <tbody>

          {passengers.map((p,index)=>(
            <tr key={index}>
              <td>{p.name}</td>
              <td>{p.age}</td>
              <td>{p.gender}</td>
              <td>{p.berth}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  )
}

export default PassengerMasterList