import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

function AdminPayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchPayments = async () => {
    setLoading(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:8000/payments", {
        headers: token
          ? { Authorization: `Bearer ${token}` }
          : {},
      });

      if (!response.ok) {
        throw new Error(
          `Unable to load payments. Status: ${response.status}`
        );
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Unexpected response from the Payment Service.");
      }

      setPayments(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const getStatusStyle = (status) => {
    const currentStatus = (status || "").toUpperCase();

    if (
      currentStatus === "SUCCESS" ||
      currentStatus === "COMPLETED" ||
      currentStatus === "PAID"
    ) {
      return {
        color: "#86efac",
        backgroundColor: "rgba(34, 197, 94, 0.15)",
        borderColor: "#22c55e",
      };
    }

    if (
      currentStatus === "PENDING" ||
      currentStatus === "PROCESSING"
    ) {
      return {
        color: "#facc15",
        backgroundColor: "rgba(234, 179, 8, 0.15)",
        borderColor: "#eab308",
      };
    }

    if (
      currentStatus === "FAILED" ||
      currentStatus === "CANCELLED"
    ) {
      return {
        color: "#fca5a5",
        backgroundColor: "rgba(239, 68, 68, 0.15)",
        borderColor: "#ef4444",
      };
    }

    if (
      currentStatus === "REFUND" ||
      currentStatus === "REFUNDED"
    ) {
      return {
        color: "#c4b5fd",
        backgroundColor: "rgba(139, 92, 246, 0.15)",
        borderColor: "#8b5cf6",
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

        <h1>View Payments</h1>
        <p>Review customer payment records and payment statuses.</p>
      </div>

      {message && <p className="packages-message">{message}</p>}

      {loading ? (
        <p className="packages-message">Loading payments...</p>
      ) : payments.length === 0 && !message ? (
        <p className="packages-message">No payments found.</p>
      ) : (
        <div className="package-list">
          {payments.map((payment, index) => (
            <div
              className="package-card"
              key={payment.id ?? payment.paymentId ?? index}
            >
              <div className="package-content">
                <h2>
                  Payment #{payment.id ?? payment.paymentId ?? index + 1}
                </h2>

                <p>Booking ID: {payment.bookingId ?? "N/A"}</p>

                <p>Username: {payment.username ?? "N/A"}</p>

                <p>Amount: ₹{payment.amount ?? 0}</p>

                <p>
                  Payment Method:{" "}
                  {payment.paymentMethod ?? payment.method ?? "N/A"}
                </p>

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
                      ...getStatusStyle(payment.status),
                    }}
                  >
                    {payment.status ?? "N/A"}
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
          onClick={fetchPayments}
          disabled={loading}
        >
          {loading ? "Loading..." : "Refresh Payments"}
        </button>
      </div>
    </div>
  );
}

export default AdminPayments;