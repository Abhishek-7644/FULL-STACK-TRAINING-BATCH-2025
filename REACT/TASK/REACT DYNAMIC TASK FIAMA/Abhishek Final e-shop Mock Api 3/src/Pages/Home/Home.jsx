import { formatCurrency } from "../../utils/formatters";
import EmptyState from "../../Components/Common/EmptyState";
import LoadingState from "../../Components/Common/LoadingState";
import ErrorState from "../../Components/Common/ErrorState";
import { formatCategory } from "../../utils/productHelpers";
import { useState } from "react";
import { useSelector } from "react-redux";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  FaTruck,
  FaUndo,
  FaHeadset,
  FaLock,
  FaChevronLeft,
  FaChevronRight,
  FaArrowRight,
} from "react-icons/fa";
import ProductCard from "../../Components/Common/ProductCard";
import { heroSlides } from "../../data/site";
export default function Home() {
  const products = useSelector((state) => state.products.items);
  const status = useSelector((state) => state.products.status);
  const [slide, setSlide] = useState(0);
  const [topIndex, setTopIndex] = useState(0);
  const [newsIndex, setNewsIndex] = useState(0);
  const hero = heroSlides[slide] || heroSlides[0];
  const heroProduct = products.length
    ? products[slide % products.length]
    : null;
  const heroImage = heroProduct?.thumbnail || heroProduct?.images?.[0];
  const topProducts = [...products].sort(
    (a, b) => Number(b.rating || 0) - Number(a.rating || 0),
  );
  const newsProducts = products.slice(8, 14);
  const promoProducts = [products[0], products[1], products[2]].filter(Boolean);
  const bannerProducts = [products[3], products[4]].filter(Boolean);
  const dealProduct = topProducts[0];
  const categories = [
    ...new Set(products.map((product) => product.category).filter(Boolean)),
  ]
    .slice(0, 8)
    .map((name) => {
      const product = products.find((item) => item.category === name);
      return {
        name,
        image: product?.thumbnail || product?.images?.[0] || "",
      };
    });
  const moveTop = (direction) => {
    const max = Math.max(0, topProducts.length - 4);
    setTopIndex((current) =>
      direction === "next"
        ? current >= max
          ? 0
          : current + 1
        : current <= 0
          ? max
          : current - 1,
    );
  };
  const moveNews = (direction) => {
    const max = Math.max(0, newsProducts.length - 3);
    setNewsIndex((current) =>
      direction === "next"
        ? current >= max
          ? 0
          : current + 1
        : current <= 0
          ? max
          : current - 1,
    );
  };
  return (
    <>
      {/* HERO SLIDER */}
      <section className="hero-section">
        <div className="hero-background-image" aria-hidden="true">
          {heroImage && <img src={heroImage} alt="" />}
        </div>
        <div className="hero-overlay" />
        <div className="hero-carousel-controls">
          <button
            type="button"
            onClick={() =>
              setSlide((current) =>
                current <= 0 ? heroSlides.length - 1 : current - 1
              )
            }
            aria-label="Previous slide"
          >
            <FaChevronLeft />
          </button>
          <button
            type="button"
            onClick={() =>
              setSlide((current) =>
                current >= heroSlides.length - 1 ? 0 : current + 1
              )
            }
            aria-label="Next slide"
          >
            <FaChevronRight />
          </button>
        </div>
        <Container className="hero-content">
          <div className="hero-copy">
            <span className="eyebrow">{hero.eyebrow}</span>
            <h1>
              {hero.title.split("\n").map((line, index) => (
                <span key={index}>
                  {line}
                  {index !== hero.title.split("\n").length - 1 && <br />}
                </span>
              ))}
            </h1>
            <p>{hero.copy}</p>
            <Button as={Link} to="/shop" className="btn-rose">
              {hero.button}
            </Button>
          </div>
          <div className="hero-dots">
            {heroSlides.map((item, index) => (
              <button
                key={item.title}
                type="button"
                className={index === slide ? "active" : ""}
                onClick={() => setSlide(index)}
                aria-label={`Show slide ${index + 1}`}
              />
            ))}
          </div>
        </Container>
      </section>
      {/* FOUR SERVICE BENEFITS */}
      <section className="service-strip fiama-service-strip">
        <Container>
          <Row className="g-4">
            <Col xs={6} lg={3}>
              <div className="service-item">
                <FaTruck />
                <div>
                  <b>Free Shipping</b>
                  <span>On qualifying orders</span>
                </div>
              </div>
            </Col>
            <Col xs={6} lg={3}>
              <div className="service-item">
                <FaUndo />
                <div>
                  <b>Easy Returns</b>
                  <span>Simple return process</span>
                </div>
              </div>
            </Col>
            <Col xs={6} lg={3}>
              <div className="service-item">
                <FaHeadset />
                <div>
                  <b>Online Support</b>
                  <span>We're here to help</span>
                </div>
              </div>
            </Col>
            <Col xs={6} lg={3}>
              <div className="service-item">
                <FaLock />
                <div>
                  <b>Secure Shopping</b>
                  <span>Safe checkout experience</span>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      {/* THREE PROMOTIONAL BANNERS */}
      <section className="section-space fiama-promo-grid">
        <Container>
          <Row className="g-4">
            {promoProducts.map((product, index) => (
              <Col md={4} key={product.id}>
                <Link
                  to={`/product/${product.id}`}
                  className={`fiama-promo-card promo-card-${index + 1}`}
                >
                  <img
                    src={product.thumbnail || product.images?.[0]}
                    alt={product.title}
                    loading="lazy"
                  />
                  <div className="fiama-promo-copy">
                    <small>
                      {product.brand || formatCategory(product.category)}
                    </small>
                    <h3>{product.title}</h3>
                    <span>
                      Shop Now <FaArrowRight />
                    </span>
                  </div>
                </Link>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
      {/* NEW ARRIVALS */}
      <section className="section-space bg-soft">
        <Container>
          <div className="section-heading">
            <span className="eyebrow">LATEST ARRIVALS</span>
            <h2>New Arrival Items</h2>
            <p>Explore the latest products from our collection.</p>
          </div>
          {status === "loading" && products.length === 0 ? (
            <LoadingState message="Loading products..." />
          ) : status === "failed" && products.length === 0 ? (
            <ErrorState
              title="Products could not be loaded"
              message="Please check your connection and try again."
              onRetry={() => window.location.reload()}
            />
          ) : products.length ? (
            <Row className="g-4">
              {products.slice(0, 8).map((product) => (
                <Col xs={6} md={4} lg={3} key={product.id}>
                  <ProductCard product={product} />
                </Col>
              ))}
            </Row>
          ) : (
            <EmptyState>Products will appear here.</EmptyState>
          )}
          <div className="text-center mt-5">
            <Button as={Link} to="/shop" className="btn-outline-rose">
              View All Products
            </Button>
          </div>
        </Container>
      </section>
      {/* TWO WIDE PROMOTIONAL BANNERS */}
      <section className="section-space fiama-wide-banners">
        <Container>
          <Row className="g-4">
            {bannerProducts.map((product, index) => (
              <Col md={6} key={product.id}>
                <Link
                  to={`/product/${product.id}`}
                  className={`fiama-wide-banner wide-banner-${index + 1}`}
                >
                  <img
                    src={product.thumbnail || product.images?.[0]}
                    alt={product.title}
                    loading="lazy"
                  />
                  <div>
                    <small>
                      {product.brand || formatCategory(product.category)}
                    </small>
                    <h3>{product.title}</h3>
                    <span>
                      Discover Now <FaArrowRight />
                    </span>
                  </div>
                </Link>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
      {/* TOP PRODUCTS CAROUSEL */}
      <section className="section-space fiama-top-products">
        <Container>
          <div className="section-heading fiama-carousel-heading">
            <div>
              <span className="eyebrow">CUSTOMER FAVOURITES</span>
              <h2>Top Products</h2>
              <p>Popular picks from our product catalogue.</p>
            </div>
            <div className="fiama-carousel-controls">
              <button
                type="button"
                onClick={() => moveTop("prev")}
                aria-label="Previous top products"
              >
                <FaChevronLeft />
              </button>
              <button
                type="button"
                onClick={() => moveTop("next")}
                aria-label="Next top products"
              >
                <FaChevronRight />
              </button>
            </div>
          </div>
          {topProducts.length > 0 ? (
            <div className="fiama-carousel-window">
              <div
                className={`fiama-product-track fiama-product-offset-${Math.round(topIndex * (100 / topProducts.length) * 10)}`}
              >
                {topProducts.map((product) => (
                  <div className="fiama-product-slide" key={product.id}>
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="empty-state">No products available.</div>
          )}
        </Container>
      </section>
      {/* DEAL OF THE DAY */}
      {dealProduct && (
        <section className="fiama-deal-section">
          <Container>
            <div className="fiama-deal-banner">
              <div className="fiama-deal-image">
                <img
                  src={dealProduct.thumbnail || dealProduct.images?.[0]}
                  alt={dealProduct.title}
                  loading="lazy"
                />
              </div>
              <div className="fiama-deal-copy">
                <span className="eyebrow">FEATURED PRODUCT</span>
                <h2>Deal of the Day</h2>
                <h3>{dealProduct.title}</h3>
                <p>{dealProduct.description}</p>
                <div className="fiama-deal-price">
                  {formatCurrency(dealProduct.price)}
                </div>
                <Button
                  as={Link}
                  to={`/product/${dealProduct.id}`}
                  className="btn-rose"
                >
                  Shop Now
                </Button>
              </div>
            </div>
          </Container>
        </section>
      )}
      {/* LATEST COLLECTION CAROUSEL */}
      <section className="section-space bg-soft fiama-news-section">
        <Container>
          <div className="section-heading fiama-carousel-heading">
            <div>
              <span className="eyebrow">DISCOVER MORE</span>
              <h2>Latest from Our Collection</h2>
              <p>Explore more products from our catalogue.</p>
            </div>
            <div className="fiama-carousel-controls">
              <button
                type="button"
                onClick={() => moveNews("prev")}
                aria-label="Previous collection items"
              >
                <FaChevronLeft />
              </button>
              <button
                type="button"
                onClick={() => moveNews("next")}
                aria-label="Next collection items"
              >
                <FaChevronRight />
              </button>
            </div>
          </div>
          {newsProducts.length > 0 ? (
            <div className="fiama-carousel-window">
              <div
                className={`fiama-news-track fiama-news-offset-${Math.round(newsIndex * (100 / newsProducts.length) * 10)}`}
              >
                {newsProducts.map((product) => (
                  <div className="fiama-news-slide" key={product.id}>
                    <Link
                      to={`/product/${product.id}`}
                      className="news-card d-block text-decoration-none"
                    >
                      <div className="news-card-image">
                        <img
                          src={product.thumbnail || product.images?.[0]}
                          alt={product.title}
                          loading="lazy"
                        />
                      </div>
                      <small>
                        {formatCategory(product.category || "products")}
                      </small>
                      <h4>{product.title}</h4>
                      <span>
                        Discover Product <FaArrowRight />
                      </span>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="empty-state">
              More collection items will appear here.
            </div>
          )}
        </Container>
      </section>
      {/* BRAND STRIP */}
      <section className="brand-strip">
        <Container>
          <span>TECH & MORE</span>
          <span>EVERYDAY ESSENTIALS</span>
          <span>SMART LIVING</span>
          <span>MODERN CHOICES</span>
          <span>YOUR E-SHOP</span>
        </Container>
      </section>
    </>
  );
}


