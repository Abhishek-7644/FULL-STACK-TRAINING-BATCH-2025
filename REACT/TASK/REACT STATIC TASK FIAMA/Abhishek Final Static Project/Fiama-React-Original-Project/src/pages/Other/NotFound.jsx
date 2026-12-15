
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaLongArrowAltLeft } from 'react-icons/fa';

// Brand Logo Carousel
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

export default function NotFound() {
  return (
    <main>
      {/* 404 BREADCRUMB */}
      <section className="py-5 bg-light">
        <Container>
          <Row>
            <Col lg={12} className="text-center">
              <h1 className="mb-3">404</h1>

              <div className="text-muted">
                <Link to="/" className="text-decoration-none text-muted">
                  Home
                </Link>

                <span className="mx-2">/</span>
                404
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 404 CONTENT */}
      <section className="py-5 mb-5">
        <Container>
          <Row>
            <Col lg={12}>
              <div className="text-center py-5">
                <h1
                  className="fw-bold mb-3"
                  style={{
                    fontSize: 'clamp(100px, 20vw, 220px)',
                    lineHeight: 1,
                  }}
                >
                  404
                </h1>

                <h2 className="mb-3">Page Not Found!</h2>

                <p className="text-secondary mb-4">
                  Oops! The page you are looking for does not exist. It might
                  have been moved or deleted.
                </p>

                <Button
                  as={Link}
                  to="/"
                  variant="dark"
                  className="rounded-0 px-4 py-3"
                >
                  <FaLongArrowAltLeft className="me-2" />
                  BACK TO HOME
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* BRAND LOGO CAROUSEL */}
      <section className="ltn__brand-logo-area ltn__brand-logo-1 py-4 bg-light">
        <Container fluid>
          <Swiper
            modules={[Autoplay]}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            loop={true}
            speed={500}
            spaceBetween={25}
            breakpoints={{
              0: {
                slidesPerView: 2,
              },
              576: {
                slidesPerView: 3,
              },
              768: {
                slidesPerView: 5,
              },
              1200: {
                slidesPerView: 7,
              },
            }}
          >
            {[1, 2, 3, 4, 5, 6, 7].map((item) => (
              <SwiperSlide key={item}>
                <div
                  className="ltn__brand-logo-item bg-white d-flex align-items-center justify-content-center"
                  style={{ height: '55px' }}
                >
                  <img
                    src={`/assets/img/brand-logo/${((item - 1) % 6) + 1}.png`}
                    alt={`Brand logo ${item}`}
                    loading="lazy"
                    style={{
                      maxWidth: '100%',
                      maxHeight: '48px',
                      objectFit: 'contain',
                    }}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </Container>
      </section>
    </main>
  );
}
