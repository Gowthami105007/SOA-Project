import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

function ManagePackages() {
  const [packages, setPackages] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchPackages = () => {
    setLoading(true);
    setMessage("");

    fetch("http://localhost:8000/packages")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch packages");
        }

        return response.json();
      })
      .then((data) => {
        setPackages(data);
      })
      .catch(() => {
        setMessage(
          "Unable to load packages. Please check the Package Service."
        );
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  return (
    <div className="packages-page">

      <div className="packages-header">

        <Link
          to="/user-dashboard"
          className="packages-back"
        >
          ← Back to Dashboard
        </Link>

        <h1>Manage Packages</h1>

        <p>
          View and manage the available VoyageCraft travel packages.
        </p>

      </div>

      {message && (
        <div className="packages-message">
          {message}
        </div>
      )}

      {loading ? (
        <p className="packages-message">
          Loading packages...
        </p>
      ) : (
        <div className="package-list">

          {packages.length === 0 && !message ? (
            <p className="packages-message">
              No packages found.
            </p>
          ) : (
            packages.map((pkg) => (
              <div
                className="package-card"
                key={pkg.id}
              >

                <div className="package-content">

                  <h2>{pkg.packageName}</h2>

                  <p>
                    Destination: {pkg.destination}
                  </p>

                  <p>
                    Price: ₹{pkg.price}
                  </p>

                  <p>
                    Available Seats: {pkg.availableSeats}
                  </p>

                  <p>
                    Package ID: {pkg.id}
                  </p>

                </div>

              </div>
            ))
          )}

        </div>
      )}

      <div className="manage-packages-refresh">

        <button
          type="button"
          className="refresh-packages-button"
          onClick={fetchPackages}
          disabled={loading}
        >
          {loading ? "Refreshing..." : "Refresh Packages"}
        </button>

      </div>

    </div>
  );
}

export default ManagePackages;