import { fiamaImages, getProductImage } from '../../data/fiamaImages';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
  FaInstagram,
  FaDribbble,
} from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import ProductCard from '../../components/ProductCard/ProductCard';

// PRODUCTS
const products = [
  { name: 'Pink Flower Tree', price: '$18.00', oldPrice: '$21.00', badge: '10%', badgeType: 'badge-2' },
  { name: 'Premium Joyful', price: '$18.00', badge: 'Hot' },
  { name: 'The White Rose', price: '$16.00', oldPrice: '$19.00', badge: '12%', badgeType: 'badge-2' },
  { name: 'Red Rose Bouquet', price: '$20.00', badge: 'Hot' },
  { name: "Heart's Desire", price: '$15.00', badge: 'Hot' },
  { name: 'Assorted Roses', price: '$17.00', badge: '15%', badgeType: 'badge-2' },
  { name: 'Roses Surprise', price: '$12.00', badge: 'Hot' },
  { name: 'Tropical Peace Lily', price: '$14.00', oldPrice: '$25.00', badge: '12%' },
];

// TEAM
const team = [
  'RWilliam Gabriel',
  'Kelian Anderson',
  'James Carter',
  'Adam Joseph',
];

// FEATURES
const features = [
  ['Free shipping', 'On all orders over $49.00'],
  ['15 days returns', 'Moneyback guarantee'],
  ['Secure checkout', 'Protected by Paypal'],
  ['Offer & gift here', 'On all orders over'],
];

// IMAGE COMPONENT
function BlankPlaceholder({
  title,
  height = 220,
  src = fiamaImages.backgrounds[0],
}) {
  return (
    <div
      className="bg-light border d-flex align-items-center justify-content-center w-100 position-relative overflow-hidden"
      style={{ minHeight: height }}
    >
      <img
        src={src}
        alt={title}
        className="w-100 h-100"
        style={{
          objectFit: height <= 65 ? 'contain' : 'cover',
          position: height <= 65 ? 'static' : 'absolute',
          inset: 0,
        }}
        loading="lazy"
      />
    </div>
  );
}

// FEATURE COMPONENT
function Feature({ title, description, index = 0 }) {
  return (
    <div className="col-12 col-sm-6 col-lg-3 mb-3">
      <div className="ltn__feature-item ltn__feature-item-8 h-100">
        <div className="ltn__feature-icon">
          <BlankPlaceholder
            title="Feature icon"
            height={55}
            src={`/assets/img/icons/${index + 8}.png`}
          />
        </div>

        <div className="ltn__feature-info">
          <h4>{title}</h4>
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
}

// DEAL COUNTDOWN
function DealCountdown() {
  const [targetTime] = useState(() => {
    const savedTarget = localStorage.getItem('fiama-home3-countdown');

    if (savedTarget && Number(savedTarget) > Date.now()) {
      return Number(savedTarget);
    }

    const newTarget =
      Date.now() +
      297 * 24 * 60 * 60 * 1000 +
      23 * 60 * 60 * 1000 +
      9 * 60 * 1000 +
      19 * 1000;

    localStorage.setItem(
      'fiama-home3-countdown',
      String(newTarget)
    );

    return newTarget;
  });

  const calculateTime = () => {
    const difference = Math.max(0, targetTime - Date.now());

    return {
      days: Math.floor(difference / 86400000),
      hours: Math.floor((difference / 3600000) % 24),
      minutes: Math.floor((difference / 60000) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [time, setTime] = useState(calculateTime);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetTime]);

  const labels = {
    days: 'Days',
    hours: 'Hrs',
    minutes: 'Mins',
    seconds: 'Secs',
  };

  return (
    <div className="d-flex justify-content-center justify-content-lg-start gap-3 flex-wrap">
      {Object.entries(time).map(([unit, value]) => (
        <button
          type="button"
          key={unit}
          className="btn text-white rounded-1 px-3 py-2 shadow-sm"
          style={{
            backgroundColor: '#e55478',
            borderColor: '#e55478',
            minWidth: '60px',
          }}
        >
          <span className="d-block fw-bold fs-5 lh-sm">
            {String(value).padStart(2, '0')}
          </span>

          <span className="d-block small">
            {labels[unit]}
          </span>
        </button>
      ))}
    </div>
  );
}

// HOME STYLE 3
export default function Home3() {
  return (
    <main>

      {/* HERO SLIDER */}
      <section className="ltn__slider-area ltn__slider-3 ltn__slider-6">
        <div className="ltn__slide-two-active">
          <div
            className="ltn__slide-item ltn__slide-item-8 ltn__slide-item-9 bg-light border d-flex align-items-center text-center fiama-image-hero"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,.56), rgba(255,255,255,.56)), url(${fiamaImages.hero[1]})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="container py-5">
              <div className="row">
                <div className="col-12">
                  <h6 className="slide-sub-title">
                    Flower &amp; Gift
                  </h6>

                  <h1 className="slide-title display-4 fw-bold">
                    Perfect Bunch <br />
                    For Every Occasion
                  </h1>

                  <div className="btn-wrapper mt-4">
                    <Link
                      to="/shop"
                      className="theme-btn-1 btn btn-round"
                    >
                      Shop Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW ARRIVAL PRODUCTS */}
      <section className="ltn__product-area ltn__product-gutter pt-90 pb-40">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="section-title-area text-center">
                <h1 className="section-title section-title-border">
                  New Arrival Items
                </h1>
              </div>
            </div>
          </div>

          <div className="row justify-content-center">
            {products.map((product, index) => (
              <ProductCard
                product={{
                  ...product,
                  id: index + 1,
                  image: getProductImage(index + 1),
                }}
                key={`${product.name}-${index}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* THREE BANNERS */}
      <section className="ltn__banner-area mt-40 py-4">
        <div className="container">
          <div className="row">
            {['Banner One', 'Banner Two', 'Banner Three'].map(
              (banner, index) => (
                <div
                  className="col-lg-4 col-sm-6 mb-4"
                  key={banner}
                >
                  <Link to="/shop" className="text-decoration-none">
                    <BlankPlaceholder
                      title={banner}
                      height={240}
                      src={fiamaImages.banners[index]}
                    />
                  </Link>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* DEAL OF THE DAY */}
      <section className="ltn__countdown-area section-bg-1 mt-70 overflow-hidden">
        <div className="container-fluid px-0">
          <div className="row align-items-center g-0">

            {/* LEFT CONTENT */}
            <div className="col-lg-6">
              <div className="ltn__countdown-info text-center text-lg-start px-3 px-md-5 py-5 py-lg-0">
                <div className="section-title-area">
                  <h6 className="ltn__secondary-color">
                    Deal of the day
                  </h6>

                  <h1 className="section-title">
                    Shop Your Flower
                    <br />
                    Best Offer- $12
                  </h1>
                </div>

                {/* PINK COUNTDOWN */}
                <div className="ltn__countdown mb-4">
                  <DealCountdown />
                </div>

                <div className="btn-wrapper mt-4">
                  <Link
                    to="/shop"
                    className="theme-btn-2 btn btn-round"
                  >
                    Shop now
                  </Link>
                </div>
              </div>
            </div>

            {/* RIGHT IMAGE WITH ROUND OVERLAPPING IMAGE */}
            <div className="col-lg-6">
              <div className="home3-deal-image-wrap">

                {/* MAIN RECTANGULAR IMAGE */}
                <img
                  src={fiamaImages.backgrounds[1]}
                  alt="Flower Collection"
                  className="home3-deal-main-image"
                  loading="lazy"
                />

                {/* ROUND IMAGE */}
                <div className="home3-deal-round-image">
                  <img
                    src={fiamaImages.categories[1]}
                    alt="Sunflower Bouquet"
                    loading="lazy"
                  />
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* TOP PRODUCTS */}
      <section className="ltn__product-slider-area ltn__product-gutter pt-90 pb-40">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="section-title-area text-center">
                <h1 className="section-title section-title-border">
                  Top Products
                </h1>
              </div>
            </div>
          </div>

          <div className="home-product-swiper-wrap">
            <Swiper
              modules={[Navigation, Pagination]}
              navigation
              pagination={{ clickable: true }}
              loop
              speed={300}
              slidesPerView={2}
              slidesPerGroup={1}
              spaceBetween={20}
              breakpoints={{
                768: { slidesPerView: 2, spaceBetween: 20 },
                992: { slidesPerView: 3, spaceBetween: 25 },
                1200: { slidesPerView: 4, spaceBetween: 30 },
              }}
              className="home-product-swiper"
            >
              {products.slice(0, 5).map((product, index) => (
                <SwiperSlide key={`top-${index}`}>
                  <ProductCard
                    product={{
                      ...product,
                      id: index + 1,
                      image: getProductImage(index + 1),
                    }}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="ltn__feature-area mb-5">
        <div className="container">
          <div className="row ltn__feature-item-box-wrap ltn__feature-item-box-wrap-2 ltn__border section-bg-6 p-3">
            {features.map(([title, description], index) => (
              <Feature
                title={title}
                description={description}
                index={index}
                key={title}
              />
            ))}
          </div>
        </div>
      </section>

      {/* OUR TEAM */}
      <section className="ltn__team-area pt-5 pb-4">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="section-title-area text-center">
                <h1 className="section-title section-title-border">
                  Our Team
                </h1>
              </div>
            </div>
          </div>

          <div className="row justify-content-center">
            {team.map((name, index) => (
              <div
                className="col-xl-3 col-lg-4 col-sm-6 mb-4"
                key={name}
              >
                <div className="ltn__team-item ltn__team-item-4 text-center h-100">
                  <div className="team-img">
                    <BlankPlaceholder
                      title="Team Image"
                      height={250}
                      src={fiamaImages.blog[index % fiamaImages.blog.length]}
                    />
                  </div>

                  <div className="team-info py-3">
                    <h5>{name}</h5>
                    <h6>Team Expart</h6>

                    <div className="ltn__social-media">
                      <ul className="list-inline">
                        <li className="list-inline-item">
                          <a href="https://www.facebook.com/" aria-label="Facebook">
                            <FaFacebookF />
                          </a>
                        </li>

                        <li className="list-inline-item">
                          <a href="https://www.twitter.com/" aria-label="Twitter">
                            <FaTwitter />
                          </a>
                        </li>

                        <li className="list-inline-item">
                          <a href="https://www.pinterest.com/" aria-label="Pinterest">
                            <FaPinterestP />
                          </a>
                        </li>

                        <li className="list-inline-item">
                          <a href="https://www.instagram.com/" aria-label="Instagram">
                            <FaInstagram />
                          </a>
                        </li>

                        <li className="list-inline-item">
                          <a href="https://www.dribbble.com/" aria-label="Dribbble">
                            <FaDribbble />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER - IMAGE ADDED */}
      <section
        className="ltn__newsletter-area section-bg-1 bg-overlay-black-10 bg-image pt-5 pb-5"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,.35), rgba(0,0,0,.35)), url(${fiamaImages.blog[5]})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2">
              <div className="ltn__newsletter-inner ltn__newsletter-inner-4 text-center py-5">
                <h1>Get The Latest Deals</h1>

                <h5>$30 coupon for first shopping</h5>

                <form
                  className="ltn__form-box mt-4"
                  onSubmit={(event) => event.preventDefault()}
                >
                  <input
                    type="email"
                    name="email"
                    placeholder="Email*"
                    className="form-control"
                    required
                  />

                  <div className="btn-wrapper mt-3">
                    <button
                      className="theme-btn-1 btn text-uppercase"
                      type="submit"
                    >
                      Subscribe
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}