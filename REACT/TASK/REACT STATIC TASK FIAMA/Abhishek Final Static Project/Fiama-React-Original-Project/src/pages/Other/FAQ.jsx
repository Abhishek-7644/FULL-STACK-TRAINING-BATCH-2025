
import { useState } from 'react';
import { fiamaImages } from '../../data/fiamaImages';
import { Accordion } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import {
  FiPhone,
  FiPlay,
  FiPlus,
  FiMinus,
  FiYoutube,
} from 'react-icons/fi';

import BrandLogoSection from '../../components/Common/BrandLogoSection';


const faqQuestions = [
  'How to buy a product?',
  'How can i make refund from your website?',
  'I am a new user. How should I start?',
  'Returns and refunds',
  'Are my details secured?',
  'Sale code is not working',
  'How do I make payment by my credit card',
];

const categories = [
  'Clothing', 'Bags', 'Shoes', 'Jewelry', 'Accessories',
  'Food / Drink Store', 'Gift Store', 'Accessories', 'Watch',
  'Uncategorized', 'Other',
];

const tags = [
  'Popular', 'desgin', 'ux', 'usability', 'develop', 'icon',
  'Car', 'Service', 'Repairs', 'Auto Parts', 'Oil', 'Dealer',
  'Oil Change', 'Body Color',
];

const colors = ['theme', 'green-2', 'blue-2', 'white', 'red', 'yellow'];

const answerText =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Scelerisque eleifend donec pretium vulputate sapien nec sagittis. Proin libero nunc consequat interdum. Condimentum lacinia quis vel eros donec ac. Mauris sit amet massa vitae tortor. Quisque id diam vel quam elementum pulvinar. Gravida in fermentum et sollicitudin ac orci phasellus. Facilisis gravida neque convallis a cras semper. Non arcu risus quis varius quam quisque id.';

function FAQSidebar() {
  return (
    <aside className="sidebar-area ltn__right-sidebar">
      <div className="widget ltn__menu-widget mb-4">
        <h4 className="ltn__widget-title">categories</h4>
        <ul>
          {categories.map((category, index) => (
            <li key={`${category}-${index}`}>
              <a
                href="#faq-questions"
                onClick={() =>
                  document
                    .getElementById('faq-questions')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
              >
                {category}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="widget ltn__color-widget mb-4">
        <h4 className="ltn__widget-title">Color</h4>
        <ul>
          {colors.map((color) => (
            <li className={color} key={color}>
              <a
                href="#faq-colors"
                aria-label={`${color} color`}
                onClick={(event) => event.preventDefault()}
              />
            </li>
          ))}
        </ul>
      </div>

      <div className="widget ltn__tagcloud-widget">
        <h4 className="ltn__widget-title">Tags</h4>
        <ul>
          {tags.map((tag, index) => (
            <li key={`${tag}-${index}`}>
              <a
                href="#faq-tags"
                onClick={(event) => event.preventDefault()}
              >
                {tag}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

export default function FAQ() {
  const [activeKey, setActiveKey] = useState(null);

  return (
    <main>
      {/* Breadcrumb */}
      <div className="ltn__breadcrumb-area text-left bg-overlay-white-30 bg-image">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="ltn__breadcrumb-inner">
                <h1 className="page-title">FAQ</h1>

                <div className="ltn__breadcrumb-list">
                  <ul>
                    <li><Link to="/">Home</Link></li>
                    <li>FAQ</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="ltn__faq-area mb-5 mb-lg-80">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div
                className="ltn__faq-inner ltn__faq-inner-2"
                id="faq-questions"
              >
                <Accordion
                  activeKey={activeKey}
                  onSelect={(key) => setActiveKey(key)}
                >
                  {faqQuestions.map((question, index) => {
                    const eventKey = String(index);
                    const isOpen = activeKey === eventKey;

                    return (
                      <Accordion.Item
                        eventKey={eventKey}
                        key={question}
                        className="card fiama-faq-item"
                      >
                        <Accordion.Header>
                          <span className="fiama-faq-question">
                            {question}
                          </span>

                          <span className="fiama-faq-toggle-icon">
                            {isOpen ? <FiMinus /> : <FiPlus />}
                          </span>
                        </Accordion.Header>

                        <Accordion.Body>
                          {/* YouTube link in second question */}
                          {index === 1 && (
                            <div className="fiama-faq-youtube mb-3">
                              <a
                                href="https://www.youtube.com/results?search_query=flower+shop+refund+and+return+policy"
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <FiYoutube />
                                <span>Watch our YouTube video</span>
                              </a>
                            </div>
                          )}

                          {/* Video thumbnail */}
                          {index === 1 && (
                            <div
                              className="ltn__video-img alignleft d-flex align-items-center justify-content-center mb-3"
                              style={{
                                width: '220px',
                                maxWidth: '100%',
                                aspectRatio: '4 / 3',
                                backgroundImage: `linear-gradient(rgba(0,0,0,.3), rgba(0,0,0,.3)), url(${fiamaImages.backgrounds[2]})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                              }}
                            >
                              <span className="text-white d-flex align-items-center gap-2">
                                <FiPlay /> Watch our flower story
                              </span>
                            </div>
                          )}

                          <p>{answerText}</p>
                        </Accordion.Body>
                      </Accordion.Item>
                    );
                  })}
                </Accordion>

                {/* Support */}
                <div className="need-support text-center mt-5 mt-lg-100">
                  <h4>Still need help? Reach out to support 24/7:</h4>

                  <div className="btn-wrapper mb-4 mb-lg-30">
                    <Link to="/contact" className="theme-btn-1 btn">
                      Contact Us
                    </Link>
                  </div>

                  <h4>
                    <FiPhone aria-hidden="true" /> +0123-456-789
                  </h4>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="col-lg-4">
              <FAQSidebar />
            </div>
          </div>
        </div>
      </section>

      {/* Common Fiama brand logo section */}
      <BrandLogoSection />
    </main>
  );
}
