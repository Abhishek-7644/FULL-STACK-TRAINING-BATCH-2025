import { fiamaImages } from '../../data/fiamaImages';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Row, Col, Button, Modal } from 'react-bootstrap';
import {
  FiSearch,
  FiFileText,
  FiYoutube,
  FiMapPin,
  FiVideo,
} from 'react-icons/fi';
import { FaVimeoV } from 'react-icons/fa';
import BrandLogoCarousel from '../../components/Common/BrandLogoCarousel';

const portfolioItems = [
  {
    id: 1,
    title: 'Portfolio Link',
    category: 'yellow',
    icon: 'search',
    type: 'link',
    description: 'Explore our beautiful floral portfolio collection.',
  },
  {
    id: 2,
    title: 'Inline Description',
    category: 'red',
    icon: 'file',
    type: 'description',
    description:
      'A creative floral design collection inspired by nature, beautiful colours and elegant flower arrangements. Our team creates unique floral decorations for every special occasion.',
  },
  {
    id: 3,
    title: 'Youtube Video',
    category: 'white',
    icon: 'youtube',
    type: 'youtube',
    description: 'Watch floral decoration and flower arrangement videos.',
  },
  {
    id: 4,
    title: 'Vimeo Video',
    category: 'yellow',
    icon: 'vimeo',
    type: 'vimeo',
    description: 'Explore our creative floral presentation on Vimeo.',
  },
  {
    id: 5,
    title: 'HTML5 Video',
    category: 'red',
    icon: 'video',
    type: 'video',
    description: 'Watch our floral project video.',
    video: '/assets/media/portfolio-video.mp4',
  },
  {
    id: 6,
    title: 'Google Map',
    category: 'white',
    icon: 'map',
    type: 'map',
    description: 'Explore the project location on Google Maps.',
  },
  {
    id: 7,
    title: 'Image Caption',
    category: 'yellow',
    icon: 'file',
    type: 'caption',
    description:
      'A beautiful floral arrangement designed with fresh flowers and natural colours.',
  },
  {
    id: 8,
    title: 'Not Found',
    category: 'red',
    icon: 'search',
    type: 'notfound',
    description: 'This portfolio item is not available.',
  },
  {
    id: 9,
    title: 'Portfolio Link',
    category: 'white',
    icon: 'search',
    type: 'link',
    description: 'View our floral portfolio project.',
  },
  {
    id: 10,
    title: 'Portfolio Link',
    category: 'yellow',
    icon: 'search',
    type: 'link',
    description: 'View our floral portfolio project.',
  },
  {
    id: 11,
    title: 'Portfolio Link',
    category: 'red',
    icon: 'search',
    type: 'link',
    description: 'View our floral portfolio project.',
  },
  {
    id: 12,
    title: 'Portfolio Link',
    category: 'white',
    icon: 'search',
    type: 'link',
    description: 'View our floral portfolio project.',
  },
];

const filters = [
  { label: 'All', value: 'all' },
  { label: 'White', value: 'white' },
  { label: 'Red', value: 'red' },
  { label: 'Yellow', value: 'yellow' },
];

const iconMap = {
  search: <FiSearch />,
  file: <FiFileText />,
  youtube: <FiYoutube />,
  vimeo: <FaVimeoV />,
  video: <FiVideo />,
  map: <FiMapPin />,
};

export default function Portfolio() {
  const navigate = useNavigate();

  const [activeFilter, setActiveFilter] = useState('all');
  const [visibleCount, setVisibleCount] = useState(8);
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems = portfolioItems.filter(
    (item) => activeFilter === 'all' || item.category === activeFilter
  );

  const visibleItems = filteredItems.slice(0, visibleCount);

  const handlePortfolioClick = (item) => {
    switch (item.type) {
      case 'link':
        navigate('/portfolio-details');
        break;

      case 'description':
      case 'caption':
      case 'video':
        setSelectedItem(item);
        break;

      case 'youtube':
        window.open(
          `https://www.youtube.com/results?search_query=${encodeURIComponent(
            'flower arrangement decoration'
          )}`,
          '_blank',
          'noopener,noreferrer'
        );
        break;

      case 'vimeo':
        window.open(
          'https://vimeo.com/search?q=flower%20arrangement',
          '_blank',
          'noopener,noreferrer'
        );
        break;

      case 'map':
        window.open(
          'https://www.google.com/maps/search/?api=1&query=flower+shop',
          '_blank',
          'noopener,noreferrer'
        );
        break;

      case 'notfound':
        navigate('/404');
        break;

      default:
        break;
    }
  };

  return (
    <main className="fiama-portfolio-page">
      {/* PAGE BREADCRUMB */}
      <div className="bg-light text-center py-5 mb-5">
        <div className="container">
          <h1 className="h2 mb-2">Portfolio</h1>

          <div className="small">
            <Link to="/" className="text-decoration-none">
              Home
            </Link>
            <span className="mx-2">/</span>
            Portfolio
          </div>
        </div>
      </div>

      {/* PORTFOLIO GRID */}
      <section className="container pb-5">
        {/* FILTER BUTTONS */}
        <div className="d-flex flex-wrap justify-content-center gap-3 text-uppercase mb-5">
          {filters.map((filter) => (
            <Button
              key={filter.value}
              variant={
                activeFilter === filter.value
                  ? 'dark'
                  : 'outline-secondary'
              }
              onClick={() => {
                setActiveFilter(filter.value);
                setVisibleCount(8);
              }}
            >
              {filter.label}
            </Button>
          ))}
        </div>

        {/* PORTFOLIO ITEMS */}
        <Row className="g-4">
          {visibleItems.map((item) => {
            const image =
              fiamaImages.blog[
                (item.id - 1) % fiamaImages.blog.length
              ];

            return (
              <Col key={item.id} xs={12} sm={6} lg={3}>
                <article className="fiama-portfolio-card h-100">
                  <div className="fiama-portfolio-media">
                    <div className="ratio ratio-1x1 overflow-hidden rounded">
                      <img
                        src={image}
                        alt={item.title}
                        className="w-100 h-100"
                        loading="lazy"
                      />

                      <button
                        type="button"
                        className="fiama-portfolio-overlay"
                        onClick={() => handlePortfolioClick(item)}
                        aria-label={`Open ${item.title}`}
                      >
                        <span className="fiama-portfolio-overlay-icon">
                          {iconMap[item.icon]}
                        </span>

                        <h3>{item.title}</h3>

                        <p>
                          Flower &amp; garden creative collection
                        </p>

                        <span className="fiama-portfolio-view-link">
                          VIEW DETAILS
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="text-center pt-3">
                    <h2 className="h5 mb-1">
                      <button
                        type="button"
                        className="fiama-portfolio-title-button"
                        onClick={() => handlePortfolioClick(item)}
                      >
                        {item.title}
                      </button>
                    </h2>

                    <p className="small text-muted mb-0">
                      Web Design &amp; Development
                    </p>
                  </div>
                </article>
              </Col>
            );
          })}
        </Row>

        {/* LOAD MORE */}
        {visibleItems.length < filteredItems.length && (
          <div className="text-center mt-5">
            <Button
              variant="outline-dark"
              onClick={() => setVisibleCount((count) => count + 4)}
            >
              LOAD MORE +
            </Button>
          </div>
        )}

        {/* ADDITIONAL CONTENT */}
        <div className="bg-light rounded p-4 p-md-5 mt-5">
          <h3 className="h4 mb-3">
            This content comes from a hidden element on that page
          </h3>

          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Etiam quis mi eu elit tempor facilisis id et neque. Nulla
            sit amet sem sapien. Vestibulum imperdiet porta ante ac
            ornare. Nulla et lorem eu nibh adipiscing ultricies nec
            at lacus. Cras laoreet ultricies sem, at blandit mi
            eleifend aliquam. Nunc enim ipsum, vehicula non pretium
            varius, cursus ac tortor.
          </p>

          <p className="mb-0">
            Vivamus fringilla congue laoreet. Quisque ultrices
            sodales orci, quis rhoncus justo auctor in. Phasellus
            dui eros, bibendum eu feugiat ornare, faucibus eu mi.
            Nunc aliquet tempus sem, id aliquam diam varius ac.
            Maecenas nisl nunc, molestie vitae eleifend vel.
          </p>
        </div>
      </section>

      {/* INLINE DESCRIPTION / VIDEO / CAPTION MODAL */}
      <Modal
        show={!!selectedItem}
        onHide={() => setSelectedItem(null)}
        centered
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>{selectedItem?.title}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {selectedItem && (
            <>
              {selectedItem.type === 'video' && (
                <video
                  controls
                  className="w-100 rounded mb-3"
                  src={selectedItem.video}
                >
                  Your browser does not support video playback.
                </video>
              )}

              {selectedItem.type === 'caption' && (
                <img
                  src={
                    fiamaImages.blog[
                      (selectedItem.id - 1) % fiamaImages.blog.length
                    ]
                  }
                  alt={selectedItem.title}
                  className="w-100 rounded mb-3"
                />
              )}

              <h4>{selectedItem.title}</h4>

              <p className="text-muted mb-0">
                {selectedItem.description}
              </p>
            </>
          )}
        </Modal.Body>
      </Modal>

      {/* BRAND LOGO CAROUSEL */}
      <BrandLogoCarousel />
    </main>
  );
}
