export default function Projects() {
  return (
    <section id="projects" className="px-12 py-24">
      <h3 className="text-4xl font-bold mb-12 border-b-2 border-gray-800 inline-block pb-2">Projects</h3>
      <div className="grid md:grid-cols-3 gap-10">
        {[1, 2, 3].map((project) => (
          <div
            key={project}
            className="bg-[#141414] p-6 rounded-2xl shadow-md hover:shadow-gray-500/20 transition-transform hover:-translate-y-2 cursor-pointer group relative overflow-hidden"
          >
            <div className="h-44 bg-gradient-to-br from-gray-700 to-black rounded-xl mb-4 group-hover:opacity-80 transition"></div>
            <h4 className="text-2xl font-semibold mb-2 group-hover:text-gray-200 transition">Project {project}</h4>
            <p className="text-gray-400 text-sm">A futuristic project showcasing design and functionality.</p>
          </div>
        ))}
      </div>
    </section>
  );
}
