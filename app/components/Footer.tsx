import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">

        {/* Left Section */}
        <div>
          <h2 className="text-3xl font-bold text-white mb-4">
            Enquire Now
          </h2>

          <p className="text-lg text-gray-400">
            Speak with Our Advisor
          </p>

          <h3 className="text-2xl font-semibold text-blue-400 mt-6">
            Prithivi Raj Sharma
          </h3>
        </div>

        {/* Middle Section */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Quick Links
          </h3>

          <ul className="space-y-3">
            <li>
              <a href="#hero" className="hover:text-blue-400 transition">
                About
              </a>
            </li>

            <li>
              <a href="#clients" className="hover:text-blue-400 transition">
                Projects
              </a>
            </li>

            <li>
              <a href="#testimonials" className="hover:text-blue-400 transition">
                Portfolio
              </a>
            </li>

            <li>
              <a href="#contact-form" className="hover:text-blue-400 transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Right Section */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Contact Information
          </h3>

          <div className="space-y-4">

            <div className="flex items-center gap-3">
              <Mail className="text-blue-400" size={20} />
              <span>prithivirajsharma@gmail.com</span>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="text-blue-400" size={20} />
              <span>+91 XXXXX XXXXX</span>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="text-blue-400 mt-1" size={20} />
              <span>
                Raipur,
                <br />
                Chhattisgarh, India
              </span>
            </div>

          </div>
        </div>

      </div>

      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-gray-500">
        © 2026 Prithivi Raj Sharma. All Rights Reserved.
      </div>
    </footer>
  );
}