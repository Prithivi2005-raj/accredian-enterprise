export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <a href="#hero" className="text-2xl font-bold text-blue-600">
          Accredian
        </a>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-gray-700 font-medium">

          <a href="#hero" className="hover:text-blue-600 transition">
            Home
          </a>

          <a href="#stats" className="hover:text-blue-600 transition">
            Trusted By
          </a>

          <a href="#clients" className="hover:text-blue-600 transition">
            Clients
          </a>

          <a href="#edge" className="hover:text-blue-600 transition">
            Why Accredian
          </a>

          <a href="#cat" className="hover:text-blue-600 transition">
            CAT Framework
          </a>

          <a href="#how-it-works" className="hover:text-blue-600 transition">
            How It Works
          </a>

          <a href="#faqs" className="hover:text-blue-600 transition">
            FAQs
          </a>

          <a href="#testimonials" className="hover:text-blue-600 transition">
            Testimonials
          </a>

          <a
            href="#contact-form"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Contact
          </a>

        </nav>

      </div>
    </header>
  );
}