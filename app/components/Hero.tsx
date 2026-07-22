import Image from "next/image";

export default function Hero() {
  return (
    <section
    id="hero"
     className="bg-gradient-to-r from-white to-blue-50 pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div>
          <span className="inline-block bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-semibold">
            Enterprise Learning Solutions
          </span>

          <h1 className="mt-6 text-6xl font-extrabold leading-tight text-gray-900">
            Upskill Your <br />
            Workforce with{" "}
            <span className="text-blue-600">AI & ML</span> Expertise
          </h1>

          <p className="mt-6 text-xl text-gray-600">
            Empower your teams with industry-focused learning programs,
            expert mentorship, and measurable business outcomes.
          </p>

          <div className="mt-10 flex gap-5">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-2xl">
  Request Demo
</button>

            <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-xl transition">
              Learn More
            </button>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">
          <Image
            src="/hero.png"
            alt="Hero"
            width={750}
            height={500}
            priority
            className="rounded-3xl shadow-2xl"
          />
        </div>

      </div>
    </section>
  );
}