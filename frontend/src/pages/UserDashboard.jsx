import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function UserDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const getUsername = () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) return "User";

      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.sub || "User";
    } catch {
      return "User";
    }
  };

  const dashboardItems = [
    {
      title: "View Packages",
      description: "Explore our travel packages and destinations.",
      icon: (
        <svg viewBox="0 0 24 24">
          <rect x="3" y="7" width="18" height="14" rx="2" />
          <path d="M8 7V4h8v3M8 11v6M16 11v6M3 12h18" />
        </svg>
      ),
      action: () => navigate("/packages"),
    },
    {
      title: "My Bookings",
      description: "View and manage your bookings.",
      icon: (
        <svg viewBox="0 0 24 24">
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" />
        </svg>
      ),
      action: () => navigate("/my-bookings"),
    },
    {
      title: "My Payments",
      description: "View your payment history and transactions.",
      icon: (
        <svg viewBox="0 0 24 24">
          <rect x="2.5" y="5" width="19" height="14" rx="2" />
          <path d="M3 10h18M7 15h3" />
        </svg>
      ),
      action: () => navigate("/my-payments"),
    },
  ];

  return (
    <div className="dashboard-page">
      <main className="voyage-dashboard">
        <header className="voyage-header">
          <Link to="/" className="voyage-logo">
            <span className="voyage-logo-icon">✈</span>
            <span>VoyageCraft</span>
          </Link>

          <div className="voyage-user-section">
            <span className="voyage-user-icon">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="7" r="4" />
                <path d="M4 21v-2a8 8 0 0 1 16 0v2z" />
              </svg>
            </span>

            <span className="voyage-welcome">
              Welcome, {getUsername()}
            </span>

            <span className="voyage-divider"></span>

            <button className="voyage-logout" onClick={handleLogout}>
              <span>↪</span>
              Logout
            </button>
          </div>
        </header>

        <section className="voyage-intro">
          <h1>User Dashboard</h1>
          <p>Welcome to your VoyageCraft travel dashboard.</p>
        </section>

        <section className="voyage-cards">
          {dashboardItems.map((item) => (
            <button
              className="voyage-card dashboard-card"
              key={item.title}
              onClick={item.action}
            >
              <span className="voyage-card-icon">{item.icon}</span>

              <span className="voyage-card-arrow">→</span>

              <span className="voyage-card-title">{item.title}</span>

              <span className="voyage-card-description">
                {item.description}
              </span>
            </button>
          ))}
        </section>

        <footer className="voyage-footer">
          <span className="voyage-footer-line"></span>
          <span>New Destinations</span>
          <span className="voyage-footer-dot">•</span>
          <span>New Stories</span>
          <span className="voyage-footer-dot">•</span>
          <span>Always</span>
          <span className="voyage-footer-line"></span>
        </footer>
      </main>
    </div>
  );
}

export default UserDashboard;