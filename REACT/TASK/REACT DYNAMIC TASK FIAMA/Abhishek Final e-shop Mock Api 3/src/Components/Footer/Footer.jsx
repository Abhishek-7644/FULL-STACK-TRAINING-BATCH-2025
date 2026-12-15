import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

import {
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaCcVisa,
  FaCcPaypal,
  FaCcMastercard,
  FaCcAmex,
  FaCcDiscover,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Container className="fiama-footer-container">
        <Row className="fiama-footer-main">

          {/* MY ACCOUNT */}
          <Col lg={2} md={3} sm={6} xs={6}>
            <div className="footer-column">
              <h5>My Account</h5>
              <Link to="/account">My account</Link>
              <Link to="/checkout">Checkout</Link>
              <Link to="/contact">Contact us</Link>
              <Link to="/cart">Shopping Cart</Link>
              <Link to="/wishlist">Wishlist</Link>
            </div>
          </Col>

          {/* QUICK LINKS */}
          <Col lg={2} md={3} sm={6} xs={6}>
            <div className="footer-column">
              <h5>Quick Links</h5>
              <Link to="/shop">Store Location</Link>
              <Link to="/account">Orders Tracking</Link>
              <Link to="/shop">Size Guide</Link>
              <Link to="/account">My account</Link>
              <Link to="/contact">FAQs</Link>
            </div>
          </Col>

          {/* INFORMATION */}
          <Col lg={2} md={3} sm={6} xs={6}>
            <div className="footer-column">
              <h5>Information</h5>
              <Link to="/about">Privacy Page</Link>
              <Link to="/about">About us</Link>
              <Link to="/contact">Careers</Link>
              <Link to="/contact">Delivery Information</Link>
              <Link to="/about">Term &amp; Conditions</Link>
            </div>
          </Col>

          {/* CUSTOMER SERVICE */}
          <Col lg={2} md={3} sm={6} xs={6}>
            <div className="footer-column">
              <h5>Customer Service</h5>
              <Link to="/contact">Shipping Policy</Link>
              <Link to="/contact">Help &amp; Contact Us</Link>
              <Link to="/contact">Returns &amp; Refunds</Link>
              <Link to="/shop">Online Stores</Link>
              <Link to="/about">Terms and Conditions</Link>
            </div>
          </Col>

          {/* ABOUT OUR SHOP */}
          <Col lg={4} md={12}>
            <div className="footer-column footer-about">
              <h5>About Our Shop</h5>

              <p>
                Discover everyday essentials, smart electronics and useful
                products for modern living. Shop quality products with
                confidence and convenience.
              </p>

              <ul className="footer-contact-list">
                <li>
                  <FaMapMarkerAlt />
                  <span>Brooklyn, New York, United States</span>
                </li>

                <li>
                  <FaPhoneAlt />
                  <a href="tel:+0123456789">+0123-456789</a>
                </li>

                <li>
                  <FaEnvelope />
                  <a href="mailto:example@example.com">
                    example@example.com
                  </a>
                </li>
              </ul>

              {/* PAYMENT METHODS */}
              <div className="footer-payment-methods">
                <FaCcVisa />
                <FaCcPaypal />
                <FaCcMastercard />
                <FaCcAmex />
                <FaCcDiscover />
              </div>
            </div>
          </Col>

        </Row>

        {/* FOOTER BOTTOM */}
        <div className="footer-bottom">
          <div className="footer-copyright">
            © {new Date().getFullYear()} - JUST FOR YOU
          </div>

          <div className="footer-social-links">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
            >
              <FaTwitter />
            </a>

            <a
              href="https://www.pinterest.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Pinterest"
            >
              <FaPinterestP />
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
          </div>
        </div>

      </Container>
    </footer>
  );
}
