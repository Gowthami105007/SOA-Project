import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

const API_URL = "http://localhost:8000";

function getUsernameFromToken(token) {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.sub;
  } catch {
    return null;
  }
}

function MyPayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPayments = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setError("Please log in to view your payments.");
        setLoading(false);
        return;
      }

      const username = getUsernameFromToken(token);

      if (!username) {
        setError("Unable to identify the logged-in user. Please log in again.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${API_URL}/payments`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error(`Unable to load payments. Status: ${response.status}`);
        }

        const data = await response.json();

        const paymentList = Array.isArray(data)
          ? data
          : Array.isArray(data.payments)
          ? data.payments
          : [];

        const userPayments = paymentList.filter(
          (payment) => payment.username === username
        );

        setPayments(userPayments);
      } catch (err) {
        setError(err.message || "Unable to connect to the server.");
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, []);

  return (
    <div className="payments-page">
      <div className="payments-container">
        <Link to="/user-dashboard" className="payments-back">
          ← Back to Dashboard
        </Link>

        <h1>My Payments</h1>
        <p className="payments-subtitle">
          View your payment transactions and their status.
        </p>

        {loading && <p className="payments-info">Loading your payments...</p>}

        {error && <p className="payments-error">{error}</p>}

        {!loading && !error && payments.length === 0 && (
          <div className="payments-empty">
            <h2>No payments found</h2>
            <p>Your completed payment transactions will appear here.</p>
            <Link to="/packages" className="payments-button">
              Explore Packages
            </Link>
          </div>
        )}

        {!loading && !error && payments.length > 0 && (
          <div className="payments-grid">
            {payments.map((payment) => (
              <div className="payment-card" key={payment.id}>
                <h2>Payment #{payment.id}</h2>

                <p>
                  <strong>Booking ID:</strong> {payment.bookingId}
                </p>

                <p>
                  <strong>Amount:</strong>{" "}
                  ₹{Number(payment.amount).toLocaleString("en-IN")}
                </p>

                <p>
                  <strong>Status:</strong>{" "}
                  <span
                    className={`payment-status ${String(
                      payment.status || ""
                    ).toLowerCase()}`}
                  >
                    {payment.status || "Unknown"}
                  </span>
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyPayments;