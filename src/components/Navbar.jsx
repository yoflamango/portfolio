


export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-12 py-6 border-b border-gray-800 backdrop-blur-lg bg-black/30 sticky top-0 z-50">
      <h1 className="text-2xl font-extrabold tracking-widest text-white hover:text-gray-400 transition">DEV//PORT</h1>
      <ul className="flex space-x-8 text-gray-400 uppercase text-sm tracking-wide">
        <li className="hover:text-white transition-colors cursor-pointer">Home</li>
        <li className="hover:text-white transition-colors cursor-pointer">About</li>
        <li className="hover:text-white transition-colors cursor-pointer">Skills</li>
        <li className="hover:text-white transition-colors cursor-pointer">Projects</li>
        <li className="hover:text-white transition-colors cursor-pointer">Contact</li>
      </ul>
    </nav>
  );
}
