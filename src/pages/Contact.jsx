// src/pages/Contact.jsx
import React from 'react';
import ContactForm from '../components/ContactForm';

const Contact = () => {
  return (
    <div className="contact-page">
      <h1>Contact Me</h1>
      <p>Feel free to reach out using the form below.</p>
      <ContactForm />
    </div>
  );
};

export default Contact;