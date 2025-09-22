import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import 'swiper/css/autoplay';
import { Autoplay } from 'swiper/modules';

function Banner() {
  const images = [
    "/images/banner1.jpg",
    "/images/banner2.jpg",
    "/images/banner3.jpg",
  ];
  return (
    <div className="w-full max-w-4xl shadow-md">
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 3000 }}
        loop={true}
        spaceBetween={20}
        slidesPerView={1}
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <img src={img} alt={`Banner ${index + 1}`} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default Banner;
