import { Link } from "react-router-dom";
import "../App.css";

function Home() {
  return (
    <div className="ocean-home">
      {/* Navigation Bar */}
      <nav className="ocean-navbar">
        <Link to="/" className="ocean-brand">
          <span className="ocean-brand-icon">✈</span>
          <span>VoyageCraft</span>
        </Link>

        <div className="ocean-nav-links">
          <Link to="/" className="ocean-active-link">
            Home
          </Link>
          <a href="#packages">Packages</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="ocean-nav-buttons">
          <Link to="/login" className="ocean-login-button">
            Login
          </Link>
          <Link to="/register" className="ocean-register-button">
            Register
          </Link>
        </div>
      </nav>

      <main>
        {/* Hero Section with Ocean Background */}
        <section className="ocean-hero">
          <div className="ocean-background"></div>
          <div className="ocean-overlay"></div>

          <div className="ocean-hero-content">
            <p className="ocean-eyebrow">
              DREAM <span>·</span> EXPLORE <span>·</span> DISCOVER
            </p>

            <h1>
              Explore
              <br />
              <span>The World</span>
            </h1>

            <p className="ocean-description">
              Discover breathtaking destinations and unforgettable
              <br className="ocean-desktop-break" />
              experiences. Your next adventure begins here.
            </p>

            <Link to="/packages" className="ocean-explore-button">
              Explore Packages <span>⟶</span>
            </Link>
          </div>

          {/* Features at the bottom of the hero */}
          <div className="ocean-features">
            <div className="ocean-feature">
              <div className="ocean-feature-icon">✈</div>
              <h3>Curated Travel Packages</h3>
              <p>Handpicked destinations</p>
            </div>

            <div className="ocean-feature">
              <div className="ocean-feature-icon">⌖</div>
              <h3>Best Travel Experience</h3>
              <p>Memories for a lifetime</p>
            </div>

            <div className="ocean-feature">
              <div className="ocean-feature-icon">◆</div>
              <h3>Safe &amp; Secure Booking</h3>
              <p>Travel with confidence</p>
            </div>

            <div className="ocean-feature">
              <div className="ocean-feature-icon">♡</div>
              <h3>Customer Support</h3>
              <p>We're here to help</p>
            </div>
          </div>
        </section>

        {/* Popular Packages Section */}
        <section className="ocean-packages" id="packages">
          <div className="ocean-packages-heading">
            <p className="ocean-packages-label">
              EXPLORE OUR DESTINATIONS
            </p>

            <h2>
              Popular Travel <span>Packages</span>
            </h2>

            <p>
              Discover beautiful destinations and find the perfect getaway
              for your next adventure.
            </p>
          </div>

          <div className="ocean-package-grid">
            {/* Goa */}
            <article className="ocean-package-card">
              <div className="ocean-package-image-wrap">
                <img
                  src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=85"
                  alt="Beautiful beach in Goa"
                  className="ocean-package-image"
                  loading="lazy"
                />

                <span className="ocean-package-tag">Beach Escape</span>
              </div>

              <div className="ocean-package-info">
                <p className="ocean-package-location">INDIA</p>
                <h3>Goa</h3>

                <p className="ocean-package-description">
                  Relax on beautiful beaches, enjoy ocean views, and
                  experience unforgettable sunsets.
                </p>

                <Link to="/packages" className="ocean-package-link">
                  View Packages <span>→</span>
                </Link>
              </div>
            </article>

            {/* Manali */}
            <article className="ocean-package-card">
              <div className="ocean-package-image-wrap">
                <img
                  src="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1000&q=85"
                  alt="Mountains in Manali"
                  className="ocean-package-image"
                  loading="lazy"
                />

                <span className="ocean-package-tag">Mountain Retreat</span>
              </div>

              <div className="ocean-package-info">
                <p className="ocean-package-location">
                  HIMACHAL PRADESH, INDIA
                </p>

                <h3>Manali</h3>

                <p className="ocean-package-description">
                  Discover peaceful valleys, refreshing mountain air,
                  and breathtaking Himalayan scenery.
                </p>

                <Link to="/packages" className="ocean-package-link">
                  View Packages <span>→</span>
                </Link>
              </div>
            </article>

            {/* Kerala */}
            <article className="ocean-package-card">
              <div className="ocean-package-image-wrap">
                <img
                  src="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=85"
                  alt="Kerala backwaters and greenery"
                  className="ocean-package-image"
                  loading="lazy"
                />

                <span className="ocean-package-tag">Nature Getaway</span>
              </div>

              <div className="ocean-package-info">
                <p className="ocean-package-location">INDIA</p>
                <h3>Kerala</h3>

                <p className="ocean-package-description">
                  Enjoy lush greenery, peaceful backwaters, and the
                  relaxing beauty of nature.
                </p>

                <Link to="/packages" className="ocean-package-link">
                  View Packages <span>→</span>
                </Link>
              </div>
            </article>
          </div>

          <div className="ocean-packages-footer">
            <Link to="/packages" className="ocean-all-packages-button">
              View All Packages <span>⟶</span>
            </Link>
          </div>
        </section>

        {/* About Section */}
        <section className="ocean-about" id="about">
          <div className="ocean-about-image">
            <img
              src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=85"
              alt="Beautiful lake surrounded by mountains"
              loading="lazy"
            />

            <div className="ocean-image-caption">
              <span>MAKE ROOM FOR</span>
              <strong>Wonderful moments.</strong>
            </div>
          </div>

          <div className="ocean-about-content">
            <p className="ocean-section-label">ABOUT VOYAGECRAFT</p>

            <h2>
              Your Journey,
              <br />
              <span>Our Passion</span>
            </h2>

            <p>
              At VoyageCraft, we make it easier to discover beautiful
              destinations, explore travel packages, and plan experiences
              that stay with you long after you return home.
            </p>

            <p>
              Whether you're dreaming of a peaceful escape or an exciting
              adventure, your next chapter starts with a destination.
            </p>

            <Link to="/packages" className="ocean-about-button">
              Start Exploring <span>→</span>
            </Link>
          </div>
        </section>

        {/* Call to Action */}
        <section className="ocean-cta">
          <div className="ocean-cta-content">
            <p>YOUR NEXT CHAPTER IS OUT THERE</p>

            <h2>Ready to discover somewhere new?</h2>

            <span>
              Browse our travel packages and start planning your next
              unforgettable journey.
            </span>

            <Link to="/packages" className="ocean-cta-button">
              Find Your Journey <span>⟶</span>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="ocean-footer" id="contact">
        <div className="ocean-footer-main">
          <div className="ocean-footer-brand-section">
            <Link to="/" className="ocean-brand">
              <span className="ocean-brand-icon">✈</span>
              <span>VoyageCraft</span>
            </Link>

            <p>
              Discover new places.
              <br />
              Make every journey count.
            </p>
          </div>

          <div className="ocean-footer-column">
            <h3>Explore</h3>
            <Link to="/">Home</Link>
            <Link to="/packages">Travel Packages</Link>
            <a href="#about">About Us</a>
          </div>

          <div className="ocean-footer-column">
            <h3>Your Account</h3>
            <Link to="/login">Login</Link>
            <Link to="/register">Create Account</Link>
          </div>

          <div className="ocean-footer-column">
            <h3>Plan Your Journey</h3>
            <p>
              Find a destination and start planning your next
              unforgettable adventure.
            </p>

            <Link to="/packages" className="ocean-footer-link">
              Browse Packages →
            </Link>
          </div>
        </div>

        <div className="ocean-footer-bottom">
          <span>© 2026 VoyageCraft. All rights reserved.</span>
          <span>Made for journeys worth remembering.</span>
        </div>
      </footer>
    </div>
  );
}

export default Home;