// import { Button, Container, Row, Col } from "react-bootstrap";
// import TopBar from "../components/TopBar/TopBar";
// import "./Home.css";
// import img from "./bg.jpg";
// import { Link } from "react-router-dom";

// const Home = () => {
//   return (
//     <div className="home-wrapper">
//       <TopBar />
//       <div className="home-hero">
//         <div className="hero-overlay"></div>
//         <Container className="hero-content">
//           <Row className="align-items-center min-vh-100">
//             <Col md={7} className="hero-text-col">
//               <span className="hero-badge mb-3 d-inline-block">Premium Airline Experience</span>
//               <h1 className="hero-title fw-bold text-white mb-4">
//                 Discover the World <br/> With Avian Airlines
//               </h1>
//               <p className="hero-subtitle text-light mb-5 fs-5 w-75">
//                 Experience unparalleled comfort and exceptional service to over 150 destinations worldwide. Your journey begins the moment you book with us.
//               </p>
//               <div className="hero-actions">
//                 <Link to="/searchflights" className="btn btn-danger btn-lg rounded-pill px-5 py-3 fw-bold hero-btn shadow-lg">
//                   Book Your Flight
//                 </Link>
//                 <Link to="/aboutus" className="btn btn-outline-light btn-lg rounded-pill px-5 py-3 fw-bold ms-3 hero-btn-outline">
//                   Learn More
//                 </Link>
//               </div>
//             </Col>
//             <Col md={5} className="d-none d-md-block">
//                {/* Optional: We can keep the image, or rely entirely on the background image in CSS */}
//             </Col>
//           </Row>
//         </Container>
//       </div>
      
//       {/* Features Section */}
//       <div className="features-section py-5 bg-white">
//         <Container>
//           <Row className="text-center mb-5">
//             <Col>
//               <h2 className="section-title">Why Fly With Us?</h2>
//               <p className="text-muted text-uppercase fw-bold">The Avian Advantage</p>
//             </Col>
//           </Row>
//           <Row>
//             <Col md={4} className="mb-4">
//               <div className="feature-card p-4 text-center rounded shadow-sm h-100">
//                 <div className="feature-icon mb-3">💺</div>
//                 <h4>World-Class Comfort</h4>
//                 <p className="text-muted">Enjoy extra legroom, premium seating, and award-winning in-flight entertainment across all classes.</p>
//               </div>
//             </Col>
//             <Col md={4} className="mb-4">
//               <div className="feature-card p-4 text-center rounded shadow-sm h-100">
//                 <div className="feature-icon mb-3">🍽️</div>
//                 <h4>Gourmet Dining</h4>
//                 <p className="text-muted">Savor exquisite meals prepared by globally recognized chefs, curated specifically for altitude dining.</p>
//               </div>
//             </Col>
//             <Col md={4} className="mb-4">
//               <div className="feature-card p-4 text-center rounded shadow-sm h-100">
//                 <div className="feature-icon mb-3">🛡️</div>
//                 <h4>Unmatched Safety</h4>
//                 <p className="text-muted">Your safety is our priority. We maintain the youngest and most technologically advanced fleet in the industry.</p>
//               </div>
//             </Col>
//           </Row>
//         </Container>
//       </div>
      
//       <footer className="footer bg-dark text-white py-4 text-center">
//         <Container>
//             <p className="mb-0">&copy; 2026 Avian Airlines. All rights reserved.</p>
//         </Container>
//       </footer>
//     </div>
//   );
// };

// export default Home;

import { Button, Container, Row, Col } from "react-bootstrap";
import TopBar from "../components/TopBar/TopBar";
import "./Home.css";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-wrapper">
      <TopBar />
      
      {/* Hero Section */}
      <div className="home-hero">
        <div className="hero-overlay"></div>
        <Container className="hero-content">
          <Row className="align-items-center min-vh-100">
            <Col md={7} className="hero-text-col">
              <span className="hero-badge mb-3 d-inline-block">✈️ Premium Airline Experience</span>
              <h1 className="hero-title fw-bold text-white mb-4">
                Discover the World <br/> With Avian Airlines
              </h1>
              <p className="hero-subtitle text-light mb-5 fs-5 w-75">
                Experience unparalleled comfort and exceptional service to over 150 destinations worldwide. 
                Your journey begins the moment you book with us.
              </p>
              <div className="hero-actions">
                <Link to="/searchflights" className="btn btn-danger btn-lg rounded-pill px-5 py-3 fw-bold hero-btn shadow-lg me-3">
                  <span>Book Your Flight</span>
                  <i className="fas fa-plane-departure ms-2"></i>
                </Link>
                <Link to="/aboutus" className="btn btn-outline-light btn-lg rounded-pill px-5 py-3 fw-bold hero-btn-outline">
                  <i className="fas fa-info-circle me-2"></i>Learn More
                </Link>
              </div>
            </Col>
            <Col md={5} className="d-none d-md-block hero-plane-col">
              <div className="floating-plane">
                <i className="fas fa-plane fa-5x text-white opacity-80"></i>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Quick Booking Section */}
      <div className="quick-book-section py-5 bg-gradient-primary">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="section-title-white mb-3">Book in 3 Easy Steps</h2>
              <p className="lead text-white-50">Find, Book, Fly</p>
            </Col>
          </Row>
          <Row className="justify-content-center">
            <Col md={3} className="text-center mb-4">
              <div className="step-card">
                <div className="step-number">01</div>
                <i className="fas fa-search-location fa-3x mb-3 text-primary"></i>
                <h5>Search Flights</h5>
              </div>
            </Col>
            <Col md={3} className="text-center mb-4">
              <div className="step-card">
                <div className="step-number">02</div>
                <i className="fas fa-credit-card fa-3x mb-3 text-success"></i>
                <h5>Select & Pay</h5>
              </div>
            </Col>
            <Col md={3} className="text-center mb-4">
              <div className="step-card">
                <div className="step-number">03</div>
                <i className="fas fa-check-circle fa-3x mb-3 text-success"></i>
                <h5>Fly with Confidence</h5>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Features Section */}
      <div className="features-section py-5 bg-white">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="section-title">Why Fly With Us?</h2>
              <p className="text-muted text-uppercase fw-bold mb-4">The Avian Advantage</p>
            </Col>
          </Row>
          <Row>
            <Col md={4} className="mb-5">
              <div className="feature-card enhanced p-5 text-center rounded-4 shadow-lg h-100">
                <div className="feature-icon mb-4">💺</div>
                <h4 className="fw-bold mb-3">World-Class Comfort</h4>
                <p className="text-muted lead">Extra legroom, premium seating, and award-winning entertainment across all classes.</p>
              </div>
            </Col>
            <Col md={4} className="mb-5">
              <div className="feature-card enhanced p-5 text-center rounded-4 shadow-lg h-100">
                <div className="feature-icon mb-4">🍽️</div>
                <h4 className="fw-bold mb-3">Gourmet Dining</h4>
                <p className="text-muted lead">Exquisite meals by globally recognized chefs, curated for altitude dining.</p>
              </div>
            </Col>
            <Col md={4} className="mb-5">
              <div className="feature-card enhanced p-5 text-center rounded-4 shadow-lg h-100">
                <div className="feature-icon mb-4">🛡️</div>
                <h4 className="fw-bold mb-3">Unmatched Safety</h4>
                <p className="text-muted lead">Youngest fleet with cutting-edge technology for your peace of mind.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Destinations Preview */}
      <div className="destinations-section py-5 bg-light">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="section-title-dark mb-3">Popular Destinations</h2>
              <p className="text-muted">Fly to breathtaking destinations worldwide</p>
            </Col>
          </Row>
          <Row>
            <Col md={4} className="mb-4">
              <div className="destination-card h-100">
                <div className="destination-image paris-bg"></div>
                <div className="destination-content p-4">
                  <h5>Paris</h5>
                  <p className="text-muted mb-2">From ₹25,999</p>
                  <Link to="/searchflights" className="btn btn-outline-primary btn-sm">Book Now</Link>
                </div>
              </div>
            </Col>
            <Col md={4} className="mb-4">
              <div className="destination-card h-100">
                <div className="destination-image dubai-bg"></div>
                <div className="destination-content p-4">
                  <h5>Dubai</h5>
                  <p className="text-muted mb-2">From ₹18,499</p>
                  <Link to="/searchflights" className="btn btn-outline-primary btn-sm">Book Now</Link>
                </div>
              </div>
            </Col>
            <Col md={4} className="mb-4">
              <div className="destination-card h-100">
                <div className="destination-image tokyo-bg"></div>
                <div className="destination-content p-4">
                  <h5>Tokyo</h5>
                  <p className="text-muted mb-2">From ₹42,999</p>
                  <Link to="/searchflights" className="btn btn-outline-primary btn-sm">Book Now</Link>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Stats Section */}
      <div className="stats-section py-5 bg-gradient-dark">
        <Container>
          <Row className="text-center text-white">
            <Col md={3} className="mb-4">
              <div className="stat-item">
                <h3 className="stat-number" data-target="150">0</h3>
                <p className="mb-0">Destinations</p>
              </div>
            </Col>
            <Col md={3} className="mb-4">
              <div className="stat-item">
                <h3 className="stat-number" data-target="500">0</h3>
                <p className="mb-0">Daily Flights</p>
              </div>
            </Col>
            <Col md={3} className="mb-4">
              <div className="stat-item">
                <h3 className="stat-number" data-target="99">0</h3>
                <p className="mb-0">% Safety Record</p>
              </div>
            </Col>
            <Col md={3} className="mb-4">
              <div className="stat-item">
                <h3 className="stat-number" data-target="1M">0</h3>
                <p className="mb-0">Happy Travelers</p>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      <footer className="footer bg-dark text-white py-5">
        <Container>
          <Row>
            <Col md={6}>
              <h5>🛫 Avian Airlines</h5>
              <p className="text-muted">Fly with the best. Experience excellence in every journey.</p>
            </Col>
            <Col md={6} className="text-md-end">
              <p className="mb-0">&copy; 2026 Avian Airlines. All rights reserved. | Bengaluru, India</p>
            </Col>
          </Row>
        </Container>
      </footer>
    </div>
  );
};

export default Home;
