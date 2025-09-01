export default function About() {
  return (
    <section id="about" className="px-12 py-24 bg-[#0d0d0d] relative">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-60 h-60 bg-cyan-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>

      {/* Section Title */}
      <h3 className="text-4xl font-bold mb-12 border-b-2 border-gray-800 inline-block pb-2">
        About Me
      </h3>

      {/* Subtitle */}
      <h4 className="text-xl text-cyan-400 font-semibold mb-6">
        Who I Am
      </h4>

      {/* Content */}
      <div className="max-w-4xl text-gray-300 space-y-6 text-lg leading-relaxed">
        <p>
          I’m a <span className="text-cyan-400 font-medium">frontend developer</span> 
          passionate about crafting sleek, futuristic, and user-friendly digital experiences.  
          My approach blends <span className="text-purple-400 font-medium">design and code</span>, 
          allowing me to transform creative ideas into interactive realities.
        </p>

        <p>
          My toolkit includes <span className="text-cyan-400">React</span>, 
          <span className="text-sky-400"> TailwindCSS</span>, and modern frameworks that help me 
          build responsive, accessible, and high-performance applications.  
          I thrive on turning <span className="text-purple-400">complex problems</span> into 
          elegant solutions while keeping design at the core of development.
        </p>

        <p>
          Beyond coding, I’m constantly exploring <span className="text-cyan-300">new tools, 
          design trends, and technologies</span> to stay ahead in the evolving world of web 
          development. My mission is to create work that feels not only modern—but timeless.
        </p>
      </div>
    </section>
  );
}
