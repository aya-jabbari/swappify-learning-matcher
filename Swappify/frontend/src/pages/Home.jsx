import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api";
import "../styles/Home.css";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const [carouselIndex, setCarouselIndex] = useState(0);

  useEffect(() => {
    API.get("/users/featured") // Fetch featured users
      .then((res) => setUsers(res.data))
      .catch((e) => console.error(e));
  }, []);

  const tags = ["React", "Node", "SQL", "Mobile Dev", "AI/ML", "Design", "DevOps"];

  const handleDonnerCoursClick = () => {
    navigate("/login");
  };

  const handleNext = () => {
    setCarouselIndex((prevIndex) => prevIndex + 1);
  };

  const handlePrev = () => {
    setCarouselIndex((prevIndex) => Math.max(prevIndex - 1, 0));
  };

  return (
    <div className="landing-wrapper">
      {/* NAVBAR */}
      <nav className="navbar-full">
        <div style={{ display: "flex", alignItems: "center" }}>
          <div className="logo-brand">Swap<span>pify</span></div>
          <div className="nav-search-mini">
            <i className="fa-solid fa-magnifying-glass"></i>
            <input type="text" placeholder="Que souhaitez-vous apprendre ?" />
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "30px" }}>
          <span className="btn-donner-cours" onClick={handleDonnerCoursClick}>Donner des cours</span>
          <Link to="/login" className="btn-connexion-glow">Connexion</Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="hero-full">
        <div className="neuron-background"></div>
        <h1 className="main-title">Find the perfect skill swap today?</h1>
        <p className="sub-title">Join 25+ engineers swapping knowledge in real-time.</p>

        <div className="hero-search-box">
          <div className="search-inner">
            <i className="fa-solid fa-magnifying-glass" style={{ color: "#1de9b6" }}></i>
            <input
              type="text"
              placeholder="Ex: React, Prolog, UI Design..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="btn-search-gradient">Search Swappers</button>
          </div>
        </div>

        <div className="tags-row">
          {tags.map((tag) => (
            <div key={tag} className="skill-pill">{tag}</div>
          ))}
        </div>
      </header>

      {/* COMMUNITY CARDS */}
      <section className="community-full">
        <h2 style={{ fontSize: "28px", marginBottom: "10px" }}>Discover our community</h2>
        <div className="carousel-container">
          <div className="cards-slider">
            {users.length > 0 ? (
              users.map((user) => (
                <div
                  key={user.id}
                  className="glass-card"
                  onClick={() => navigate(`/profile/${user.id}`)}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "20px",
                    }}
                  >
                    <img
                      src={user.profile_photo_url || "/default-white-avatar.png"}
                      alt="Profile"
                      style={{
                        width: "50px",
                        height: "50px",
                        borderRadius: "10px",
                      }}
                    />
                    <span className="pro-badge">PRO</span>
                  </div>
                  <h3 style={{ fontSize: "18px" }}>{user.name}</h3>
                  <div style={{ color: "#ffcc00", margin: "10px 0" }}>
                    ★★★★☆ {user.rating || "4.5"}
                  </div>
                  <div className="skill-progress">
                    <div
                      className="fill"
                      style={{ width: `${user.skillLevel || 75}%` }}
                    ></div>
                  </div>
                </div>
              ))
            ) : (
              <p>No users connected at the moment.</p>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <footer className="footer-banner-full">
        <div className="mint-cta-box">
          <button className="carousel-button left" onClick={handlePrev}>&lt;</button>
          <div className="cta-content">
            <h2>Become a Master Swapper</h2>
            <p>Share your knowledge. Learn new skills. Level up together.</p>
            <Link to="/login" className="btn-start-swapping">Start Swapping</Link>
          </div>
          <button className="carousel-button right" onClick={handleNext}>&gt;</button>
        </div>

        <div className="scroll-indicator-line"></div>
      </footer>
    </div>
  );
}