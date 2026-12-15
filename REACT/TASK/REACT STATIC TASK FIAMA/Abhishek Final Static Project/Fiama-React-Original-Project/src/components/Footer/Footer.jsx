import { Link } from 'react-router-dom';
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiFacebook,
  FiTwitter,
  FiInstagram,
} from 'react-icons/fi';
import { FaPinterestP } from 'react-icons/fa';
const footerGroups = [
  {
    title: 'My Accoout',
    links: [
      ['My account', '/account'],
      ['Checkout', '/checkout'],
      ['Contact us', '/contact'],
      ['Shopping Cart', '/cart'],
      ['Wishlist', '/wishlist'],
    ],
  },
  {
    title: 'Quick Links',
    links: [
      ['Store Location', '/locations'],
      ['Orders Tracking', '/order-tracking'],
      ['Size Guide', '/product-details'],
      ['My account', '/account'],
      ['FAQs', '/faq'],
    ],
  },
  {
    title: 'Information',
    links: [
      ['Privacy Page', '/contact'],
      ['About us', '/about'],
      ['Careers', '/contact'],
      ['Delivery Inforamtion', '/faq'],
      ['Term & Conditions', '/contact'],
    ],
  },
  {
    title: 'Customer Service',
    links: [
      ['Shipping Policy', '/product-details'],
      ['Help & Contact Us', '/contact'],
      ['Returns & Refunds', '/account'],
      ['Online Stores', '/shop'],
      ['Terms and Conditions', '/contact'],
    ],
  },
];
export default function Footer() {
  return (
    <footer className="ltn__footer-area">
      <div className="footer-top-area section-bg-5">
        <div className="container">
          <div className="row">
            {footerGroups.map((group) => (
              <div
                className="col-xl-2 col-md-6 col-sm-6 col-12"
                key={group.title}
              >
                <div className="footer-widget footer-menu-widget clearfix">
                  <h4 className="footer-title">{group.title}</h4>
                  <div className="footer-menu">
                    <ul>
                      {group.links.map(([label, path], index) => (
                        <li key={`${label}-${index}`}>
                          <Link to={path}>{label}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
            <div className="col-xl-4 col-md-6 col-sm-6 col-12">
              <div className="footer-widget footer-about-widget">
                <h4 className="footer-title">About Our Shop</h4>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit,
                  sed do eiusmo incididunt ut labore et dolore
                </p>
                <div className="footer-address">
                  <ul>
                    <li>
                      <div className="footer-address-icon">
                        <FiMapPin aria-hidden="true" />
                      </div>
                      <div className="footer-address-info">
                        <p>Brooklyn, New York, United States</p>
                      </div>
                    </li>
                    <li>
                      <div className="footer-address-icon">
                        <FiPhone aria-hidden="true" />
                      </div>
                      <div className="footer-address-info">
                        <p>
                          <a href="tel:+0123-456789">+0123-456789</a>
                        </p>
                      </div>
                    </li>
                    <li>
                      <div className="footer-address-icon">
                        <FiMail aria-hidden="true" />
                      </div>
                      <div className="footer-address-info">
                        <p>
                          <a href="mailto:example@example.com">
                            example@example.com
                          </a>
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="footer-payment-img">
                  <div
                    className="bg-light border"
                    style={{ width: '180px', height: '40px' }}
                    aria-label="Payment image placeholder"
                    role="img"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="ltn__copyright-area ltn__copyright-2 section-bg-5">
        <div className="container ltn__border-top-2">
          <div className="row">
            <div className="col-md-6 col-12">
              <div className="footer-copyright-left">
                <div className="ltn__copyright-design clearfix">
                  <p>&copy; {new Date().getFullYear()} - Just For You</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-12 align-self-center">
              <div className="footer-copyright-right text-end">
                <div className="ltn__social-media">
                  <ul>
                    <li>
                      <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
                        <FiFacebook />
                      </a>
                    </li>
                    <li>
                      <a href="https://twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter">
                        <FiTwitter />
                      </a>
                    </li>
                    <li>
                      <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer" aria-label="Pinterest">
                        <FaPinterestP />
                      </a>
                    </li>
                    <li>
                      <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
                        <FiInstagram />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
