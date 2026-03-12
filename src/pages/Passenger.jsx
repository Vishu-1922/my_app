import { useState } from "react";
import { useNavigate } from "react-router-dom";

function PassengerForm() {

  const navigate = useNavigate();

  const [passenger, setPassenger] = useState({
    name: "",
    age: "",
    gender: "",
    berth: ""
  });

  const handleAdd = () => {

    let passengers = JSON.parse(localStorage.getItem("passengers")) || [];

    passengers.push(passenger);

    localStorage.setItem("passengers", JSON.stringify(passengers));

    alert("Passenger Added Successfully");

    // clear form
    setPassenger({
      name: "",
      age: "",
      gender: "",
      berth: ""
    });

    // go to payment page
    navigate("/payment");
  };

  return (
    <div>

      <h2>Add Passenger</h2>

      <input
        placeholder="Name"
        value={passenger.name}
        onChange={(e)=>setPassenger({...passenger, name: e.target.value})}
      />

      <input
        placeholder="Age"
        value={passenger.age}
        onChange={(e)=>setPassenger({...passenger, age: e.target.value})}
      />

      <select
        value={passenger.gender}
        onChange={(e)=>setPassenger({...passenger, gender: e.target.value})}
      >
        <option value="">Select Gender</option>
        <option>Male</option>
        <option>Female</option>
      </select>

      <select
        value={passenger.berth}
        onChange={(e)=>setPassenger({...passenger, berth: e.target.value})}
      >
        <option value="">Berth Preference</option>
        <option>Lower</option>
        <option>Middle</option>
        <option>Upper</option>
      </select>

      <button onClick={handleAdd}>
        Add Passenger & Pay
      </button>

    </div>
  );
}

export default PassengerForm;