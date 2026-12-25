import React, { useState } from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { meta } from "../../content_option";
import { Container, Row, Col, Alert } from "react-bootstrap";
import { contactConfig } from "../../content_option";

// The form opens the visitor's mail app with the message ready to send.
// No backend and no EmailJS keys are needed.
const mailtoLink = ({ name, email, message }) => {
  const subject = encodeURIComponent(`Hello from ${name || "your website"}`);
  const body = encodeURIComponent(`${message || ""}\n\n— ${name || "Visitor"}${email ? ` (${email})` : ""}`);
  return `mailto:${contactConfig.YOUR_EMAIL}?subject=${subject}&body=${body}`;
};

export const ContactUs = () => {
  const [formData, setFormdata] = useState({
    email: "",
    name: "",
    message: "",
    show: false,
    alertmessage: "",
    variant: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.message.trim()) {
      setFormdata({ ...formData, show: true, variant: "danger", alertmessage: "Add your name and a message first." });
      return;
    }
    window.location.href = mailtoLink(formData);
    setFormdata({
      ...formData,
      show: true,
      variant: "success",
      alertmessage: "Your mail app should open with the message ready to send. If nothing happens, email me directly at the address on the left.",
    });
  };

  const handleChange = (e) => {
    setFormdata({ ...formData, [e.target.name]: e.target.value });
  };

  const inputCls = "form-control rounded-0";
  const labelCls = "form-label text-muted small text-uppercase";

  return (
    <HelmetProvider>
      <Container>
        <Helmet>
          <meta charSet="utf-8" />
          <title>{meta.title} | Contact</title>
          <meta name="description" content={meta.description} />
        </Helmet>
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <h1 className="display-4 mb-4">Get in touch</h1>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>
        <Row className="sec_sp">
          <Col lg="12">
            <Alert
              variant={formData.variant}
              className={`rounded-0 co_alert ${formData.show ? "d-block" : "d-none"}`}
              onClose={() => setFormdata({ ...formData, show: false })}
              dismissible
            >
              <p className="my-0">{formData.alertmessage}</p>
            </Alert>
          </Col>
          <Col lg="5" className="mb-5">
            <h3 className="color_sec py-4">Contact details</h3>
            <address>
              <strong>Email:</strong>{" "}
              <a href={`mailto:${contactConfig.YOUR_EMAIL}`}>{contactConfig.YOUR_EMAIL}</a>
              <br />
              <br />
              {contactConfig.hasOwnProperty("YOUR_FONE") ? (
                <p>
                  <strong>Phone:</strong> {contactConfig.YOUR_FONE}
                </p>
              ) : (
                ""
              )}
            </address>
            <p>
              Prefer email? Write to me directly, or use the form and your mail app will open with the message ready to send.
            </p>
          </Col>
          <Col lg="7" className="d-flex align-items-center">
            <form onSubmit={handleSubmit} className="contact__form w-100">
              <Row>
                <Col lg="6" className="form-group mb-3">
                  <label className={labelCls} htmlFor="name">Name</label>
                  <input
                    className={inputCls}
                    id="name"
                    name="name"
                    placeholder="Your name"
                    type="text"
                    value={formData.name}
                    required
                    onChange={handleChange}
                  />
                </Col>
                <Col lg="6" className="form-group mb-3">
                  <label className={labelCls} htmlFor="email">Email</label>
                  <input
                    className={inputCls}
                    id="email"
                    name="email"
                    placeholder="you@example.com"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </Col>
              </Row>
              <div className="form-group mb-3">
                <label className={labelCls} htmlFor="message">Message</label>
                <textarea
                  className={inputCls}
                  id="message"
                  name="message"
                  placeholder="Tell me about the role, project or idea."
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <button className="btn ac_btn" type="submit">
                Send message
              </button>
            </form>
          </Col>
        </Row>
      </Container>
    </HelmetProvider>
  );
};
