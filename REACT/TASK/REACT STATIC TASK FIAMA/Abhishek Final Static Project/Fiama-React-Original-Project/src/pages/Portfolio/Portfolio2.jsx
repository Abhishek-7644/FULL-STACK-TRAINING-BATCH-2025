
import { fiamaImages } from '../../data/fiamaImages';
import { useState } from 'react';
import { Link } from 'react-router-dom';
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
    description:
      'A beautiful floral collection featuring elegant flower arrangements and creative garden decoration. This project focuses on natural beauty and attractive presentation.',
  },
  {
    id: 2,
    title: 'Inline Description',
    category: 'red',
    icon: 'file',
    description:
      'An elegant floral design project created with beautiful colours, fresh flowers and creative styling. This collection brings a fresh and welcoming feeling to any space.',
  },
  {
    id: 3,
    title: 'Youtube Video',
    category: 'white',
    icon: 'youtube',
    description:
      'A floral video project showing flower decoration ideas, bouquet styling and creative floral arrangements for special occasions.',
  },
  {
    id: 4,
    title: 'Vimeo Video',
    category: 'yellow',
    icon: 'vimeo',
    description:
      'A creative presentation of floral design, garden styling and beautiful flower arrangements.',
  },
  {
    id: 5,
    title: 'HTML5 Video',
    category: 'red',
    icon: 'video',
    description:
      'A visual project about flower decoration, floral presentation and creative garden arrangements.',
  },
  {
    id: 6,
    title: 'Google Map',
    category: 'white',
    icon: 'map',
    description:
      'A location-based portfolio project showcasing the place and inspiration behind our floral work.',
  },
  {
    id: 7,
    title: 'Image Caption',
    category: 'yellow',
    icon: 'file',
    description:
      'A beautiful image collection featuring fresh flowers, colourful arrangements and natural garden inspiration.',
  },
  {
    id: 8,
    title: 'Not Found',
    category: 'red',
    icon: 'search',
    description:
      'This portfolio project is currently unavailable. Explore our other creative floral projects.',
  },
  {
    id: 9,
    title: 'Floral Collection',
    category: 'white',
    icon: 'search',
    description:
      'A collection of elegant floral designs created for beautiful interiors and special occasions.',
  },
  {
    id: 10,
    title: 'Garden Design',
    category: 'yellow',
    icon: 'search',
    description:
      'A garden-inspired project with natural colours, attractive flowers and creative outdoor styling.',
  },
  {
    id: 11,
    title: 'Flower Decoration',
    category: 'red',
    icon: 'search',
    description:
      'A decorative flower project designed to bring colour, freshness and beauty to special events.',
  },
  {
    id: 12,
    title: 'Creative Flowers',
    category: 'white',
    icon: 'search',
    description:
      'An artistic flower arrangement project combining natural beauty with creative presentation.',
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

export default function Portfolio2() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [visibleCount, setVisibleCount] = useState(8);
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems = portfolioItems.filter(
    (item) => activeFilter === 'all' || item.category === activeFilter
  );

  const visibleItems = filteredItems.slice(0, visibleCount);

  return (
    <main className="fiama-portfolio-page fiama-portfolio-page-two">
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
              fiamaImages.categories[
                (item.id - 1) % fiamaImages.categories.length
              ];

            return (
              <Col key={item.id} xs={12} sm={6} md={4}>
                <article className="fiama-portfolio-card h-100">
                  <button
                    type="button"
                    className="fiama-portfolio-image-button"
                    onClick={() => setSelectedItem(item)}
                    aria-label={`View ${item.title}`}
                  >
                    <img
                      src={image}
                      alt={item.title}
                      className="w-100 h-100"
                      loading="lazy"
                    />

                    <span className="fiama-portfolio-click-icon">
                      {iconMap[item.icon]}
                    </span>
                  </button>

                  <div className="pt-3 text-center">
                    <h2 className="h5 mb-1">
                      <button
                        type="button"
                        className="fiama-portfolio-title-button"
                        onClick={() => setSelectedItem(item)}
                      >
                        {item.title}
                      </button>
                    </h2>

                    <p className="small text-muted mb-0">
                      Web Design &amp; Development, Branding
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

      {/* CLICK IMAGE - RELATED CONTENT MODAL */}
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
            <div className="fiama-portfolio-detail-popup">
              <img
                src={
                  fiamaImages.categories[
                    (selectedItem.id - 1) % fiamaImages.categories.length
                  ]
                }
                alt={selectedItem.title}
                className="w-100 rounded mb-4"
              />

              <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                <h3 className="h4 mb-0">{selectedItem.title}</h3>

                <span className="badge bg-light text-dark border text-capitalize">
                  {selectedItem.category}
                </span>
              </div>

              <p className="text-muted">
                {selectedItem.description}
              </p>

              <div className="border-top pt-3">
                <h4 className="h6">Project Information</h4>

                <p className="text-muted mb-0">
                  Category: {selectedItem.category} <br />
                  Project: {selectedItem.title} <br />
                  Type: Floral Design &amp; Creative Portfolio
                </p>
              </div>
            </div>
          )}
        </Modal.Body>
      </Modal>

      {/* BRAND LOGO CAROUSEL */}
      <BrandLogoCarousel />
    </main>
  );
}
