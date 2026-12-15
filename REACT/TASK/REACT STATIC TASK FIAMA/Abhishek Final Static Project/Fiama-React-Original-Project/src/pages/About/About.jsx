



// import { useRef, useState } from 'react';
// import { Link } from 'react-router-dom';
// import {
//   FiTruck,
//   FiRefreshCw,
//   FiCreditCard,
//   FiGift,
//   FiPlay,
//   FiMessageCircle,
//   FiChevronLeft,
//   FiChevronRight,
// } from 'react-icons/fi';

// import { fiamaImages } from '../../data/fiamaImages';

// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// import 'swiper/css';
// import 'swiper/css/navigation';
// import 'swiper/css/pagination';


// const features = [
//   {
//     title: 'Free shipping',
//     text: 'On all orders over $49.00',
//     Icon: FiTruck,
//   },
//   {
//     title: '15 days returns',
//     text: 'Moneyback guarantee',
//     Icon: FiRefreshCw,
//   },
//   {
//     title: 'Secure checkout',
//     text: 'Protected by Paypal',
//     Icon: FiCreditCard,
//   },
//   {
//     title: 'Offer & gift here',
//     text: 'On all orders over',
//     Icon: FiGift,
//   },
// ];

// const testimonials = [
//   'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea comm consequat.',

//   'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea comm consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',

//   'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea comm consequat. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',

//   'Voluptate velit esse cillum dolore eu fugiat nulla pariatur. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea comm consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse.',
// ];

// const news = [1, 2, 3, 4, 5];

// const brandLogos = [1, 2, 3, 4, 5, 6, 7];

// function ImagePlaceholder({
//   src,
//   alt = 'Fiama flower image',
//   className = '',
// }) {
//   return (
//     <div className={`fiama-about-image-frame ${className}`}>
//       <img src={src} alt={alt} loading="lazy" />
//     </div>
//   );
// }

// export default function About() {
//   const [activeTestimonial, setActiveTestimonial] = useState(1);

//   const newsPrevRef = useRef(null);
//   const newsNextRef = useRef(null);

//   return (
//     <main className="fiama-about-page">

//       {/* BREADCRUMB */}
//       <section className="ltn__breadcrumb-area ltn__breadcrumb-area-4">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-12">
//               <div className="ltn__breadcrumb-inner">
//                 <h1 className="page-title">About Us</h1>

//                 <div className="ltn__breadcrumb-list">
//                   <ul>
//                     <li>
//                       <Link to="/">Home</Link>
//                     </li>
//                     <li>About Us</li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* FEATURE SERVICES */}
//       <section className="ltn__feature-area fiama-about-feature-area">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-12">
//               <div className="ltn__feature-item-box-wrap ltn__feature-item-box-wrap-2 ltn__border section-bg-6 fiama-about-feature-wrap">
//                 {features.map(({ title, text, Icon }) => (
//                   <div
//                     className="ltn__feature-item ltn__feature-item-8 fiama-about-feature-item"
//                     key={title}
//                   >
//                     <div className="ltn__feature-icon">
//                       <Icon size={34} />
//                     </div>

//                     <div className="ltn__feature-info">
//                       <h4>{title}</h4>
//                       <p>{text}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ABOUT CONTENT */}
//       <section className="ltn__about-us-area fiama-about-intro">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-12">
//               <div className="about-us-info-wrap fiama-about-intro-content">
//                 <div className="section-title-area ltn__section-title-2">
//                   <h6 className="section-subtitle ltn__secondary-color">
//                     // About Fiama
//                   </h6>

//                   <h2 className="section-title">
//                     Fiama - Powerful Theme for Shop
//                   </h2>
//                 </div>

//                 <p>
//                   Lorem ipsum dolor sit amet, consectetur adipisicing elit,
//                   sed do eiusmod tempor incididunt ut labore et dolore magna
//                   aliqua. Ut enim ad minim veniam, quis nost exercit ullamco
//                   laboris nisi ut aliquip ex ea commodo consequat. Duis aute
//                   irure dolor in reprehenderit in voluptate velit esse cillum
//                   dolore eu fugiat nulla pariatur.
//                 </p>

//                 <p>
//                   Excepteur sint occaecat cupidatat non proident, sunt in culpa
//                   qui officia mollit anim id est laborum. Sed ut perspiciatis
//                   unde omnis iste natus error sit voluptatem accusantium
//                   doloremque laudantium, totam rem aperiam, eaque ipsa quae ab
//                   illo inventore veritatis et quasi architecto beatae vitae
//                   dicta sunt explicabo.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* VIDEO SECTION - ORIGINAL IMAGE LINK */}
//       <section className="ltn__video-area fiama-about-video-area">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-12">
//               <div
//                 className="ltn__video-bg-img ltn__video-popup-height-5 bg-image fiama-about-video"
//                 id="ltnr_video"
//               >
//                 <img
//                   src={fiamaImages.backgrounds[0]}
//                   alt="Fiama video background"
//                   className="fiama-about-video-image"
//                   loading="lazy"
//                 />

//                 <a
//                   className="ltn__video-icon-1 rounded-circle bg-white d-flex align-items-center justify-content-center"
//                   href="https://www.youtube.com/embed/J6oDTn_ENto?autoplay=1&showinfo=0"
//                   target="_blank"
//                   rel="noreferrer"
//                   aria-label="Play video"
//                 >
//                   <FiPlay size={30} />
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CLIENT SAYS */}
//       <section className="testimonial-area fiama-about-testimonial-area pt-5 pt-lg-95 pb-5 pb-lg-80">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-12">
//               <div className="section-title-area text-center">
//                 <h2 className="section-title section-title-border">
//                   client says
//                 </h2>
//               </div>
//             </div>
//           </div>

//           <div className="row">
//             <div className="col-lg-8 offset-lg-2 col-md-12">
//               <div className="ltn__testimonial-7-wrap text-center">

//                 <Swiper
//                   modules={[Pagination, Autoplay]}
//                   slidesPerView={3}
//                   centeredSlides
//                   slideToClickedSlide
//                   initialSlide={1}
//                   loop
//                   spaceBetween={-12}
//                   speed={500}
//                   autoplay={{
//                     delay: 4500,
//                     disableOnInteraction: false,
//                   }}
//                   onSlideChange={(swiper) => {
//                     setActiveTestimonial(swiper.realIndex);
//                   }}
//                   className="about-testimonial-swiper"
//                 >
//                   {testimonials.map((review, index) => (
//                     <SwiperSlide key={index}>
//                       <div className="fiama-testimonial-avatar">
//                         <img
//                           src={
//                             fiamaImages.blog[
//                               index % fiamaImages.blog.length
//                             ]
//                           }
//                           alt={`Fiama customer ${index + 1}`}
//                           loading="lazy"
//                         />
//                       </div>
//                     </SwiperSlide>
//                   ))}
//                 </Swiper>

//                 <div className="testimonial-info fiama-testimonial-content">
//                   <p>{testimonials[activeTestimonial]}</p>
//                   <h5>Kelian Anderson</h5>
//                   <h6>Our Client</h6>
//                 </div>

//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* DEAL OF THE DAY BANNER */}
//       <section className="ltn__banner-area fiama-deal-banner-area">
//         <div className="container">
//           <div className="row">
//             <div className="col-md-12">
//               <div className="fiama-deal-banner">

//                 <ImagePlaceholder
//                   src={fiamaImages.banners[0]}
//                   alt="Fiama flower special offer"
//                   className="fiama-deal-banner-image"
//                 />

//                 <div className="fiama-deal-banner-content">
//                   <span>Deal of the day</span>

//                   <h2>
//                     Shop Your Flower
//                     <br />
//                     Best Offer- $12
//                   </h2>

//                   <Link
//                     to="/shop"
//                     className="btn fiama-deal-shop-btn"
//                   >
//                     Shop Now
//                   </Link>
//                 </div>

//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* LATEST NEWS */}
//       <section className="ltn__blog-area pt-5 pt-lg-60 pb-4 pb-lg-30 fiama-about-news">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-12">
//               <div className="section-title-area text-center">
//                 <h2 className="section-title section-title-border">
//                   latest news
//                 </h2>
//               </div>
//             </div>
//           </div>

//           <div className="fiama-about-news-slider">

//             <button
//               ref={newsPrevRef}
//               type="button"
//               className="fiama-about-arrow"
//               aria-label="Previous news"
//             >
//               <FiChevronLeft />
//             </button>

//             <div className="fiama-about-news-content">
//               <Swiper
//                 modules={[Navigation]}
//                 onBeforeInit={(swiper) => {
//                   swiper.params.navigation.prevEl = newsPrevRef.current;
//                   swiper.params.navigation.nextEl = newsNextRef.current;
//                 }}
//                 navigation={{
//                   prevEl: newsPrevRef.current,
//                   nextEl: newsNextRef.current,
//                 }}
//                 spaceBetween={30}
//                 breakpoints={{
//                   0: { slidesPerView: 1 },
//                   576: { slidesPerView: 2 },
//                   992: { slidesPerView: 3 },
//                 }}
//                 className="about-news-swiper"
//               >
//                 {news.map((item) => (
//                   <SwiperSlide key={item}>
//                     <article className="ltn__blog-item h-100">
//                       <div className="ltn__blog-img">
//                         <Link to="/blog-details">
//                           <ImagePlaceholder
//                             src={
//                               fiamaImages.blog[
//                                 (item - 1) % fiamaImages.blog.length
//                               ]
//                             }
//                             alt="Flower journal story"
//                           />
//                         </Link>
//                       </div>

//                       <div className="ltn__blog-brief">
//                         <div className="ltn__blog-meta">
//                           <ul>
//                             <li>
//                               <span>Nov 18, 2020</span>
//                             </li>

//                             <li className="ltn__blog-comment">
//                               <Link to="/blog-details">
//                                 <FiMessageCircle /> 2
//                               </Link>
//                             </li>
//                           </ul>
//                         </div>

//                         <h3 className="ltn__blog-title blog-title-line">
//                           <Link to="/blog-details">
//                             Lorem ipsum dolor sit amet con adipisicing elit sed
//                           </Link>
//                         </h3>
//                       </div>
//                     </article>
//                   </SwiperSlide>
//                 ))}
//               </Swiper>
//             </div>

//             <button
//               ref={newsNextRef}
//               type="button"
//               className="fiama-about-arrow"
//               aria-label="Next news"
//             >
//               <FiChevronRight />
//             </button>

//           </div>
//         </div>
//       </section>

//       {/* BRAND LOGOS */}
//       <section className="ltn__brand-logo-area ltn__brand-logo-1 section-bg-1 py-4">
//         <div className="container-fluid">
//           <Swiper
//             modules={[Autoplay]}
//             autoplay={{
//               delay: 2500,
//               disableOnInteraction: false,
//             }}
//             loop
//             spaceBetween={25}
//             breakpoints={{
//               0: { slidesPerView: 2 },
//               576: { slidesPerView: 3 },
//               768: { slidesPerView: 5 },
//               1200: { slidesPerView: 7 },
//             }}
//           >
//             {brandLogos.map((item) => (
//               <SwiperSlide key={item}>
//                 <div className="ltn__brand-logo-item">
//                   <img
//                     src={`/assets/img/brand-logo/${((item - 1) % 6) + 1}.png`}
//                     alt={`Brand ${item}`}
//                     loading="lazy"
//                     className="fiama-about-brand-image"
//                   />
//                 </div>
//               </SwiperSlide>
//             ))}
//           </Swiper>
//         </div>
//       </section>

//     </main>
//   );
// }




















import { fiamaImages } from '../../data/fiamaImages';
import { Link } from 'react-router-dom';
import {
  FiTruck,
  FiRefreshCw,
  FiCreditCard,
  FiGift,
  FiPlay,
  FiMessageCircle,
} from 'react-icons/fi';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const features = [
  { title: 'Free shipping', text: 'On all orders over $49.00', Icon: FiTruck },
  { title: '15 days returns', text: 'Moneyback guarantee', Icon: FiRefreshCw },
  { title: 'Secure checkout', text: 'Protected by Paypal', Icon: FiCreditCard },
  { title: 'Offer & gift here', text: 'On all orders over', Icon: FiGift },
];

const testimonials = [
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea comm consequat.',
  'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea comm consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea comm consequat. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  'voluptate velit esse cillum dolore eu fugiat nulla pariatur Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea comm consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse .',
];

const news = [1, 2, 3, 4, 5];

function ImagePlaceholder({
  height = 220,
  className = '',
  src = fiamaImages.backgrounds[0],
  alt = 'Fiama flower image',
}) {
  const sizeClass = height <= 100
    ? 'fiama-image-frame--small'
    : 'fiama-image-frame--large';

  return (
    <div
      className={`fiama-image-frame fiama-about-image-frame position-relative overflow-hidden ${sizeClass} ${className}`}
      aria-label={alt}
    >
      <img
        src={src}
        alt={alt}
        className="fiama-image-frame__image"
        loading="lazy"
      />
    </div>
  );
}

export default function About() {
  return (
    <main className="fiama-about-page">
      <section className="ltn__breadcrumb-area ltn__breadcrumb-area-4">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="ltn__breadcrumb-inner">
                <h1 className="page-title">About Us</h1>
                <div className="ltn__breadcrumb-list">
                  <ul>
                    <li><Link to="/">Home</Link></li>
                    <li>About Us</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ltn__feature-area fiama-about-feature-area">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="ltn__feature-item-box-wrap ltn__feature-item-box-wrap-2 ltn__border section-bg-6 fiama-about-feature-wrap">
                {features.map(({ title, text, Icon }) => (
                  <div className="ltn__feature-item ltn__feature-item-8 fiama-about-feature-item" key={title}>
                    <div className="ltn__feature-icon">
                      <Icon size={36} />
                    </div>
                    <div className="ltn__feature-info">
                      <h4>{title}</h4>
                      <p>{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ltn__about-us-area fiama-about-intro pt-5 pt-lg-90 pb-5 pb-lg-70">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 align-self-center">
              <div className="about-us-info-wrap fiama-about-intro-content">
                <h2 className="mb-4 font-weight-6">Fiama - Powerful Theme for Shop</h2>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nost exercit ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                </p>
                <p>
                  Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ltn__video-area fiama-about-video-area">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div
                className="ltn__video-bg-img ltn__video-popup-height-5 section-bg-3--- bg-image d-flex align-items-center justify-content-center fiama-about-video"
                id="ltnr_video"
              >
                <a
                  className="ltn__video-icon-1 rounded-circle bg-white d-flex align-items-center justify-content-center fiama-about-video__button"
                  href="https://www.youtube.com/embed/J6oDTn_ENto?autoplay=1&showinfo=0"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Play video"
                >
                  <FiPlay size={30} />
                </a>
                <div className="ltn__video-info d-none">
                  <h1>APPS AWESOME VIDEO</h1>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonial-area fiama-about-testimonial-area pt-5 pt-lg-95 pb-5 pb-lg-80">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-title-area text-center">
                <h2 className="section-title section-title-border">client says</h2>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-12">
              <div className="fiama-about-client-avatars">
                {[
                  "/assets/img/user-pack/blog/blog-child-smelling-rose.jpg",
                  "/assets/img/user-pack/blog/blog-garden-chair-camera.jpg",
                  "/assets/img/user-pack/blog/blog-cat-in-garden.jpg",
                ].map((image, index) => (
                  <div className="fiama-testimonial-avatar" key={index}>
                    <img src={image} alt={`Fiama customer image ${index + 1}`} />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-8 offset-lg-2 col-md-12">
              <div className="ltn__testimonial-7-wrap text-center">
                <Swiper
                  modules={[Navigation, Pagination, Autoplay]}
                  navigation
                  pagination={{ clickable: true }}
                  autoplay={{ delay: 4500, disableOnInteraction: false }}
                  loop
                  spaceBetween={20}
                  className="about-testimonial-swiper"
                >
                  {testimonials.map((review, index) => (
                    <SwiperSlide key={index}>

                      <div className="testimonial-info">
                        <p>{review}</p>
                        <h5>Kelian Anderson</h5>
                        <h6>Our Client</h6>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ltn__banner-area">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="ltn__banner-item">
                <Link to="/shop" aria-label="Visit shop">
                  <ImagePlaceholder
                    height={220}
                    className="w-100"
                    src={fiamaImages.banners[0]}
                    alt="Fiama flower collection banner"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ltn__blog-area fiama-about-news pt-5 pt-lg-60 pb-4 pb-lg-30">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-title-area text-center">
                <h2 className="section-title section-title-border">latest news</h2>
              </div>
            </div>
          </div>

          <Swiper
            modules={[Navigation]}
            navigation
            spaceBetween={30}
            breakpoints={{
              0: { slidesPerView: 1 },
              576: { slidesPerView: 2 },
              992: { slidesPerView: 3 },
            }}
            className="about-news-swiper"
          >
            {news.map((item) => (
              <SwiperSlide key={item}>
                <article className="ltn__blog-item h-100">
                  <div className="ltn__blog-img">
                    <Link to="/blog-details">
                      <ImagePlaceholder
                        height={220}
                        className="w-100"
                        src={fiamaImages.blog[(item - 1) % fiamaImages.blog.length]}
                        alt="Flower journal story"
                      />
                    </Link>
                  </div>

                  <div className="ltn__blog-brief">
                    <div className="ltn__blog-meta">
                      <ul>
                        <li><span>Nov 18, 2020</span></li>
                        <li className="ltn__blog-comment">
                          <Link to="/blog-details">
                            <FiMessageCircle /> 2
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
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      <section className="ltn__brand-logo-area ltn__brand-logo-1 section-bg-1 py-4">
        <div className="container-fluid">
          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            loop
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
                    className="fiama-about-brand-image"
                    loading="lazy"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </main>
  );
}

