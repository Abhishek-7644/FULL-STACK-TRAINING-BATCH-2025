
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

import 'swiper/css';

const brandLogos = [1, 2, 3, 4, 5, 6];

export default function BrandLogoSection() {
  return (
    <section className="fiama-brand-section">
      <div className="container-fluid">
        <Swiper
          modules={[Autoplay]}
          loop={true}
          speed={700}
          spaceBetween={30}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            0: {
              slidesPerView: 2,
            },
            576: {
              slidesPerView: 3,
            },
            768: {
              slidesPerView: 4,
            },
            992: {
              slidesPerView: 5,
            },
            1200: {
              slidesPerView: 6,
            },
          }}
        >
          {brandLogos.map((logo) => (
            <SwiperSlide key={logo}>
              <div className="fiama-brand-logo">
                <img
                  src={`/assets/img/brand-logo/${logo}.png`}
                  alt={`Brand logo ${logo}`}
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
