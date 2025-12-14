
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay"; // ✅ Import autoplay styles (optional)
import { Pagination, Autoplay } from "swiper/modules"; // ✅ Import Autoplay

export default function Banner() {
  const slides = [
    "images/banner-img.png",
    "images/banner-img3.png",
    "images/banner-img4.png",
  ];

  return (
    <section id="banner" style={{ background: "#F9F3EC", padding: "40px 0" }}>
      <div className="container">
        <Swiper
          pagination={{ clickable: true }}
          modules={[Pagination, Autoplay]} // ✅ Add Autoplay here
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{
            delay: 3000, // ✅ Change every 1 second
            disableOnInteraction: false, // ✅ Keep autoplay after user interaction
          }}
          loop={true} // ✅ Infinite loop
        >
          {slides.map((src, index) => (
            <SwiperSlide key={index}>
              <div className="row align-items-center py-5">
                <div className="col-md-5">
                  <img src={src} className="img-fluid" alt={`Slide ${index}`} />
                </div>
                <div className="col-md-7 p-5 mb-5">
                  <div className="text-primary text-uppercase mb-4">
                    Save 10 - 20 % off
                  </div>
                  <h2 className="display-5 fw-normal">
                    Best destination for{" "}
                    <span className="text-primary">your pets</span>
                  </h2>
                  <a
                    href="#"
                    className="btn btn-outline-dark btn-lg text-uppercase fs-6 rounded-1 mt-3"
                  >
                    Shop now
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      className="mb-1 ms-2"
                    >
                      <use xlinkHref="#arrow-right" />
                    </svg>
                  </a>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

