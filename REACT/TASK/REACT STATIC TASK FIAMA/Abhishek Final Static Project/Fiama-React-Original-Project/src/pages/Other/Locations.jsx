
import { useState } from 'react';
import { Container, Row, Col, Form, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaLocationArrow,
  FaGlobe,
} from 'react-icons/fa';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

import 'swiper/css';

// LOCATION STATES
const locationGroups = [
  { state: 'Alabama', count: 6 },
  { state: 'Boston', count: 3 },
  { state: 'New York', count: 3 },
];

// LOCATION DATA
const locations = locationGroups.flatMap(({ state, count }) =>
  Array.from({ length: count }, (_, index) => ({
    id: `${state}-${index + 1}`,
    state,
    name: 'Boston, New York',
    address: '5816 S. Coulter Street Amarillo, TX 79119',
    phone: '0123456789',
  }))
);

// LOCATION CARD
function LocationCard({ location }) {
  return (
    <Col lg={4} md={6} className="mb-4">
      <Card className="fiama-location-card h-100">
        <Card.Body>
          <h3 className="fiama-location-name">
            {location.name}
          </h3>

          <div className="fiama-location-info">
            <span className="fiama-location-icon">
              <FaMapMarkerAlt />
            </span>

            <p>{location.address}</p>
          </div>

          <div className="fiama-location-info">
            <span className="fiama-location-icon">
              <FaPhoneAlt />
            </span>

            <a href={`tel:${location.phone}`}>
              {location.phone}
            </a>
          </div>

          <div className="fiama-location-actions">
            <Button
              as={Link}
              to="/contact"
              className="fiama-location-btn"
            >
              <FaLocationArrow />
              <span>Get An Appointment</span>
            </Button>

            <Button
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address)}`}
              target="_blank"
              rel="noreferrer"
              className="fiama-location-btn"
            >
              <FaGlobe />
              <span>View Website</span>
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Col>
  );
}

// BRAND LOGO CAROUSEL
function BrandLogoSection() {
  return (
    <section className="ltn__brand-logo-area ltn__brand-logo-1 section-bg-1 py-4">
      <div className="container-fluid">
        <Swiper
          modules={[Autoplay]}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          loop
          speed={500}
          spaceBetween={25}
          breakpoints={{
            0: { slidesPerView: 2 },
            576: { slidesPerView: 3 },
            768: { slidesPerView: 5 },
            1200: { slidesPerView: 7 },
          }}
        >
          {[1, 2, 3, 4, 5, 6, 7].map((item) => (
            <SwiperSlide key={item}>
              <div className="ltn__brand-logo-item">
                <img
                  src={`/assets/img/brand-logo/${((item - 1) % 6) + 1}.png`}
                  alt={`Brand ${item}`}
                  loading="lazy"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

// MAIN LOCATIONS PAGE
export default function Locations() {
  const [selectedState, setSelectedState] = useState('all');

  const visibleGroups =
    selectedState === 'all'
      ? locationGroups
      : locationGroups.filter(
          (group) => group.state === selectedState
        );

  return (
    <main className="fiama-locations-page">

      {/* BREADCRUMB */}
      <section className="fiama-location-breadcrumb">
        <Container>
          <div className="text-center">
            <h1>Google Map Locations</h1>

            <div className="fiama-location-breadcrumb-links">
              <Link to="/">Home</Link>
              <span>/</span>
              Google Map Locations
            </div>
          </div>
        </Container>
      </section>

      {/* GOOGLE MAP */}
      <section className="fiama-map-section">
        <Container fluid className="px-0">
          <div className="fiama-map-frame">
            <iframe
              title="Fiama store location map"
              src="https://www.google.com/maps?q=Brooklyn%2C%20New%20York&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Container>
      </section>

      {/* NEARBY LOCATIONS */}
      <section className="fiama-nearby-section">
        <Container>

          <h2 className="fiama-nearby-title">
            Find your nearby location<span>.</span>
          </h2>

          {/* STATE FILTER */}
          <div className="fiama-state-filter">
            <Form.Label htmlFor="locationState">
              Your State
            </Form.Label>

            <Form.Select
              id="locationState"
              value={selectedState}
              onChange={(event) =>
                setSelectedState(event.target.value)
              }
            >
              <option value="all">Make A Selection</option>

              {locationGroups.map((group) => (
                <option
                  key={group.state}
                  value={group.state}
                >
                  {group.state}
                </option>
              ))}
            </Form.Select>
          </div>

          {/* LOCATION GROUPS */}
          {visibleGroups.map((group) => (
            <section
              key={group.state}
              className="fiama-location-group"
            >
              <h2 className="fiama-state-heading">
                {group.state}
              </h2>

              <Row>
                {locations
                  .filter(
                    (location) =>
                      location.state === group.state
                  )
                  .map((location) => (
                    <LocationCard
                      key={location.id}
                      location={location}
                    />
                  ))}
              </Row>
            </section>
          ))}

        </Container>
      </section>

      {/* BRAND LOGOS */}
      <BrandLogoSection />

    </main>
  );
}
