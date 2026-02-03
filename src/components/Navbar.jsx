export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-bg/80 backdrop-blur border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
        <h1 className="text-accent font-bold text-lg">
          Sakthi Sanjuktha
        </h1>

        <div className="hidden md:flex gap-6 text-sm text-gray-300">
          <a href="#about" className="hover:text-accent">About</a>
          <a href="#skills" className="hover:text-accent">Skills</a>
          <a href="#education" className="hover:text-accent">Education</a>
          <a href="#certifications" className="hover:text-accent">Certifications</a>
          <a href="#projects" className="hover:text-accent">Projects</a>
          <a href="#contact" className="hover:text-accent">Contact</a>
        </div>
      </div>
    </nav>
  );
}
