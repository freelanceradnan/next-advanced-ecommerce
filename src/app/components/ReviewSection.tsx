"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination, EffectFade } from "swiper/modules";
export interface ReviewData{
    id:number,
    name:string,
    rating:number,
    description:string,
    subRole:string
}
import Title from "./Title";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import { DummyReviewsData } from "../db/ReviewDummy";
import { Star } from "lucide-react";



export default function ReviewSection() {
  return (
  <section className="mx-auto w-full max-w-[1400px] px-4 py-4">
    <Title text={'text-center'}>Loved by 50K Plus Customers</Title>
  <div className="flex flex-col gap-3 lg:flex-row lg:gap-4 py-10">
    <Swiper
      modules={[Autoplay, Navigation]}
      loop
      speed={600}
      spaceBetween={12}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
      navigation
      pagination={{ clickable: true }}
      breakpoints={{
        0: { slidesPerView: 1, spaceBetween: 12 },
        640: { slidesPerView: 2, spaceBetween: 12 },
        1024: { slidesPerView: 3, spaceBetween: 16 },
        // 1280: { slidesPerView: 4, spaceBetween: 16 },
      }}
      className="hero-swiper w-full overflow-hidden rounded-2xl  bg-[#F9F9F9] border-"
    >
      {DummyReviewsData.map((s) => (
        <SwiperSlide key={s.id} className="!h-full min-h-70">
          <div className="flex h-full flex-col justify-between rounded-xl border-[#EAE2D5] border bg-white p-6 shadow-xs">
            {/* Middle: Review Text */}
            <p className="line-clamp-3 text-[14px] leading-relaxed text-gray-700 sm:text-sm">
              "{s.description}"
            </p>

            {/* Top: Rating & Role */}
            <div className="flex items-center justify-between gap-1.5 py-3">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, idx) => (
                  <Star
                    key={idx}
                    className={`h-3.5 w-3.5 ${
                      idx < Math.round(s.rating)
                        ? "fill-[#E7C22D] text-[#E7C22D]"
                        : "fill-gray-200 text-gray-200"
                    }`}
                  />
                ))}
              
              </div>

              
            </div>

            
            {/* Bottom: Reviewer */}
            <div className="flex items-center gap-2.5 border-t border-gray-100 py-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5E8D4] text-xs font-bold text-[#7A8579]">
                {s.name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <h2 className="truncate text-[14px] font-semibold text-gray-900 sm:text-sm">
                  {s.name}
                </h2>
                <p className="text-[11px] text-gray-500">Customer</p>
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  </div>
</section>
  );
}