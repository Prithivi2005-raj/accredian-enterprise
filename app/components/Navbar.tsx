export default function Navbar() {
  return (
    <nav className="bg-white shadow fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Accredian</h1>
        <ul className="flex space-x-6">
          <li><a href="#hero">Home</a></li>
          <li><a href="#stats">Stats</a></li>
          <li><a href="#clients">Clients</a></li>
          <li><a href="#edge">Accredian Edge</a></li>
          <li><a href="#cat">CAT</a></li>
          <li><a href="#howitworks">How It Works</a></li>
          <li><a href="#faqs">FAQs</a></li>
          <li><a href="#testimonials">Testimonials</a></li>
        </ul>
      </div>
    </nav>
  );
}
