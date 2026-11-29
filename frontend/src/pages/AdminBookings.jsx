
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchBookings = async () => {
    setLoading(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:8000/bookings", {
        headers: token
          ? { Authorization: `Bearer ${token}` }
          : {},
      });

      if (!response.ok) {
        throw new Error(
          `Unable to load bookings. Status: ${response.status}`
        );
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Unexpected response from the Booking Service.");
      }

      setBookings(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const getStatusStyle = (status) => {
    const currentStatus = (status || "").toUpperCase();

    if (currentStatus === "PENDING") {
      return {
        color: "#facc15",
        backgroundColor: "rgba(234, 179, 8, 0.15)",
        borderColor: "#eab308",
      };
    }

    if (
      currentStatus === "SUCCESS" ||
      currentStatus === "CONFIRMED"
    ) {
      return {
        color: "#86efac",
        backgroundColor: "rgba(34, 197, 94, 0.15)",
        borderColor: "#22c55e",
      };
    }

    if (
      currentStatus === "CANCELLED" ||
      currentStatus === "FAILED"
    ) {
      return {
        color: "#fca5a5",
        backgroundColor: "rgba(239, 68, 68, 0.15)",
        borderColor: "#ef4444",
      };
    }

    return {
      color: "#e2e8f0",
      backgroundColor: "rgba(148, 163, 184, 0.15)",
      borderColor: "#94a3b8",
    };
  };

  return (
    <div className="packages-page">
      <div className="packages-header">
        <Link to="/admin-dashboard" className="packages-back">
          ← Back to Dashboard
        </Link>

        <h1>View Bookings</h1>
        <p>Review customer reservations and booking details.</p>
      </div>

      {message && <p className="packages-message">{message}</p>}

      {loading ? (
        <p className="packages-message">Loading bookings...</p>
      ) : bookings.length === 0 && !message ? (
        <p className="packages-message">No bookings found.</p>
      ) : (
        <div className="package-list">
          {bookings.map((booking) => (
            <div className="package-card" key={booking.id}>
              <div className="package-content">
                <h2>Booking #{booking.id}</h2>

                <p>Username: {booking.username ?? "N/A"}</p>
                <p>Package ID: {booking.packageId ?? "N/A"}</p>
                <p>Seats: {booking.seats ?? "N/A"}</p>
                <p>Amount: ₹{booking.amount ?? 0}</p>

                <p>
                  Status:{" "}
                  <span
                    style={{
                      display: "inline-block",
                      padding: "6px 14px",
                      marginLeft: "5px",
                      borderRadius: "6px",
                      border: "1px solid",
                      fontSize: "13px",
                      fontWeight: "700",
                      textTransform: "uppercase",
                      ...getStatusStyle(booking.status),
                    }}
                  >
                    {booking.status ?? "N/A"}
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="manage-packages-refresh">
        <button
          type="button"
          className="refresh-packages-button"
          onClick={fetchBookings}
          disabled={loading}
        >
          {loading ? "Loading..." : "Refresh Bookings"}
        </button>
      </div>
    </div>
  );
}

export default AdminBookings;
