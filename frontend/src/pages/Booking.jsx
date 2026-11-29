import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "../App.css";

function Booking() {
  const location = useLocation();
  const navigate = useNavigate();

  const packageData = location.state?.packageData;

  const [seats, setSeats] = useState(1);
  const [message, setMessage] = useState("");

  if (!packageData) {
    return (
      <div className="dashboard-page">
        <div className="dashboard-card">
          <h1>Package Not Found</h1>
          <p>Please select a package before booking.</p>

          <button onClick={() => navigate("/packages")}>
            View Packages
          </button>
        </div>
      </div>
    );
  }

  const totalAmount = packageData.price * seats;

  const handleBooking = async (e) => {
    e.preventDefault();
    setMessage("");

    const token = localStorage.getItem("token");

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      const username = payload.sub;

      const response = await fetch("http://localhost:8000/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          username: username,
          packageId: packageData.id,
          seats: seats,
          totalAmount: totalAmount,
          status: "PENDING"
        })
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Booking successful");

        setTimeout(() => {
          navigate("/user-dashboard");
        }, 1500);
      } else {
        setMessage(data.message || "Booking failed");
      }

    } catch (error) {
      setMessage("Unable to connect to server");
    }
  };

  return (
    <div className="booking-page">

      <div className="booking-card">

        <Link to="/packages" className="back-home">
          ← Back to Packages
        </Link>

        <h1>Book Your Trip</h1>

        <div className="booking-details">

          <h2>{packageData.packageName}</h2>

          <p>
            Destination: {packageData.destination}
          </p>

          <p>
            Price per seat: ₹{packageData.price}
          </p>

          <p>
            Available Seats: {packageData.availableSeats}
          </p>

        </div>

        <form onSubmit={handleBooking}>

          <label>Number of Seats</label>

          <input
            type="number"
            min="1"
            max={packageData.availableSeats}
            value={seats}
            onChange={(e) => setSeats(Number(e.target.value))}
            required
          />

          <h3>
            Total Amount: ₹{totalAmount}
          </h3>

          <button type="submit" className="booking-button">
            Confirm Booking
          </button>

        </form>

        {message && (
          <div className="login-message">
            {message}
          </div>
        )}

      </div>

    </div>
  );
}

export default Booking;