export default function CTA() {
  return (
    <section 
    className="py-24 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
      <div className="max-w-5xl mx-auto px-6 text-center">

        <h2 className="text-5xl font-bold">
          Ready to Upskill Your Team?
        </h2>

        <p className="mt-6 text-xl text-blue-100 max-w-3xl mx-auto">
          Schedule a free consultation with our experts and discover how
          Accredian can help your organization build future-ready talent.
        </p>

        <a href="#contact-form">
          <button className="mt-10 bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold shadow-lg hover:bg-gray-100 hover:shadow-2xl hover:scale-105 transition-all duration-300">
            Request Demo
          </button>
        </a>

      </div>
    </section>
  );
}