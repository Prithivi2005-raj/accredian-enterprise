const steps = [
  {
    title: "1. Consultation",
    desc: "Understand your organization's learning goals.",
  },
  {
    title: "2. Skill Assessment",
    desc: "Identify skill gaps and required competencies.",
  },
  {
    title: "3. Learning Plan",
    desc: "Create a customized learning roadmap.",
  },
  {
    title: "4. Training & Certification",
    desc: "Deliver expert-led training with certification.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          How It Works
        </h2>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div
              key={step.title}
              className="bg-gray-50 p-6 rounded-xl shadow text-center"
            >
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                ✓
              </div>

              <h3 className="font-bold text-xl mb-3">
                {step.title}
              </h3>

              <p className="text-gray-600">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}