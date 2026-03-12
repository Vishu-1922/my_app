import { useState } from "react";
import { useNavigate } from "react-router-dom";
import UserNavbar from "../component/UserNavbar";

function SearchTrain() {

  const navigate = useNavigate();

  const [search, setSearch] = useState({
    source: "",
    destination: "",
    date: ""
  });

  const handleSearch = () => {

    localStorage.setItem("searchTrain", JSON.stringify(search));

    navigate("/availability");
  };

  return (

    <>


      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "80vh",
          background: "#f4f6f8"
        }}
      >

        <div
          style={{
            background: "white",
            padding: "40px",
            borderRadius: "10px",
            width: "350px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            textAlign: "center"
          }}
        >

          <h2 style={{ marginBottom: "20px" }}>Search Train</h2>

          <input
            placeholder="Source"
            value={search.source}
            onChange={(e)=>setSearch({...search, source: e.target.value})}
            style={{
              width: "100%",
              padding: "10px",
              margin: "10px 0",
              border: "1px solid #ccc",
              borderRadius: "5px"
            }}
          />

          <input
            placeholder="Destination"
            value={search.destination}
            onChange={(e)=>setSearch({...search, destination: e.target.value})}
            style={{
              width: "100%",
              padding: "10px",
              margin: "10px 0",
              border: "1px solid #ccc",
              borderRadius: "5px"
            }}
          />

          <input
            type="date"
            value={search.date}
            onChange={(e)=>setSearch({...search, date: e.target.value})}
            style={{
              width: "100%",
              padding: "10px",
              margin: "10px 0",
              border: "1px solid #ccc",
              borderRadius: "5px"
            }}
          />

          <button
            onClick={handleSearch}
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "15px",
              background: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "16px"
            }}
          >
            Search Train
          </button>

        </div>

      </div>

    </>
  );
}

export default SearchTrain;