import { Container, Row, Col } from "react-bootstrap";
import TopBar from "../components/TopBar/TopBar";
import "./AboutUs.css";

const AboutUs = () => {
  return (
    <div className="about-body">
      <Container>
        <TopBar />
        <Row className="mt-5">
          <Col lg={12} className="text-center mb-5">
            <h1 className="about-title">Experience the World with Avian Airlines</h1>
            <p className="about-subtitle mt-3">Redefining luxury travel since 1995</p>
          </Col>
        </Row>
        
        <Row className="about-content mt-4 align-items-center">
            <Col md={6}>
                <div className="about-text-box p-4 shadow-sm rounded bg-white">
                    <h3 className="mb-3 text-primary">Our Mission</h3>
                    <p className="text-muted">
                        At Avian Airlines, our mission is to provide an unparalleled travel experience
                        that seamlessly connects people, cultures, and businesses across the globe. 
                        We strive for excellence in safety, comfort, and customer service.
                    </p>
                </div>
            </Col>
            <Col md={6} className="mt-4 mt-md-0">
                 <div className="about-text-box p-4 shadow-sm rounded bg-white">
                    <h3 className="mb-3 text-danger">Our Vision</h3>
                    <p className="text-muted">
                        To be the world's most trusted and innovative airline, leading the industry
                        in sustainable aviation practices while consistently exceeding passenger
                        expectations at every stage of their journey.
                    </p>
                </div>
            </Col>
        </Row>
        
        <Row className="mt-5">
            <Col className="text-center">
                <div className="stats-container d-flex justify-content-around p-4 rounded shadow bg-white flex-wrap">
                    <div className="stat-item m-3">
                        <h2 className="text-danger fw-bold">150+</h2>
                        <span className="text-muted text-uppercase fw-bold">Destinations</span>
                    </div>
                    <div className="stat-item m-3">
                        <h2 className="text-danger fw-bold">50M+</h2>
                        <span className="text-muted text-uppercase fw-bold">Happy Passengers</span>
                    </div>
                    <div className="stat-item m-3">
                        <h2 className="text-danger fw-bold">200+</h2>
                        <span className="text-muted text-uppercase fw-bold">Modern Fleet</span>
                    </div>
                </div>
            </Col>
        </Row>

      </Container>
    </div>
  );
};

export default AboutUs;
