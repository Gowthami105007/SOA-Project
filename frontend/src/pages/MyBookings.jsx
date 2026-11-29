import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [packages, setPackages] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  const fetchData = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("Please log in to view your bookings.");
      setLoading(false);
      return;
    }

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      const username = payload.sub;

      const headers = {
        Authorization: `Bearer ${token}`,
      };

      const [bookingResponse, packageResponse] = await Promise.all([
        fetch("http://localhost:8000/bookings", { headers }),
        fetch("http://localhost:8000/packages", { headers }),
      ]);

      if (!bookingResponse.ok) {
        throw new Error("Unable to load bookings.");
      }

      if (!packageResponse.ok) {
        throw new Error("Unable to load package details.");
      }

      const bookingData = await bookingResponse.json();
      const packageData = await packageResponse.json();

      const allBookings = Array.isArray(bookingData)
        ? bookingData
        : bookingData.content || [];

      const allPackages = Array.isArray(packageData)
        ? packageData
        : packageData.content || [];

      const userBookings = allBookings.filter(
        (booking) => booking.username === username
      );

      setBookings(userBookings);
      setPackages(allPackages);
      setMessage("");
    } catch (error) {
      setMessage(error.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getPackage = (packageId) =>
    packages.find((pkg) => pkg.id === packageId);

  const handleCancel = async (bookingId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("Please log in to cancel your booking.");
      return;
    }

    setCancellingId(bookingId);
    setMessage("");

    try {
      const response = await fetch(
        `http://localhost:8000/bookings/${bookingId}/cancel`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          errorText || `Unable to cancel booking. Status: ${response.status}`
        );
      }

      setMessage("Booking cancelled successfully.");
      await fetchData();
    } catch (error) {
      setMessage(error.message || "Unable to cancel booking.");
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <div className="my-bookings-page">
      <div className="my-bookings-container">
        <Link to="/user-dashboard" className="back-home">
          ← Back to Dashboard
        </Link>

        <h1>My Bookings</h1>
        <p className="my-bookings-subtitle">
          View your travel reservations and booking statuses.
        </p>

        {loading && <p className="bookings-message">Loading bookings...</p>}

        {!loading && message && (
          <p className="bookings-message">{message}</p>
        )}

        {!loading && bookings.length === 0 && !message && (
          <div className="no-bookings">
            <h2>No bookings yet</h2>
            <p>Your travel reservations will appear here.</p>
            <Link to="/packages" className="booking-button">
              Explore Packages
            </Link>
          </div>
        )}

        {!loading && bookings.length > 0 && (
          <div className="my-bookings-list">
            {bookings.map((booking) => {
              const pkg = getPackage(booking.packageId);
              const isCancelled =
                (booking.status || "").toUpperCase() === "CANCELLED";

              return (
                <div className="my-booking-card" key={booking.id}>
                  <div className="my-booking-heading">
                    <h2>
                      {pkg?.packageName || `Package #${booking.packageId}`}
                    </h2>

                    <span
                      className={`booking-status ${(
                        booking.status || "UNKNOWN"
                      ).toLowerCase()}`}
                    >
                      {booking.status || "UNKNOWN"}
                    </span>
                  </div>

                  <p>
                    <span>Booking ID</span>
                    <strong>{booking.id}</strong>
                  </p>

                  <p>
                    <span>Destination</span>
                    <strong>{pkg?.destination || "Not available"}</strong>
                  </p>

                  <p>
                    <span>Number of seats</span>
                    <strong>{booking.seats}</strong>
                  </p>

                  <p>
                    <span>Total amount</span>
                    <strong>
                      ₹
                      {Number(booking.totalAmount || 0).toLocaleString("en-IN")}
                    </strong>
                  </p>

                  {!isCancelled && (
                    <button
                      className="cancel-booking-button"
                      onClick={() => handleCancel(booking.id)}
                      disabled={cancellingId === booking.id}
                    >
                      {cancellingId === booking.id
                        ? "Cancelling..."
                        : "Cancel Booking"}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyBookings;