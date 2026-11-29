import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

const API_URL = "http://localhost:8000/packages";

const emptyForm = {
  packageName: "",
  destination: "",
  price: "",
  availableSeats: "",
};

function ManagePackages() {
  const [packages, setPackages] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const getToken = () => {
    return localStorage.getItem("token");
  };

  const getHeaders = (includeJson = false) => {
    const token = getToken();

    return {
      ...(includeJson && {
        "Content-Type": "application/json",
      }),
      ...(token && {
        Authorization: `Bearer ${token}`,
      }),
    };
  };

  const fetchPackages = async () => {
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(API_URL, {
        method: "GET",
        headers: getHeaders(),
      });

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          throw new Error("Authentication required. Please login again.");
        }

        throw new Error("Failed to fetch packages.");
      }

      const data = await response.json();
      setPackages(data);
    } catch (error) {
      setMessage(
        error.message ||
          "Unable to load packages. Please check the Package Service."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    const price = Number(form.price);
    const availableSeats = Number(form.availableSeats);

    if (
      !form.packageName.trim() ||
      !form.destination.trim() ||
      form.price === "" ||
      form.availableSeats === ""
    ) {
      setMessage("Please fill in all the fields.");
      return;
    }

    if (!Number.isFinite(price) || price <= 0) {
      setMessage("Price must be greater than zero.");
      return;
    }

    if (!Number.isInteger(availableSeats) || availableSeats < 0) {
      setMessage(
        "Available seats must be a whole number and cannot be negative."
      );
      return;
    }

    const packageData = {
      packageName: form.packageName.trim(),
      destination: form.destination.trim(),
      price,
      availableSeats,
    };

    const isEditing = editingId !== null;
    const url = isEditing ? `${API_URL}/${editingId}` : API_URL;
    const method = isEditing ? "PUT" : "POST";

    setSaving(true);

    try {
      const response = await fetch(url, {
        method,
        headers: getHeaders(true),
        body: JSON.stringify(packageData),
      });

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          throw new Error("Authentication required. Please login again.");
        }

        const errorText = await response.text();
        throw new Error(errorText || "Package operation failed.");
      }

      setMessage(
        isEditing
          ? "Package updated successfully."
          : "Package created successfully."
      );

      resetForm();
      await fetchPackages();
    } catch (error) {
      setMessage(
        error.message || "Unable to save the package. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (pkg) => {
    setEditingId(pkg.id);

    setForm({
      packageName: pkg.packageName ?? "",
      destination: pkg.destination ?? "",
      price: String(pkg.price ?? ""),
      availableSeats: String(pkg.availableSeats ?? ""),
    });

    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (pkg) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${pkg.packageName}"?`
    );

    if (!confirmed) {
      return;
    }

    setMessage("");

    try {
      const response = await fetch(`${API_URL}/${pkg.id}`, {
        method: "DELETE",
        headers: getHeaders(),
      });

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          throw new Error("Authentication required. Please login again.");
        }

        const errorText = await response.text();
        throw new Error(errorText || "Failed to delete package.");
      }

      setMessage("Package deleted successfully.");

      if (editingId === pkg.id) {
        resetForm();
      }

      await fetchPackages();
    } catch (error) {
      setMessage(
        error.message || "Unable to delete the package. Please try again."
      );
    }
  };

  return (
    <div className="packages-page manage-packages-page">

      <div className="packages-header">

        <Link
          to="/admin-dashboard"
          className="packages-back"
        >
          ← Back to Dashboard
        </Link>

        <h1>Manage Packages</h1>

        <p>
          Create, update, and manage VoyageCraft travel packages.
        </p>

      </div>

      {message && (
        <div className="packages-message" role="status">
          {message}
        </div>
      )}

      <section className="manage-package-form-section">

        <h2>
          {editingId !== null
            ? "Update Package"
            : "Create New Package"}
        </h2>

        <form
          className="manage-package-form"
          onSubmit={handleSubmit}
        >

          <div className="manage-form-field">

            <label htmlFor="packageName">
              Package Name
            </label>

            <input
              id="packageName"
              name="packageName"
              type="text"
              placeholder="Enter package name"
              value={form.packageName}
              onChange={handleChange}
              required
            />

          </div>

          <div className="manage-form-field">

            <label htmlFor="destination">
              Destination
            </label>

            <input
              id="destination"
              name="destination"
              type="text"
              placeholder="Enter destination"
              value={form.destination}
              onChange={handleChange}
              required
            />

          </div>

          <div className="manage-form-field">

            <label htmlFor="price">
              Price (₹)
            </label>

            <input
              id="price"
              name="price"
              type="number"
              min="0.01"
              step="0.01"
              placeholder="Enter price"
              value={form.price}
              onChange={handleChange}
              required
            />

          </div>

          <div className="manage-form-field">

            <label htmlFor="availableSeats">
              Available Seats
            </label>

            <input
              id="availableSeats"
              name="availableSeats"
              type="number"
              min="0"
              step="1"
              placeholder="Enter available seats"
              value={form.availableSeats}
              onChange={handleChange}
              required
            />

          </div>

          <div className="manage-form-actions">

            <button
              type="submit"
              className="manage-primary-button"
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : editingId !== null
                ? "Update Package"
                : "Create Package"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                className="manage-secondary-button"
                onClick={resetForm}
              >
                Cancel Edit
              </button>
            )}

          </div>

        </form>

      </section>

      <section className="manage-package-list-section">

        <div className="manage-package-list-heading">

          <h2>Existing Packages</h2>

          <button
            type="button"
            className="refresh-packages-button"
            onClick={fetchPackages}
            disabled={loading}
          >
            {loading
              ? "Loading..."
              : "Refresh Packages"}
          </button>

        </div>

        {loading ? (

          <div className="packages-message">
            Loading packages...
          </div>

        ) : packages.length === 0 ? (

          <div className="packages-message">
            No packages found.
          </div>

        ) : (

          <div className="package-list">

            {packages.map((pkg) => (

              <div
                className="package-card manage-package-card"
                key={pkg.id}
              >

                <div className="package-content">

                  <h2>{pkg.packageName}</h2>

                  <p>
                    <strong>Destination:</strong>{" "}
                    {pkg.destination}
                  </p>

                  <p>
                    <strong>Price:</strong> ₹{pkg.price}
                  </p>

                  <p>
                    <strong>Available Seats:</strong>{" "}
                    {pkg.availableSeats}
                  </p>

                  <p>
                    <strong>Package ID:</strong>{" "}
                    {pkg.id}
                  </p>

                  <div className="manage-package-actions">

                    <button
                      type="button"
                      className="manage-edit-button"
                      onClick={() => handleEdit(pkg)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="manage-delete-button"
                      onClick={() => handleDelete(pkg)}
                    >
                      Delete
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </section>

    </div>
  );
}

export default ManagePackages;