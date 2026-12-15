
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

// PRODUCTS DATA
const products = [
  { id: 1, name: 'Pink Flower Tree', price: '$18.00', oldPrice: '$21.00', badge: '10%', badgeType: 'badge-2' },
  { id: 2, name: 'Premium Joyful', price: '$18.00', badge: 'Hot' },
  { id: 3, name: 'The White Rose', price: '$16.00', oldPrice: '$19.00', badge: '12%', badgeType: 'badge-2' },
  { id: 4, name: 'Red Rose Bouquet', price: '$20.00', badge: 'Hot' },
  { id: 5, name: "Heart's Desire", price: '$15.00', badge: 'Hot' },
  { id: 6, name: 'Assorted Roses', price: '$17.00', badge: '15%', badgeType: 'badge-2' },
  { id: 7, name: 'Roses Surprise', price: '$12.00', badge: 'Hot' },
  { id: 8, name: 'Tropical Peace Lily', price: '$14.00', oldPrice: '$25.00', badge: '12%', badgeType: 'badge-2' },
];

// TEAM DATA
const team = [
  'RWilliam Gabriel',
  'Kelian Anderson',
  'James Carter',
  'Adam Joseph',
];

// FEATURES DATA
const features = [
  ['Free shipping', 'On all orders over $49.00'],
  ['15 days returns', 'Moneyback guarantee'],
  ['Secure checkout', 'Protected by Paypal'],
  ['Offer & gift here', 'On all orders over'],
];

// SOCIAL LINKS
const socialLinks = [
  { label: 'Facebook', url: 'https://www.facebook.com/', Icon: FaFacebookF },
  { label: 'Twitter', url: 'https://www.twitter.com/', Icon: FaTwitter },
  { label: 'Pinterest', url: 'https://www.pinterest.com/', Icon: FaPinterestP },
  { label: 'Instagram', url: 'https://www.instagram.com/', Icon: FaInstagram },
  { label: 'Dribbble', url: 'https://www.dribbble.com/', Icon: FaDribbble },
];

// IMAGE PLACEHOLDER
function BlankPlaceholder({
  title,
  height = 220,
  className = '',
  src = fiamaImages.backgrounds[0],
}) {
  return (
    <div
      className={`bg-light border d-flex align-items-center justify-content-center w-100 position-relative overflow-hidden ${className}`}
      style={{ minHeight: height }}
      role="img"
      aria-label={title}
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
    const savedTarget = localStorage.getItem('fiama-home4-countdown');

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
      'fiama-home4-countdown',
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
    <div className="d-flex justify-content-center gap-3 flex-wrap">
      {Object.entries(time).map(([unit, value]) => (
        <div className="text-center px-3 py-2 border" key={unit}>
          <h3 className="mb-0">
            {String(value).padStart(2, '0')}
          </h3>

          <small className="text-uppercase">
            {labels[unit]}
          </small>
        </div>
      ))}
    </div>
  );
}

// HOME STYLE 4
export default function Home4() {
  return (
    <main>

      {/* HERO VIDEO BACKGROUND */}
      <section className="ltn__slider-area ltn__slider-4 position-relative">
        <div
          className="ltn__slide-item ltn__slide-item-2 ltn__slide-item-7 position-relative d-flex align-items-center text-center fiama-image-hero"
          style={{
            minHeight: '650px',
            overflow: 'hidden',
            backgroundColor: '#f7f7f7',
          }}
        >
          {/* FLOWER GARDEN VIDEO */}
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={fiamaImages.hero[2]}
            className="position-absolute top-0 start-0 w-100 h-100"
            style={{
              objectFit: 'cover',
              zIndex: 0,
            }}
          >
            <source
              src="https://videos.pexels.com/video-files/4077850/4077850-hd_1920_1080_30fps.mp4"
              type="video/mp4"
            />
          </video>

          {/* VIDEO OVERLAY */}
          <div
            className="position-absolute top-0 start-0 w-100 h-100"
            style={{
              background: 'rgba(255,255,255,0.48)',
              zIndex: 1,
            }}
          />

          {/* HERO TEXT */}
          <div
            className="container py-5 position-relative"
            style={{ zIndex: 2 }}
          >
            <div className="row">
              <div className="col-12">
                <h6 className="slide-sub-title">
                  Flower &amp; Gift
                </h6>

                <h1 className="slide-title text-uppercase display-4 fw-bold">
                  Perfect Bunch <br />
                  For Every Occasion
                </h1>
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
            {products.map((product) => (
              <ProductCard
                product={{
                  ...product,
                  image: getProductImage(product.id),
                }}
                key={product.id}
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
      <section className="ltn__countdown-area section-bg-1 bg-image-right mt-70">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 align-self-center">
              <div className="ltn__countdown-info ltn__countdown-4-info pt-100 pb-100 text-center">
                <div className="section-title-area">
                  <h6 className="ltn__secondary-color">
                    Deal of the day
                  </h6>

                  <h1 className="section-title">
                    Shop Your Flower <br />
                    Best Offer- $12
                  </h1>
                </div>

                <div className="ltn__countdown ltn__countdown-4 mb-15">
                  <DealCountdown />
                </div>

                <div className="btn-wrapper mt-3">
                  <Link
                    to="/shop"
                    className="theme-btn-2 btn btn-round"
                  >
                    Shop now
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-lg-6 d-none d-xl-flex align-items-center">
              <BlankPlaceholder
                title="Deal Image"
                height={320}
                src={fiamaImages.backgrounds[1]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* TOP PRODUCTS SLIDER */}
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
                  our team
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
                      src={
                        fiamaImages.blog[
                          index % fiamaImages.blog.length
                        ]
                      }
                    />
                  </div>

                  <div className="team-info py-3">
                    <h5>{name}</h5>
                    <h6>Team Expart</h6>

                    <div className="ltn__social-media">
                      <ul className="list-inline">
                        {socialLinks.map(
                          ({ label, url, Icon }) => (
                            <li
                              className="list-inline-item"
                              key={label}
                            >
                              <a
                                href={url}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={label}
                              >
                                <Icon />
                              </a>
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="ltn__newsletter-area section-bg-1 bg-overlay-black-10 bg-image border">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2">
              <div className="ltn__newsletter-inner ltn__newsletter-inner-4 text-center text-white py-5">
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
