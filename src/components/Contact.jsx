export default function Contact() {
  return (
    <section id="contact" className="px-12 py-24 bg-[#0d0d0d] text-center relative">
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-gray-700/10 rounded-full blur-3xl"></div>
      <h3 className="text-4xl font-bold mb-8 border-b-2 border-gray-800 inline-block pb-2">Let’s Connect</h3>
      <p className="text-gray-400 mb-8 max-w-xl mx-auto text-lg">
        Interested in working together or discussing new ideas? Let’s create something futuristic.
      </p>
      <a
        href="mailto:youremail@example.com"
        className="bg-gradient-to-r from-gray-200 to-white text-black px-8 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform"
      >
        Say Hello
      </a>
    </section>
  );
}
