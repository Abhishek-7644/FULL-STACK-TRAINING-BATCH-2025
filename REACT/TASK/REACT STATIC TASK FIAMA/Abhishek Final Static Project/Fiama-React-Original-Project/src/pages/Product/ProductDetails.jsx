import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Button,
  Form,
  Tabs,
  Tab,
  Row,
  Col,
} from "react-bootstrap";

import {
  FiHeart,
  FiShoppingBag,
  FiFacebook,
  FiTwitter,
  FiInstagram,
  FiMinus,
  FiPlus,
} from "react-icons/fi";

import { FaStar } from "react-icons/fa";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import { getProductImage } from "../../data/fiamaImages";

const product = {
  id: 100,
  name: "Pink Flower Tree Red",
  price: 49,
  oldPrice: 65,
  description:
    "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dignissimos repellendus repudiandae incidunt quidem pariatur expedita, quo quis modi tempore non.",
};

const colors = [
  { name: "Pink", color: "#e55472" },
  { name: "Green", color: "#8dbb43" },
  { name: "Blue", color: "#526eb5" },
  { name: "Red", color: "#d93434" },
  { name: "Yellow", color: "#e6c83c" },
];

const sizes = ["S", "M", "L", "XL", "XXL"];

const comments = [
  { name: "Adam Smit", date: "20th May 2020" },
  { name: "Adam Smit", date: "20th May 2020" },
  { name: "Adam Smit", date: "20th May 2020" },
];

function BrandLogoSection() {
  return (
    <section className="ltn__brand-logo-area section-bg-1 py-4">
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
              <div className="text-center">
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

export default function ProductDetails() {
  const productImages = [
    getProductImage(1),
    getProductImage(2),
    getProductImage(3),
    getProductImage(4),
  ];

  const [selectedImage, setSelectedImage] = useState(productImages[0]);
  const [selectedColor, setSelectedColor] = useState("Pink");
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(2);

  return (
    <main className="fiama-product-details">

      {/* BREADCRUMB */}
      <section className="fiama-product-breadcrumb">
        <div className="container">
          <h1>Products</h1>
          <div>
            <Link to="/">Home</Link>
            <span>›</span>
            <Link to="/shop">Products</Link>
          </div>
        </div>
      </section>

      {/* PRODUCT DETAILS */}
      <section className="container fiama-product-main">
        <Row className="g-4 align-items-start">

          {/* PRODUCT GALLERY */}
          <Col lg={6}>
            <Row className="g-3">

              {/* THUMBNAILS */}
              <Col xs={3}>
                <div className="fiama-product-thumbnails">
                  {productImages.map((image, index) => (
                    <button
                      type="button"
                      key={index}
                      className={`fiama-product-thumb ${
                        selectedImage === image ? "active" : ""
                      }`}
                      onClick={() => setSelectedImage(image)}
                      aria-label={`Show product image ${index + 1}`}
                    >
                      <img
                        src={image}
                        alt={`Flower view ${index + 1}`}
                      />
                    </button>
                  ))}
                </div>
              </Col>

              {/* MAIN IMAGE */}
              <Col xs={9}>
                <div className="fiama-product-main-image">
                  <img
                    src={selectedImage}
                    alt={product.name}
                  />
                </div>
              </Col>

            </Row>
          </Col>

          {/* PRODUCT INFORMATION */}
          <Col lg={6}>
            <div className="fiama-product-info">

              <h2>{product.name}</h2>

              <div className="fiama-product-price-rating">
                <div className="fiama-product-price">
                  <span>${product.price.toFixed(2)}</span>
                  <del>${product.oldPrice.toFixed(2)}</del>
                </div>

                <div className="fiama-product-rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar key={star} />
                  ))}
                  <small>(95 Reviews)</small>
                </div>
              </div>

              <p className="fiama-product-description">
                {product.description}
              </p>

              <hr />

              {/* COLOR */}
              <div className="fiama-product-option">
                <strong>Color</strong>

                <div className="fiama-color-list">
                  {colors.map((color) => (
                    <button
                      type="button"
                      key={color.name}
                      title={color.name}
                      aria-label={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={
                        selectedColor === color.name ? "active" : ""
                      }
                      style={{ backgroundColor: color.color }}
                    />
                  ))}
                </div>
              </div>

              {/* SIZE */}
              <div className="fiama-product-option">
                <strong>Size</strong>

                <div className="fiama-size-list">
                  {sizes.map((size) => (
                    <button
                      type="button"
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={
                        selectedSize === size ? "active" : ""
                      }
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* QUANTITY AND BUTTONS */}
              <div className="fiama-product-actions">

                <div className="fiama-quantity">
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) => Math.max(1, q - 1))
                    }
                    aria-label="Decrease quantity"
                  >
                    <FiMinus />
                  </button>

                  <span>{String(quantity).padStart(2, "0")}</span>

                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                  >
                    <FiPlus />
                  </button>
                </div>

                <Button
                  type="button"
                  className="fiama-add-cart-button"
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent("fiama:add-to-cart", {
                        detail: {
                          id: product.id,
                          name: product.name,
                          price: product.price,
                          quantity,
                          image: selectedImage,
                        },
                      })
                    )
                  }
                >
                  <FiShoppingBag />
                  ADD TO CART
                </Button>

                <button
                  type="button"
                  className="fiama-product-wishlist"
                  aria-label="Add to wishlist"
                >
                  <FiHeart />
                </button>

              </div>

              {/* SOCIAL SHARE */}
              <div className="fiama-product-share">
                <strong>Share:</strong>
                <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
                  <FiFacebook />
                </a>
                <a href="https://twitter.com/" target="_blank" rel="noreferrer">
                  <FiTwitter />
                </a>
                <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">
                  P
                </a>
                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                  <FiInstagram />
                </a>
              </div>

              <hr />

              <div className="fiama-product-meta">
                <p><strong>SKU:</strong><span>12345</span></p>
                <p>
                  <strong>Categories:</strong>
                  <Link to="/shop">Flower</Link>
                </p>
                <p><strong>Tags:</strong><span>Love, Flower, Heart</span></p>
              </div>

            </div>
          </Col>
        </Row>
      </section>

      {/* DESCRIPTION / REVIEWS / SHIPPING */}
      <section className="container fiama-product-tabs">
        <Tabs defaultActiveKey="description" className="fiama-detail-tabs">

          <Tab eventKey="description" title="Description">
            <div className="fiama-tab-content text-center">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit,
                sed do eiusmod tempor incididunt ut labore et dolore magna
                aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                ullamco laboris nisi ut aliquip ex ea commodo consequat.
                Duis aute irure dolor in reprehenderit in voluptate velit
                esse cillum dolore eu fugiat nulla pariatur.
              </p>
            </div>
          </Tab>

          <Tab eventKey="reviews" title="Reviews">
            <div className="fiama-tab-content">
              <div className="text-center mb-4">
                <h3>Customer Reviews</h3>
                <div className="fiama-review-stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar key={star} />
                  ))}
                </div>
                <span>(95 Reviews)</span>
              </div>

              <Row className="g-4">
                <Col lg={7}>
                  <h4>Customer Comments</h4>

                  {comments.map((comment, index) => (
                    <div className="fiama-review-item" key={index}>
                      <img
                        src={getProductImage(5)}
                        alt="Customer"
                      />
                      <div>
                        <h6>{comment.name}</h6>
                        <div className="fiama-review-stars">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <FaStar key={star} />
                          ))}
                        </div>
                        <p>
                          Lorem ipsum dolor sit amet, consectetur
                          adipisicing elit.
                        </p>
                        <small>{comment.date}</small>
                      </div>
                    </div>
                  ))}
                </Col>

                <Col lg={5}>
                  <h4>Add a Review</h4>
                  <Form>
                    <Form.Group className="mb-3">
                      <Form.Label>Your Rating</Form.Label>
                      <Form.Select>
                        {[5, 4, 3, 2, 1].map((rating) => (
                          <option key={rating} value={rating}>
                            {rating} Stars
                          </option>
                        ))}
                      </Form.Select>
                    </Form.Group>

                    <Form.Control
                      className="mb-3"
                      placeholder="Your Name"
                    />
                    <Form.Control
                      className="mb-3"
                      type="email"
                      placeholder="Your Email"
                    />
                    <Form.Control
                      className="mb-3"
                      as="textarea"
                      rows={4}
                      placeholder="Your Review"
                    />
                    <Button className="fiama-add-cart-button">
                      SUBMIT
                    </Button>
                  </Form>
                </Col>
              </Row>
            </div>
          </Tab>

          <Tab eventKey="shipping" title="Shipping">
            <div className="fiama-tab-content">
              <h3>Shipping policy for our store</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Nam voluptates rerum neque ea libero numquam officiis ipsum.
              </p>
              <ul>
                <li>1-2 business days (Typically by end of day)</li>
                <li>30 days money back guaranty</li>
                <li>24/7 live support</li>
              </ul>
            </div>
          </Tab>

        </Tabs>
      </section>

      {/* RELATED PRODUCTS */}
      <section className="container fiama-related-products">
        <h3>Related Products</h3>

        <Row className="g-4">
          {[
            "Pink Flower Tree",
            "Premium Joyful",
            "The White Rose",
            "Red Rose Bouquet",
          ].map((name, index) => (
            <Col xs={6} md={3} key={name}>
              <Link to="/shop" className="fiama-related-card">
                <div>
                  <img
                    src={getProductImage(index + 1)}
                    alt={name}
                  />
                </div>
                <h6>{name}</h6>
              </Link>
            </Col>
          ))}
        </Row>
      </section>

      <BrandLogoSection />

    </main>
  );
}
