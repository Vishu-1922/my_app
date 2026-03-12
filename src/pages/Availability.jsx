import { useNavigate } from "react-router-dom";

function Availability() {

  const navigate = useNavigate();

  const trains = [
    { no: "12760", name: "Charminar Express", from: "Hyderabad", to: "Chennai" },
    { no: "12604", name: "Chennai Express", from: "Hyderabad", to: "Chennai" },
    { no: "12841", name: "Coromandel Express", from: "Hyderabad", to: "Chennai" }
  ];

  const handleBook = (train) => {

    localStorage.setItem("selectedTrain", JSON.stringify(train));

    navigate("/passenger");

  };

  return (

    <div>

      <h2>Train Availability</h2>

      <table border="1">

        <thead>
          <tr>
            <th>Train No</th>
            <th>Train Name</th>
            <th>From</th>
            <th>To</th>
            <th>Book</th>
          </tr>
        </thead>

        <tbody>

          {trains.map((t,index)=>(
            <tr key={index}>
              <td>{t.no}</td>
              <td>{t.name}</td>
              <td>{t.from}</td>
              <td>{t.to}</td>
              <td>
                <button onClick={()=>handleBook(t)}>
                  Book
                </button>
              </td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Availability;