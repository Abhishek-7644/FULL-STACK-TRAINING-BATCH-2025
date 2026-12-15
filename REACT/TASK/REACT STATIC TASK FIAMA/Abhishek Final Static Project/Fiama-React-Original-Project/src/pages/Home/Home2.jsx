
// import { fiamaImages, getProductImage } from '../../data/fiamaImages';
// import { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Carousel } from 'react-bootstrap';
// import ProductCard from '../../components/ProductCard/ProductCard';

// const products = [
//   { id: 1, name: 'Pink Flower Tree', price: '$18.00', oldPrice: '$21.00', badge: '10%', badgeType: 'badge-2' },
//   { id: 2, name: 'Premium Joyful', price: '$18.00', badge: 'Hot' },
//   { id: 3, name: 'The White Rose', price: '$16.00', oldPrice: '$19.00', badge: '12%', badgeType: 'badge-2' },
//   { id: 4, name: 'Red Rose Bouquet', price: '$20.00', badge: 'Hot' },
//   { id: 5, name: "Heart's Desire", price: '$15.00', badge: 'Hot' },
//   { id: 6, name: 'Assorted Garden Flowers', price: '$17.00', oldPrice: '$20.00', badge: 'New', badgeType: 'badge-2' },
//   { id: 7, name: 'Yellow Daisy Basket', price: '$14.00', badge: 'Hot' },
//   { id: 8, name: 'Tulip Garden Collection', price: '$22.00', oldPrice: '$25.00', badge: '12%', badgeType: 'badge-2' },
// ];

// const tabProducts = [
//   products,
//   [
//     products[3],
//     products[4],
//     products[5],
//     products[6],
//     products[7],
//     products[0],
//     products[1],
//     products[2],
//   ],
//   [
//     products[2],
//     products[0],
//     products[1],
//     products[3],
//     products[4],
//     products[7],
//     products[5],
//     products[6],
//   ],
// ];

// const bannerLabels = [
//   'Fresh Flowers',
//   'Beautiful Bouquets',
//   'Special Gifts',
//   'Flower Collection',
// ];

// function ImageBanner({
//   title,
//   height = 220,
//   image = fiamaImages.banners[0],
// }) {
//   return (
//     <Link
//       to="/shop"
//       className="fiama-image-banner d-block overflow-hidden w-100"
//       style={{ height }}
//     >
//       <img
//         src={image}
//         alt={title}
//         className="w-100 h-100"
//         style={{ objectFit: 'cover' }}
//         loading="lazy"
//       />
//     </Link>
//   );
// }

// function FeatureItem({ title, description, index = 0 }) {
//   return (
//     <div className="col-12 col-sm-6 col-lg-3 mb-3">
//       <div className="ltn__feature-item ltn__feature-item-8 h-100">
//         <div className="ltn__feature-icon">
//           <img
//             src={`/assets/img/icons/${index + 8}.png`}
//             alt=""
//             width="55"
//             height="55"
//             style={{ objectFit: 'contain' }}
//           />
//         </div>

//         <div className="ltn__feature-info">
//           <h4>{title}</h4>
//           <p>{description}</p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function Home2() {
//   const [activeTab, setActiveTab] = useState(0);

//   return (
//     <main>

//       {/* ================= HERO SLIDER ================= */}
//       <section className="ltn__slider-area ltn__slider-3 ltn__slider-6 fiama-home-two-slider">
//         <Carousel
//           className="home-two-carousel"
//           indicators={true}
//           controls={false}
//           interval={5000}
//           pause="hover"
//         >
//           {[1, 2].map((slide) => (
//             <Carousel.Item key={slide}>
//               <div
//                 className="fiama-home-two-hero"
//                 style={{
//                   backgroundImage: `url(${fiamaImages.hero[slide - 1]})`,
//                 }}
//               >
//                 <div className="container">
//                   <div className="row align-items-center">
//                     <div className="col-lg-6 col-md-7">
//                       <div className="fiama-home-two-hero-content">

//                         <p className="fiama-home-two-subtitle">
//                           <span></span>
//                           FLOWER &amp; GIFT
//                         </p>

//                         <h1>GET UP TO 75%</h1>

//                         <p className="fiama-home-two-description">
//                           Lorem ipsum dolor sit amet, consectetur adipisicing
//                           elit, sed do eiusmod tempor incididunt ut labore.
//                         </p>

//                         <Link
//                           to="/shop"
//                           className="fiama-home-two-button"
//                         >
//                           Shop Now
//                         </Link>

//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </Carousel.Item>
//           ))}
//         </Carousel>
//       </section>

//       {/* ================= FOUR PROMOTIONAL BANNERS ================= */}
//       <section className="ltn__banner-area plr--5 mt-40 py-4">
//         <div className="container-fluid">
//           <div className="row">
//             {bannerLabels.map((label, index) => (
//               <div className="col-lg-3 col-sm-6 mb-4" key={label}>
//                 <ImageBanner
//                   title={label}
//                   image={
//                     fiamaImages.banners[
//                       index % fiamaImages.banners.length
//                     ]
//                   }
//                 />
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ================= PRODUCT TABS ================= */}
//       <section className="ltn__product-tab-area pt-60 pb-60">
//         <div className="container">
//           <div className="row">
//             <div className="col-12">

//               <div className="section-title-area text-center"></div>

//               <ul className="nav nav-pills justify-content-center gap-2 mb-4">
//                 {['New Arrival', 'Top Sales', 'Off Sales'].map(
//                   (tab, index) => (
//                     <li className="nav-item" key={tab}>
//                       <button
//                         type="button"
//                         className={`nav-link ${
//                           activeTab === index ? 'active' : ''
//                         }`}
//                         onClick={() => setActiveTab(index)}
//                       >
//                         {tab}
//                       </button>
//                     </li>
//                   )
//                 )}
//               </ul>

//               <div className="row">
//                 {tabProducts[activeTab].map((product, index) => (
//                   <ProductCard
//                     product={{
//                       ...product,
//                       id: index + 1,
//                       image: getProductImage(index + 1),
//                     }}
//                     key={`${activeTab}-${product.name}-${index}`}
//                   />
//                 ))}
//               </div>

//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ================= TWO PROMOTIONAL BANNERS ================= */}
//       <section className="ltn__banner-area py-4">
//         <div className="container">
//           <div className="row">

//             <div className="col-md-6 mb-4">
//               <ImageBanner
//                 title="Special Flower Offer"
//                 height={260}
//                 image={fiamaImages.backgrounds[1]}
//               />
//             </div>

//             <div className="col-md-6 mb-4">
//               <ImageBanner
//                 title="Beautiful Gift Collection"
//                 height={260}
//                 image={fiamaImages.backgrounds[2]}
//               />
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* ================= TOP PRODUCTS ================= */}
//       <section className="ltn__product-slider-area ltn__product-gutter pt-60 pb-40">
//         <div className="container">
//           <div className="row">
//             <div className="col-12">
//               <div className="section-title-area text-center">
//                 <h1 className="section-title section-title-border">
//                   Top Products
//                 </h1>
//               </div>
//             </div>
//           </div>

//           <div className="row">
//             {products.map((product, index) => (
//               <ProductCard
//                 product={{
//                   ...product,
//                   id: index + 1,
//                   image: getProductImage(index + 1),
//                 }}
//                 key={`${product.name}-${index}`}
//               />
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ================= FOUR FEATURES ================= */}
//       <section className="ltn__feature-area mb-5">
//         <div className="container">
//           <div className="row ltn__feature-item-box-wrap ltn__feature-item-box-wrap-2 ltn__border section-bg-6 p-3">

//             <FeatureItem
//               index={0}
//               title="Free shipping"
//               description="On all orders over $49.00"
//             />

//             <FeatureItem
//               index={1}
//               title="15 days returns"
//               description="Moneyback guarantee"
//             />

//             <FeatureItem
//               index={2}
//               title="Secure checkout"
//               description="Protected by Paypal"
//             />

//             <FeatureItem
//               index={3}
//               title="Offer & gift here"
//               description="On all orders over"
//             />

//           </div>
//         </div>
//       </section>

//       {/* ================= BRAND LOGOS ================= */}
//       <section className="ltn__brand-logo-area ltn__brand-logo-1 plr--5">
//         <div className="container-fluid section-bg-1 py-4">
//           <div className="row align-items-center justify-content-center">

//             {Array.from({ length: 7 }, (_, index) => (
//               <div className="col-6 col-sm-4 col-md-2 mb-3" key={index}>
//                 <div
//                   className="bg-white d-flex align-items-center justify-content-center"
//                   style={{ height: 75 }}
//                 >
//                   <img
//                     src={`/assets/img/brand-logo/${(index % 6) + 1}.png`}
//                     alt={`Brand ${index + 1}`}
//                     style={{
//                       maxWidth: '145px',
//                       maxHeight: '65px',
//                       objectFit: 'contain',
//                     }}
//                     loading="lazy"
//                   />
//                 </div>
//               </div>
//             ))}

//           </div>
//         </div>
//       </section>

//     </main>
//   );
// }









import { fiamaImages, getProductImage } from '../../data/fiamaImages';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Carousel } from 'react-bootstrap';
import ProductCard from '../../components/ProductCard/ProductCard';

const products = [
  { id: 1, name: 'Pink Flower Tree', price: '$18.00', oldPrice: '$21.00', badge: '10%', badgeType: 'badge-2' },
  { id: 2, name: 'Premium Joyful', price: '$18.00', badge: 'Hot' },
  { id: 3, name: 'The White Rose', price: '$16.00', oldPrice: '$19.00', badge: '12%', badgeType: 'badge-2' },
  { id: 4, name: 'Red Rose Bouquet', price: '$20.00', badge: 'Hot' },
  { id: 5, name: "Heart's Desire", price: '$15.00', badge: 'Hot' },
  { id: 6, name: 'Assorted Garden Flowers', price: '$17.00', oldPrice: '$20.00', badge: 'New', badgeType: 'badge-2' },
  { id: 7, name: 'Yellow Daisy Basket', price: '$14.00', badge: 'Hot' },
  { id: 8, name: 'Tulip Garden Collection', price: '$22.00', oldPrice: '$25.00', badge: '12%', badgeType: 'badge-2' },
];

const tabProducts = [
  products,
  [
    products[3],
    products[4],
    products[5],
    products[6],
    products[7],
    products[0],
    products[1],
    products[2],
  ],
  [
    products[2],
    products[0],
    products[1],
    products[3],
    products[4],
    products[7],
    products[5],
    products[6],
  ],
];

const bannerLabels = [
  'Fresh Flowers',
  'Beautiful Bouquets',
  'Special Gifts',
  'Flower Collection',
];

function ImageBanner({
  title,
  height = 220,
  image = fiamaImages.banners[0],
}) {
  return (
    <Link
      to="/shop"
      className={`fiama-image-banner d-block overflow-hidden w-100 ${
        height === 260 ? 'fiama-image-banner-large' : ''
      }`}
    >
      <img
        src={image}
        alt={title}
        className="w-100 h-100 fiama-banner-image"
        loading="lazy"
      />
    </Link>
  );
}

function FeatureItem({ title, description, index = 0 }) {
  return (
    <div className="col-12 col-sm-6 col-lg-3 mb-3">
      <div className="ltn__feature-item ltn__feature-item-8 h-100">
        <div className="ltn__feature-icon">
          <img
            src={`/assets/img/icons/${index + 8}.png`}
            alt=""
            width="55"
            height="55"
            className="fiama-feature-icon-image"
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

export default function Home2() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <main>
      {/* ================= HERO SLIDER ================= */}
      <section className="ltn__slider-area ltn__slider-3 ltn__slider-6 fiama-home-two-slider">
        <Carousel
          className="home-two-carousel"
          indicators={true}
          controls={false}
          interval={5000}
          pause="hover"
        >
          {[1, 2].map((slide) => (
            <Carousel.Item key={slide}>
              <div className="fiama-home-two-hero">
                <img
                  src={fiamaImages.hero[slide - 1]}
                  alt={`Flower collection slide ${slide}`}
                  className="fiama-home-two-hero-image"
                />

                <div className="container fiama-home-two-hero-container">
                  <div className="row align-items-center">
                    <div className="col-lg-6 col-md-7">
                      <div className="fiama-home-two-hero-content">
                        <p className="fiama-home-two-subtitle">
                          <span></span>
                          FLOWER &amp; GIFT
                        </p>

                        <h1>GET UP TO 75%</h1>

                        <p className="fiama-home-two-description">
                          Lorem ipsum dolor sit amet, consectetur adipisicing
                          elit, sed do eiusmod tempor incididunt ut labore.
                        </p>

                        <Link
                          to="/shop"
                          className="fiama-home-two-button"
                        >
                          Shop Now
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Carousel.Item>
          ))}
        </Carousel>
      </section>

      {/* ================= FOUR PROMOTIONAL BANNERS ================= */}
      <section className="ltn__banner-area plr--5 mt-40 py-4">
        <div className="container-fluid">
          <div className="row">
            {bannerLabels.map((label, index) => (
              <div className="col-lg-3 col-sm-6 mb-4" key={label}>
                <ImageBanner
                  title={label}
                  image={
                    fiamaImages.banners[
                      index % fiamaImages.banners.length
                    ]
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PRODUCT TABS ================= */}
      <section className="ltn__product-tab-area pt-60 pb-60">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="section-title-area text-center"></div>

              <ul className="nav nav-pills justify-content-center gap-2 mb-4">
                {['New Arrival', 'Top Sales', 'Off Sales'].map(
                  (tab, index) => (
                    <li className="nav-item" key={tab}>
                      <button
                        type="button"
                        className={`nav-link ${
                          activeTab === index ? 'active' : ''
                        }`}
                        onClick={() => setActiveTab(index)}
                      >
                        {tab}
                      </button>
                    </li>
                  )
                )}
              </ul>

              <div className="row">
                {tabProducts[activeTab].map((product, index) => (
                  <ProductCard
                    product={{
                      ...product,
                      id: index + 1,
                      image: getProductImage(index + 1),
                    }}
                    key={`${activeTab}-${product.name}-${index}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TWO PROMOTIONAL BANNERS ================= */}
      <section className="ltn__banner-area py-4">
        <div className="container">
          <div className="row">
            <div className="col-md-6 mb-4">
              <ImageBanner
                title="Special Flower Offer"
                height={260}
                image={fiamaImages.backgrounds[1]}
              />
            </div>

            <div className="col-md-6 mb-4">
              <ImageBanner
                title="Beautiful Gift Collection"
                height={260}
                image={fiamaImages.backgrounds[2]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= TOP PRODUCTS ================= */}
      <section className="ltn__product-slider-area ltn__product-gutter pt-60 pb-40">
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

          <div className="row">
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

      {/* ================= FOUR FEATURES ================= */}
      <section className="ltn__feature-area mb-5">
        <div className="container">
          <div className="row ltn__feature-item-box-wrap ltn__feature-item-box-wrap-2 ltn__border section-bg-6 p-3">
            <FeatureItem
              index={0}
              title="Free shipping"
              description="On all orders over $49.00"
            />

            <FeatureItem
              index={1}
              title="15 days returns"
              description="Moneyback guarantee"
            />

            <FeatureItem
              index={2}
              title="Secure checkout"
              description="Protected by Paypal"
            />

            <FeatureItem
              index={3}
              title="Offer & gift here"
              description="On all orders over"
            />
          </div>
        </div>
      </section>

      {/* ================= BRAND LOGOS ================= */}
      <section className="ltn__brand-logo-area ltn__brand-logo-1 plr--5">
        <div className="container-fluid section-bg-1 py-4">
          <div className="row align-items-center justify-content-center">
            {Array.from({ length: 7 }, (_, index) => (
              <div className="col-6 col-sm-4 col-md-2 mb-3" key={index}>
                <div className="fiama-home-two-brand-box bg-white d-flex align-items-center justify-content-center">
                  <img
                    src={`/assets/img/brand-logo/${(index % 6) + 1}.png`}
                    alt={`Brand ${index + 1}`}
                    className="fiama-home-two-brand-image"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
