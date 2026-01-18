'use client';

import React, { useState } from "react";
import { db } from "../firebase"; 
import { collection, addDoc } from "firebase/firestore"; 

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [alertType, setAlertType] = useState("");

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setAlertMessage(""); // Clear previous alerts

    try {
      // Standard Firestore v9+ syntax
      await addDoc(collection(db, "contacts"), {
        ...formData,
        timestamp: new Date() // Useful to sort messages later
      });

      setAlertMessage("Message sent successfully! We will get back to you soon.");
      setAlertType("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Error sending message:", error);
      setAlertMessage("An error occurred while sending the message. Please try again.");
      setAlertType("danger");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        {/* Contact Details Column */}
        <div className="col-md-6 text-center text-md-start mb-5 mb-md-0">
          <h2 className="mb-3 text-secondary fw-bold">We'd Love to Hear from You</h2>
          <p className="lead mb-4 text-muted">
            Whether you have questions about our training, need consultancy, 
            or need assistance with our services, we're here to help.
          </p>
          
          <div className="d-flex flex-column gap-3">
            <div className="d-flex align-items-center justify-content-center justify-content-md-start">
                <i className="fas fa-map-marker-alt text-success me-3 fa-lg" style={{ width: "20px" }}></i>
                <span>Ruprani House 4th Floor, Moktar Daddar St. & Vision Plaza</span>
            </div>
            
            <div className="d-flex align-items-center justify-content-center justify-content-md-start">
                <i className="fas fa-phone text-success me-3 fa-lg" style={{ width: "20px" }}></i>
                <span>0726346929 / 0722451844</span>
            </div>
            
            <div className="d-flex align-items-center justify-content-center justify-content-md-start">
                <i className="fas fa-envelope text-success me-3 fa-lg" style={{ width: "20px" }}></i>
                <span>info@pmakkenya.co.ke</span>
            </div>
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="col-md-6">
          <div className="p-4 bg-light rounded shadow-sm">
            <h3 className="mb-4 text-secondary fw-bold text-center text-md-start">
              Send us a Message
            </h3>

            {alertMessage && (
              <div
                className={`alert alert-${alertType} alert-dismissible fade show`}
                role="alert"
              >
                {alertMessage}
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setAlertMessage("")}
                  aria-label="Close"
                ></button>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label text-muted small fw-bold">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="mb-3">
                <label htmlFor="email" className="form-label text-muted small fw-bold">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  name="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="mb-3">
                <label htmlFor="message" className="form-label text-muted small fw-bold">Message</label>
                <textarea
                  name="message"
                  id="message"
                  className="form-control"
                  placeholder="How can we help you?"
                  rows="5"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="btn btn-success w-100 text-white fw-bold py-2 shadow-sm"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                    <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Sending...
                    </>
                ) : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;