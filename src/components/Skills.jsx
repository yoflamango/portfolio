<section id="skills" className="px-6 md:px-16 py-24">
  <h3 className="text-4xl font-bold mb-12 border-b-2 border-gray-800 inline-block pb-2">
    Skills & Tools
  </h3>

  {/* Added padding-top here to move carousel down */}
  <div className="flex justify-center items-center pt-16">
    <Swiper
      modules={[Autoplay, Pagination]}
      spaceBetween={50}
      slidesPerView={2}
      breakpoints={{
        640: { slidesPerView: 3 },
        1024: { slidesPerView: 4 },
      }}
      autoplay={{ delay: 2000, disableOnInteraction: false }}
      pagination={{
        clickable: true,
        el: ".custom-pagination",
      }}
      className="pb-20 w-full max-w-6xl"
    >
      {skills.map((skill) => (
        <SwiperSlide key={skill.name}>
          <div className="group flex flex-col items-center justify-center text-center px-4">
            {/* Icon */}
            <div className="transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6">
              {skill.icon}
            </div>
            {/* Label */}
            <h4 className="mt-4 text-lg md:text-xl font-semibold text-gray-100 
              transition-colors duration-300 group-hover:text-cyan-400">
              {skill.name}
            </h4>
            {/* Description */}
            <p className="mt-1 text-sm text-gray-400">
              {skill.desc}
            </p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  </div>

  {/* Custom Pagination Dots */}
  <div className="custom-pagination flex justify-center mt-6 gap-2"></div>
</section>
