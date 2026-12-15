
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

export default function BrandLogoCarousel() {
  return (
    <section className="fiama-portfolio-brands bg-light py-4">
      <div className="container-fluid">
        <Swiper
          modules={[Autoplay]}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          loop
          speed={600}
          spaceBetween={25}
          breakpoints={{
            0: { slidesPerView: 2 },
            576: { slidesPerView: 3 },
            768: { slidesPerView: 5 },
            1200: { slidesPerView: 7 },
          }}
        >
          {[1, 2, 3, 4, 5, 6, 1, 2].map((logo, index) => (
            <SwiperSlide key={`${logo}-${index}`}>
              <div className="fiama-brand-logo">
                <img
                  src={`/assets/img/brand-logo/${logo}.png`}
                  alt={`Fiama partner brand ${logo}`}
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
