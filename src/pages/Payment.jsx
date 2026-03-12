import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Payment() {
  const [method, setMethod] = useState("");
  const [trains, setTrains] = useState([]);
  const navigate = useNavigate();

  // Load all selected trains from localStorage
  useEffect(() => {
    const bookedTrains = JSON.parse(localStorage.getItem("selectedTrains")) || [];
    setTrains(bookedTrains);
  }, []);

  const handlePayment = () => {
    if (!method) {
      alert("Please select a payment method!");
      return;
    }

    alert(`Payment Successful using ${method} for ${trains.length} train(s)`);

    // Navigate to confirmation page
    navigate("/confirmation");
  };

  return (
    <div>
      <h2>Payment Page</h2>

      {/* Display all booked trains */}
      {trains.length === 0 ? (
        <p>No trains booked yet.</p>
      ) : (
        trains.map((train, index) => (
          <div key={index} style={{ border: "1px solid gray", padding: "10px", margin: "10px 0" }}>
            <h3>{train.name}</h3>
            <p>Train No: {train.no}</p>
            <p>From: {train.from}</p>
            <p>To: {train.to}</p>
          </div>
        ))
      )}

      <h3>Select Payment Method</h3>

      {["Debit Card", "Credit Card", "UPI"].map((m, idx) => (
        <div key={idx}>
          <label>
            <input
              type="radio"
              value={m}
              name="payment"
              onChange={(e) => setMethod(e.target.value)}
            />
            {m}
          </label>
          <br />
        </div>
      ))}

      {method === "UPI" && (
        <div>
          <h3>Scan QR to Pay</h3>
          <img
            src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi-payment"
            alt="UPI QR"
          />
          <p>Scan using PhonePe / GPay / Paytm</p>
        </div>
      )}

      <br />
      <button onClick={handlePayment}>Pay Now</button>
    </div>
  );
}

export default Payment;