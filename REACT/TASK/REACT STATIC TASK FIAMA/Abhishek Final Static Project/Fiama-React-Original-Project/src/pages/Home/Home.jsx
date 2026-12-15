// import { fiamaImages } from '../../data/fiamaImages';
// import { Link } from 'react-router-dom';
// import { Carousel } from 'react-bootstrap';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Navigation, Pagination } from 'swiper/modules';
// import 'swiper/css';
// import 'swiper/css/navigation';
// import 'swiper/css/pagination';
// import { FiMessageCircle, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
// import ProductCard from '../../components/ProductCard/ProductCard';
// import sliderData from '../../data/sliderData';
// const products = [
//   { id: 1, name: 'Pink Flower Tree', price: '$18.00', oldPrice: '$21.00', badge: '10%', badgeType: 'badge-2' },
//   { id: 2, name: 'Premium Joyful', price: '$18.00', badge: 'Hot', badgeType: 'badge-1' },
//   { id: 3, name: 'The White Rose', price: '$16.00', oldPrice: '$19.00', badge: '12%', badgeType: 'badge-2' },
//   { id: 4, name: 'Red Rose Bouquet', price: '$20.00', badge: 'Hot', badgeType: 'badge-1' },
//   { id: 5, name: "Heart's Desire", price: '$15.00', badge: 'Hot', badgeType: 'badge-1' },
//   { id: 6, name: 'Assorted Roses', price: '$17.00', badge: '15%', badgeType: 'badge-2' },
//   { id: 7, name: 'Roses Surprise', price: '$12.00', badge: 'Hot', badgeType: 'badge-1' },
//   { id: 8, name: 'Tropical Peace Lily', price: '$14.00', oldPrice: '$25.00', badge: '12%', badgeType: 'badge-2' },
// ];
// const features = [
//   { icon: '8-trolley.svg', title: 'Free shipping', text: 'On all orders over $49.00' },
//   { icon: '9-money.svg', title: '15 days returns', text: 'Moneyback guarantee' },
//   { icon: '10-credit-card.svg', title: 'Secure checkout', text: 'Protected by Paypal' },
//   { icon: '11-gift-card.svg', title: 'Offer & gift here', text: 'On all orders over' },
// ];
// const blogPosts = [1, 2, 3, 4, 5];
// const brandLogos = [1, 2, 3, 4, 5, 1, 2];
// function Placeholder({ ratio = 'ratio-4x3', label = 'Image placeholder' }) {
//   return (
//     <div
//       className={`${ratio} bg-light border d-flex align-items-center justify-content-center`}
//       role="img"
//       aria-label={label}
//     />
//   );
// }
// function ProductSlides({ items }) {
//   return (
//     <div className="home-product-swiper-wrap">
//       <Swiper
//         modules={[Navigation, Pagination]}
//         navigation
//         pagination={{ clickable: true }}
//         loop
//         speed={300}
//         slidesPerView={2}
//         slidesPerGroup={1}
//         spaceBetween={20}
//         breakpoints={{
//           768: { slidesPerView: 2, spaceBetween: 20 },
//           992: { slidesPerView: 3, spaceBetween: 25 },
//           1200: { slidesPerView: 4, spaceBetween: 30 },
//         }}
//         className="home-product-swiper"
//       >
//         {items.map((product) => (
//           <SwiperSlide key={product.id}>
//             <ProductCard product={product} />
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// }
// export default function Home() {
//   return (
//     <>
//       {/* HERO SLIDER */}
//       <section className="ltn__slider-area ltn__slider-3 ltn__slider-6 section-bg-1">
//         <Carousel
//           className="home-one-carousel"
//           indicators={true}
//           controls={true}
//           interval={5000}
//           pause="hover"
//           prevIcon={<FiChevronLeft className="home-carousel-arrow" aria-hidden="true" />}
//           nextIcon={<FiChevronRight className="home-carousel-arrow" aria-hidden="true" />}
//         >
//           {sliderData.map((slide) => (
//             <Carousel.Item key={slide.id}>
//               <div
//   className="ltn__slide-item ltn__slide-item-8"
//   style={{
//     backgroundImage: `url("/assets/img/${slide.background}")`,
//     backgroundPosition: "center center",
//     backgroundRepeat: "no-repeat",
//     backgroundSize: "cover",
//   }}
// >
//                 <div className="ltn__slide-item-inner">
//                   <div className="container">
//                     <div className="row">
//                       <div className="col-lg-12 align-self-center">
//                         <div className="slide-item-info">
//                           <div className="slide-item-info-inner ltn__slide-animation">
//                             <h1 className="slide-title animated">{slide.title}</h1>
//                             <h6 className="slide-sub-title ltn__body-color slide-title-line animated">
//                               {slide.subtitle}
//                             </h6>
//                             <div className="slide-brief animated">
//                               <p>{slide.description}</p>
//                             </div>
//                             <div className="btn-wrapper animated">
//                               <Link to={slide.link} className="theme-btn-1 btn btn-round">
//                                 {slide.buttonText}
//                               </Link>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </Carousel.Item>
//           ))}
//         </Carousel>
//       </section>
//       {/* FEATURE AREA */}
//       <section className="ltn__feature-area mt-100 mt--65">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-12">
//               <div className="ltn__feature-item-box-wrap ltn__feature-item-box-wrap-2 ltn__border section-bg-6 position-relative">
//                 <div className="row">
//                   {features.map((feature) => (
//                     <div className="col-lg-3 col-md-6" key={feature.title}>
//                       <div className="ltn__feature-item ltn__feature-item-8">
//                         <div className="ltn__feature-icon">
//                           <img
//                             src={`/assets/img/icons/${features.indexOf(feature) + 8}.png`}
//                             alt=""
//                             width="55"
//                             height="55"
//                             style={{ objectFit: "contain" }}
//                             loading="lazy"
//                           />
//                         </div>
//                         <div className="ltn__feature-info">
//                           <h4>{feature.title}</h4>
//                           <p>{feature.text}</p>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//       {/* THREE BANNERS */}
//       <section className="ltn__banner-area mt-80">
//         <div className="container">
//           <div className="row justify-content-center">
//             {[1, 2, 3].map((item) => (
//               <div className="col-lg-4 col-md-6 mb-4" key={item}>
//                 <Link to="/shop" className="d-block">
//                   <div className="ltn__banner-item">
//                     <div className="ltn__banner-img overflow-hidden">
//                       <img
//                         src={fiamaImages.banners[item - 1]}
//                         alt={`Flower promotional banner ${item}`}
//                         className="w-100 fiama-user-banner"
//                         style={{ display: "block", objectFit: "cover" }}
//                         loading="lazy"
//                       />
//                     </div>
//                   </div>
//                 </Link>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//       {/* NEW ARRIVAL */}
//       <section className="ltn__product-area ltn__product-gutter pt-65 pb-40">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-12">
//               <div className="section-title-area text-center">
//                 <h1 className="section-title section-title-border">New Arrival Items</h1>
//               </div>
//             </div>
//           </div>
//           <div className="row">
//             {products.map((product) => (
//               <ProductCard key={product.id} product={product} />
//             ))}
//           </div>
//         </div>
//       </section>
//       {/* TWO BANNERS */}
//       <section className="ltn__banner-area">
//         <div className="container">
//           <div className="row">
//             {[6, 7].map((item) => (
//               <div className="col-md-6 mb-4" key={item}>
//                 <Link to="/shop" className="d-block">
//                   <div className="ltn__banner-item">
//                     <div className="ltn__banner-img overflow-hidden">
//                       <img
//                         src={fiamaImages.banners[item - 1]}
//                         alt={`Flower promotional banner ${item}`}
//                         className="w-100 fiama-user-banner"
//                         style={{ display: "block", objectFit: "cover" }}
//                         loading="lazy"
//                       />
//                     </div>
//                   </div>
//                 </Link>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//       {/* TOP PRODUCTS */}
//       <section className="ltn__product-slider-area ltn__product-gutter pt-60 pb-40">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-12">
//               <div className="section-title-area text-center">
//                 <h1 className="section-title section-title-border">Top Products</h1>
//               </div>
//             </div>
//           </div>
//           <ProductSlides items={products.slice(0, 5)} />
//         </div>
//       </section>
//       {/* WIDE BANNER */}
//       <section className="ltn__banner-area">
//         <div className="container">
//           <div className="row">
//             <div className="col-md-12">
//               <Link to="/shop" className="d-block">
//                 <img
//                   src={fiamaImages.backgrounds[2]}
//                   alt="Special flower collection"
//                   className="w-100 fiama-user-wide-banner"
//                   style={{ display: "block", objectFit: "cover" }}
//                   loading="lazy"
//                 />
//               </Link>
//             </div>
//           </div>
//         </div>
//       </section>
//       {/* LATEST NEWS */}
//       <section className="ltn__blog-area pt-60 pb-30">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-12">
//               <div className="section-title-area text-center">
//                 <h1 className="section-title section-title-border">Latest News</h1>
//               </div>
//             </div>
//           </div>
//           <Swiper
//             modules={[Navigation, Pagination]}
//             navigation
//             pagination={{ clickable: true }}
//             loop
//             speed={300}
//             slidesPerView={1}
//             slidesPerGroup={1}
//             spaceBetween={30}
//             breakpoints={{
//               768: { slidesPerView: 1, spaceBetween: 20 },
//               992: { slidesPerView: 2, spaceBetween: 25 },
//               1200: { slidesPerView: 3, spaceBetween: 30 },
//             }}
//             className="home-news-swiper"
//           >
//             {blogPosts.map((post) => (
//               <SwiperSlide key={post}>
//                 <div className="ltn__blog-item">
//                   <div className="ltn__blog-img">
//                     <Link to="/blog-details">
//                       <img
//                         src={fiamaImages.blog[(post - 1) % fiamaImages.blog.length]}
//                         alt={`Flower shop news ${post}`}
//                         className="w-100 fiama-user-blog"
//                         style={{ display: "block", objectFit: "cover" }}
//                         loading="lazy"
//                       />
//                     </Link>
//                   </div>
//                   <div className="ltn__blog-brief">
//                     <div className="ltn__blog-meta">
//                       <ul>
//                         <li className="ltn__blog-author d-none">
//                           <Link to="/blog">by: Admin</Link>
//                         </li>
//                         <li><span>Nov 18, 2020</span></li>
//                         <li className="ltn__blog-comment">
//                           <Link to="/blog-details">
//                             <FiMessageCircle aria-hidden="true" /> 2
//                           </Link>
//                         </li>
//                       </ul>
//                     </div>
//                     <h3 className="ltn__blog-title blog-title-line">
//                       <Link to="/blog-details">
//                         Lorem ipsum dolor sit amet con adipisicing elit sed
//                       </Link>
//                     </h3>
//                   </div>
//                 </div>
//               </SwiperSlide>
//             ))}
//           </Swiper>
//         </div>
//       </section>
//       {/* BRAND LOGOS */}
//       <section className="ltn__brand-logo-area ltn__brand-logo-1 section-bg-1 pt-35 pb-35 plr--5">
//         <div className="container-fluid">
//           <Swiper
//             modules={[]}
//             loop
//             speed={300}
//             slidesPerView={2}
//             slidesPerGroup={1}
//             spaceBetween={20}
//             breakpoints={{
//               580: { slidesPerView: 2, spaceBetween: 20 },
//               768: { slidesPerView: 3, spaceBetween: 25 },
//               992: { slidesPerView: 4, spaceBetween: 30 },
//               1200: { slidesPerView: 6, spaceBetween: 30 },
//             }}
//             className="home-brand-swiper"
//           >
//             {brandLogos.map((brand, index) => (
//               <SwiperSlide key={`${brand}-${index}`}>
//                 <div className="ltn__brand-logo-item">
//                   <img
//                     src={`/assets/img/brand-logo/${brand}.png`}
//                     alt={`Brand ${brand}`}
//                     className="img-fluid"
//                     style={{ maxHeight: 75, width: "100%", objectFit: "contain" }}
//                     loading="lazy"
//                   />
//                 </div>
//               </SwiperSlide>
//             ))}
//           </Swiper>
//         </div>
//       </section>
//     </>
//   );
// }





import { Link } from 'react-router-dom';
import { Carousel } from 'react-bootstrap';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import {
  FiMessageCircle,
  FiChevronLeft,
  FiChevronRight,
} from 'react-icons/fi';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { fiamaImages } from '../../data/fiamaImages';
import ProductCard from '../../components/ProductCard/ProductCard';
import sliderData from '../../data/sliderData';

const products = [
  { id: 1, name: 'Pink Flower Tree', price: '$18.00', oldPrice: '$21.00', badge: '10%', badgeType: 'badge-2' },
  { id: 2, name: 'Premium Joyful', price: '$18.00', badge: 'Hot', badgeType: 'badge-1' },
  { id: 3, name: 'The White Rose', price: '$16.00', oldPrice: '$19.00', badge: '12%', badgeType: 'badge-2' },
  { id: 4, name: 'Red Rose Bouquet', price: '$20.00', badge: 'Hot', badgeType: 'badge-1' },
  { id: 5, name: "Heart's Desire", price: '$15.00', badge: 'Hot', badgeType: 'badge-1' },
  { id: 6, name: 'Assorted Roses', price: '$17.00', badge: '15%', badgeType: 'badge-2' },
  { id: 7, name: 'Roses Surprise', price: '$12.00', badge: 'Hot', badgeType: 'badge-1' },
  { id: 8, name: 'Tropical Peace Lily', price: '$14.00', oldPrice: '$25.00', badge: '12%', badgeType: 'badge-2' },
];

const features = [
  { icon: 8, title: 'Free shipping', text: 'On all orders over $49.00' },
  { icon: 9, title: '15 days returns', text: 'Moneyback guarantee' },
  { icon: 10, title: 'Secure checkout', text: 'Protected by Paypal' },
  { icon: 11, title: 'Offer & gift here', text: 'On all orders over' },
];

const blogPosts = [1, 2, 3, 4, 5];
const brandLogos = [1, 2, 3, 4, 5, 1, 2];

function ProductSlider({ items }) {
  return (
    <Swiper
      modules={[Navigation, Pagination]}
      navigation
      pagination={{ clickable: true }}
      loop
      speed={400}
      spaceBetween={25}
      slidesPerView={1}
      breakpoints={{
        576: { slidesPerView: 2 },
        768: { slidesPerView: 3 },
        1200: { slidesPerView: 4 },
      }}
      className="home-product-swiper"
    >
      {items.map((product) => (
        <SwiperSlide key={product.id}>
          <ProductCard
            product={product}
            columnClass="fiama-swiper-product"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default function Home() {
  return (
    <>
      {/* HERO SLIDER */}
      <section className="ltn__slider-area ltn__slider-3 ltn__slider-6 section-bg-1">
        <Carousel
          className="home-one-carousel"
          indicators
          controls
          interval={5000}
          pause="hover"
          prevIcon={
            <FiChevronLeft
              className="home-carousel-arrow"
              aria-hidden="true"
            />
          }
          nextIcon={
            <FiChevronRight
              className="home-carousel-arrow"
              aria-hidden="true"
            />
          }
        >
          {sliderData.map((slide) => (
            <Carousel.Item key={slide.id}>
              <div
                className={`ltn__slide-item ltn__slide-item-8 fiama-home-slide fiama-home-slide-${slide.id}`}
              >
                <div className="ltn__slide-item-inner">
                  <div className="container">
                    <div className="row">
                      <div className="col-lg-12 align-self-center fiama-hero-column">
                        <div className="slide-item-info fiama-hero-left">
                          <div className="slide-item-info-inner fiama-hero-content">
                            <h1 className="slide-title">
                              {slide.title}
                            </h1>

                            <h6 className="slide-sub-title ltn__body-color slide-title-line">
                              {slide.subtitle}
                            </h6>

                            <div className="slide-brief">
                              <p>{slide.description}</p>
                            </div>

                            <div className="btn-wrapper">
                              <Link
                                to={slide.link}
                                className="theme-btn-1 btn btn-round fiama-hero-button"
                              >
                                {slide.buttonText}
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Carousel.Item>
          ))}
        </Carousel>
      </section>

      {/* SERVICE STRIP */}
      <section className="ltn__feature-area mt-100 mt--65">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="ltn__feature-item-box-wrap ltn__feature-item-box-wrap-2 ltn__border section-bg-6 position-relative">
                <div className="row">
                  {features.map((feature) => (
                    <div className="col-lg-3 col-md-6" key={feature.title}>
                      <div className="ltn__feature-item ltn__feature-item-8">
                        <div className="ltn__feature-icon">
                          <img
                            src={`/assets/img/icons/${feature.icon}.png`}
                            alt=""
                            width="55"
                            height="55"
                            className="fiama-feature-icon"
                            loading="lazy"
                          />
                        </div>

                        <div className="ltn__feature-info">
                          <h4>{feature.title}</h4>
                          <p>{feature.text}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THREE OFFER BANNERS */}
      <section className="ltn__banner-area mt-80 fiama-home-offers">
        <div className="container">
          <div className="row justify-content-center">
            {fiamaImages.banners.map((image, index) => (
              <div className="col-lg-4 col-md-6 mb-4" key={image}>
                <Link to="/shop" className="d-block">
                  <div className="ltn__banner-item">
                    <div className="ltn__banner-img overflow-hidden">
                      <img
                        src={image}
                        alt={`Flower offer ${index + 1}`}
                        className="w-100 fiama-user-banner"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW ARRIVAL */}
      <section className="ltn__product-area ltn__product-gutter pt-65 pb-40 fiama-home-arrivals">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-title-area text-center">
                <h2 className="section-title section-title-border">
                  New Arrival Items
                </h2>
              </div>
            </div>
          </div>

          <div className="row">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* TWO HOVER PROMOTION IMAGES */}
      <section className="ltn__banner-area pt-30 pb-40 fiama-home-two-banners">
        <div className="container">
          <div className="row">
            {[0, 1].map((index) => (
              <div className="col-lg-6 col-md-6 mb-4" key={index}>
                <Link to="/shop" className="fiama-hover-banner">
                  <img
                    src={fiamaImages.backgrounds[index]}
                    alt={`Flower collection ${index + 1}`}
                    loading="lazy"
                  />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOP PRODUCTS */}
      <section className="ltn__product-slider-area pt-60 pb-40 fiama-home-top-products">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-title-area text-center">
                <h2 className="section-title section-title-border">
                  Top Products
                </h2>
              </div>
            </div>
          </div>

          <ProductSlider items={products.slice(0, 5)} />
        </div>
      </section>

      {/* SHOP YOUR FLOWER BANNER - BELOW TOP PRODUCTS */}
      <section className="ltn__banner-area fiama-shop-flower-area">
        <div className="container">
          <div className="fiama-shop-flower-banner">
            <div className="fiama-shop-flower-content">
              <span>Deal of the day</span>
              <h2>Shop Your Flower</h2>
              <h3>Best Offer - $12</h3>
              <Link to="/shop" className="theme-btn-1 btn btn-round">
                Shop Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* LATEST NEWS */}
      <section className="ltn__blog-area pt-60 pb-30 fiama-home-news">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-title-area text-center">
                <h2 className="section-title section-title-border">
                  Latest News
                </h2>
              </div>
            </div>
          </div>

          <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            loop
            speed={300}
            slidesPerView={1}
            spaceBetween={30}
            breakpoints={{
              576: { slidesPerView: 2, spaceBetween: 20 },
              992: { slidesPerView: 3, spaceBetween: 25 },
            }}
            className="home-news-swiper"
          >
            {blogPosts.map((post) => (
              <SwiperSlide key={post}>
                <div className="ltn__blog-item">
                  <div className="ltn__blog-img">
                    <Link to="/blog-details">
                      <img
                        src={fiamaImages.blog[(post - 1) % fiamaImages.blog.length]}
                        alt={`Flower shop news ${post}`}
                        className="w-100 fiama-user-blog"
                        loading="lazy"
                      />
                    </Link>
                  </div>

                  <div className="ltn__blog-brief">
                    <div className="ltn__blog-meta">
                      <ul>
                        <li>
                          <span>Nov 18, 2020</span>
                        </li>
                        <li className="ltn__blog-comment">
                          <Link to="/blog-details">
                            <FiMessageCircle aria-hidden="true" /> 2
                          </Link>
                        </li>
                      </ul>
                    </div>

                    <h3 className="ltn__blog-title blog-title-line">
                      <Link to="/blog-details">
                        Lorem ipsum dolor sit amet con adipisicing elit sed
                      </Link>
                    </h3>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* BRAND LOGOS */}
      <section className="ltn__brand-logo-area ltn__brand-logo-1 section-bg-1 pt-35 pb-35 plr--5">
        <div className="container-fluid">
          <Swiper
            loop
            speed={300}
            slidesPerView={2}
            spaceBetween={20}
            breakpoints={{
              576: { slidesPerView: 3, spaceBetween: 20 },
              768: { slidesPerView: 4, spaceBetween: 25 },
              1200: { slidesPerView: 6, spaceBetween: 30 },
            }}
            className="home-brand-swiper"
          >
            {brandLogos.map((brand, index) => (
              <SwiperSlide key={`${brand}-${index}`}>
                <div className="ltn__brand-logo-item">
                  <img
                    src={`/assets/img/brand-logo/${brand}.png`}
                    alt={`Brand ${brand}`}
                    className="img-fluid fiama-brand-image"
                    loading="lazy"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </>
  );
}
