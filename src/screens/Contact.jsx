import React from 'react';

const Contact = () => (
  <div className="contact-container">
    <div className="contact-layout">
      <section className="contact-intro">
        <p className="contact-eyebrow">Personalised string art · handmade in India</p>
        <h1>Let’s make it <em>personal.</em></h1>
        <p>
          Have a gift, occasion, or name in mind? Tell us a little about it
          and we’ll help you shape it into a keepsake.
        </p>
        <div className="contact-response">
          <span>Response time</span>
          <strong>Usually within 1–2 business days</strong>
        </div>
      </section>

      <section className="contact-card" aria-labelledby="contact-card-title">
        <p className="contact-card-eyebrow">Get in touch</p>
        <h2 id="contact-card-title">Start a conversation</h2>

        <div className="contact-methods">
          <a className="contact-method" href="mailto:Stringartksp16@gmail.com">
            <span>Email</span>
            <strong>Stringartksp16@gmail.com</strong>
          </a>
          <a className="contact-method" href="tel:8019824995">
            <span>Call or WhatsApp</span>
            <strong>8019824995</strong>
          </a>
          <a
            className="contact-method"
            href="https://instagram.com/kawaiiarts_16"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Instagram</span>
            <strong>@kawaiiarts_16 <span aria-hidden="true">↗</span></strong>
          </a>
        </div>

        <a
          className="contact-whatsapp"
          href="https://wa.me/918019824995?text=Hi%2C%20I%20would%20like%20to%20ask%20about%20a%20custom%20string%20art%20piece."
          target="_blank"
          rel="noopener noreferrer"
        >
          Start a WhatsApp chat <span aria-hidden="true">↗</span>
        </a>
      </section>
    </div>
  </div>
);

export default Contact;
