import Link from 'next/link';

const Footer = () => (
  <footer className="footer">
    <div className="footer-container">
      <div className="footer-main">
        <div className="footer-brand-section">
          <Link className="footer-logo" href="/" aria-label="Kawaiiarts home">
            <img
              src="/kawaiiarts logo.jpg"
              alt=""
              width="52"
              height="52"
              className="footer-logo-img"
            />
            <span className="footer-brand-text">
              <span className="footer-brand-name">Kawaiiarts</span>
              <span className="footer-tagline">String art, made personal.</span>
            </span>
          </Link>
          <p className="footer-location">Thoughtfully handmade in India.</p>
        </div>

        <div className="footer-navigation">
          <h2 className="footer-section-title">Explore</h2>
          <nav aria-label="Footer navigation">
            <ul className="footer-nav-list">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/gallery">Gallery</Link></li>
              <li><Link href="/shop">Shop</Link></li>
              <li><Link href="/blog">Blog</Link></li>
            </ul>
          </nav>
        </div>

        <div className="footer-contact">
          <h2 className="footer-section-title">Have a piece in mind?</h2>
          <p>Share the person or moment you have in mind. We can make it yours.</p>
          <Link className="footer-contact-link" href="/contact">
            Start a custom order <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copyright">
          &copy; {new Date().getFullYear()} Kawaiiarts. All rights reserved.
        </p>
        <p className="footer-credit">
          Designed &amp; developed by <span>Hariprasad Chinimilli</span>
        </p>
        <div className="footer-social-links" aria-label="Contact and social links">
          <a
            href="https://www.linkedin.com/in/haripch/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="LinkedIn"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M19 0H5a5 5 0 0 0-5 5v14a5 5 0 0 0 5 5h14a5 5 0 0 0 5-5V5a5 5 0 0 0-5-5ZM7 19H4V9h3v10ZM5.5 7.7a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6ZM20 19h-3v-5c0-3-4-2.8-4 0v5h-3V9h3v1.6c1.4-2.6 7-2.8 7 2.5V19Z" />
            </svg>
            LinkedIn
          </a>
          <a href="mailto:hariprasadchinimilli18@gmail.com" className="footer-social-link">
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M2 4h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm10 8L2 6v12h20V6l-10 6Zm0-2 8-4H4l8 4Z" />
            </svg>
            Email
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
