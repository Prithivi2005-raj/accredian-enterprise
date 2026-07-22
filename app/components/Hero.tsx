export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center bg-gradient-to-r from-blue-600 to-indigo-700 text-white"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        <div>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Upskill Your Workforce with AI & Technology
          </h1>

          <p className="mt-6 text-lg text-gray-200">
            Enterprise learning solutions designed for modern businesses.
            Empower your teams with industry-ready skills.
          </p>

          <div className="mt-8 flex gap-4">

           <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition">
  Request Demo
</button>

<button className="border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-blue-600 transition">
  Learn More
</button>

          </div>

        </div>

        <div className="flex justify-center">

          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700"
            alt="Team Learning"
            className="rounded-xl shadow-2xl"
          />

        </div>

      </div>
    </section>
  );
}