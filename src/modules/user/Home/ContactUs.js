import { Container, Row, Col, Form, Button } from "react-bootstrap";
import TopBar from "../components/TopBar/TopBar";
import "./ContactUs.css";
import { useState } from "react";

const ContactUs = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if(formData.name && formData.email && formData.message) {
        setSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <div className="contact-body">
      <Container>
        <TopBar />
        <Row className="mt-5 justify-content-center">
          <Col md={8} lg={6}>
            <div className="contact-card p-5 shadow-lg rounded">
              <h2 className="text-center mb-4 contact-title">Get In Touch</h2>
              <p className="text-center text-muted mb-4">We are here to assist you with your travel plans 24/7.</p>
              {submitted && <div className="alert alert-success mt-3">Message sent successfully! We will get back to you soon.</div>}
              
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-bold">Your Name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter full name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                    className="contact-input"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="fw-bold">Email address</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                    className="contact-input"
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold">Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    placeholder="How can we help?"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                    className="contact-input"
                  />
                </Form.Group>

                <Button variant="danger" type="submit" className="w-100 contact-btn py-2 fw-bold">
                  Send Message
                </Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default ContactUs;
