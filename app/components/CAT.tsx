const steps = [
  {
    title: "Concept",
    desc: "Foundational knowledge for deep subject understanding.",
  },
  {
    title: "Application",
    desc: "Practical implementation through real-world scenarios.",
  },
  {
    title: "Tools",
    desc: "Resources and techniques for effective skill mastery.",
  },
];

export default function CAT() {
  return (
    <section
    id="cat-framework"
    className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
          CAT Framework
        </h2>

        <p className="text-center text-gray-600 mb-14">
          Our structured learning methodology ensures practical and lasting
          knowledge.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {steps.map((step, index) => (
            <div
              key={step.title}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 p-8 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                {index + 1}
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {step.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {step.desc}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}