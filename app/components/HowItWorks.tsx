import { FaLightbulb, FaLaptopCode, FaTools } from "react-icons/fa";

const steps = [
  {
    icon: <FaLightbulb className="text-5xl text-blue-600" />,
    title: "Concept",
    description:
      "Foundational knowledge for deep subject understanding.",
  },
  {
    icon: <FaLaptopCode className="text-5xl text-blue-600" />,
    title: "Application",
    description:
      "Practical implementation through real-world scenarios.",
  },
  {
    icon: <FaTools className="text-5xl text-blue-600" />,
    title: "Tools",
    description:
      "Resources and techniques for effective skill mastery.",
  },
];

export default function HowItWorks() {
  return (
    <section 
    id="how-it-works"
    className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
          How It Works
        </h2>

        <p className="text-center text-gray-600 mb-14">
          Our proven CAT Framework helps professionals master AI & ML.
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div
              key={step.title}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-blue-100 flex items-center justify-center mb-6">
                {step.icon}
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {step.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}