export default function Hero() {
  return (
    <section
      id="hero"
      className="flex flex-col-reverse md:flex-row items-center justify-between min-h-screen px-6 md:px-16 bg-black text-white"
    >
      {/* === Left Side: Text Content === */}
      <div className="text-center md:text-left max-w-xl">
        <p className="text-gray-400 mb-4 tracking-widest text-sm md:text-base uppercase">
          Hi, I’m
        </p>

        <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-gray-100 via-gray-300 to-gray-500 bg-clip-text text-transparent">
          Malfoy De Vera
        </h1>

        <h2 className="mt-4 text-2xl md:text-3xl font-medium text-gray-400">
          Frontend Developer & Designer
        </h2>

        <p className="mt-6 text-gray-500 leading-relaxed">
          I craft clean and modern web applications with React, TailwindCSS, and
          futuristic UI design. Always curious, always building.
        </p>

        {/* Call to actions */}
        <div className="mt-10 flex gap-6 justify-center md:justify-start">
          <a
            href="#projects"
            className="px-6 py-3 bg-white text-black font-semibold rounded-full shadow-md hover:shadow-gray-500/40 hover:scale-105 transition-transform duration-300"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-gray-700 text-gray-300 font-semibold rounded-full hover:bg-gray-800 hover:text-white hover:scale-105 transition-transform duration-300"
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* === Right Side: Image === */}
      <div className="mb-12 md:mb-0">
        <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-gray-800 shadow-lg shadow-gray-900/50 hover:scale-105 transition-transform duration-500">
          <img
            src="/profile.png" // 👈 replace this with your picture in /public folder
            alt="Profile"
            className="object-cover w-full h-full"
          />
          {/* Futuristic glowing ring */}
          <div className="absolute inset-0 rounded-full border-2 border-gray-600 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
