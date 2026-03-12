import UserNavbar from "../component/UserNavbar";

function Confirmation() {

  const passengers = JSON.parse(localStorage.getItem("passengers")) || [];
  const search = JSON.parse(localStorage.getItem("searchTrain")) || {};

  // generate ticket number
  const ticketNumber = "TKT" + Math.floor(Math.random() * 1000000);

  return (

    <>

      <div
        style={{
          display:"flex",
          justifyContent:"center",
          alignItems:"center",
          height:"80vh",
          background:"#f4f6f8"
        }}
      >

        <div
          style={{
            background:"white",
            padding:"40px",
            borderRadius:"10px",
            width:"400px",
            boxShadow:"0 4px 10px rgba(0,0,0,0.1)"
          }}
        >

          <h2 style={{color:"green"}}>Ticket Booked Successfully ✅</h2>

          <p><b>Ticket Number:</b> {ticketNumber}</p>

          <hr/>

          <h3>Journey Details</h3>
          <p><b>From:</b> {search.source}</p>
          <p><b>To:</b> {search.destination}</p>
          <p><b>Date:</b> {search.date}</p>

          <hr/>

          <h3>Passenger Details</h3>

          {passengers.map((p,i)=>(
            <div key={i} style={{marginBottom:"10px"}}>

              <p><b>Name:</b> {p.name}</p>
              <p><b>Age:</b> {p.age}</p>
              <p><b>Gender:</b> {p.gender}</p>
              <p><b>Berth:</b> {p.berth}</p>

              <hr/>

            </div>
          ))}

        </div>

      </div>
    </>
  );
}

export default Confirmation;