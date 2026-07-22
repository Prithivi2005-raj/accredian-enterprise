"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Can training be customized?",
    answer: "Yes. Every program is tailored to business needs.",
  },
  {
    question: "Are certifications included?",
    answer: "Yes. Learners receive industry-recognized certificates.",
  },
  {
    question: "Is it suitable for beginners?",
    answer: "Yes. Programs are available for all experience levels.",
  },
];

export default function FAQs() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 bg-gray-100">
      <div className="max-w-3xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Frequently Asked Questions
        </h2>

        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow mb-4"
          >
            <button
              onClick={() =>
                setOpen(open === index ? null : index)
              }
              className="w-full flex justify-between p-5 font-semibold"
            >
              {faq.question}
              <span>{open === index ? "-" : "+"}</span>
            </button>

            {open === index && (
              <p className="px-5 pb-5 text-gray-600">
                {faq.answer}
              </p>
            )}
          </div>
        ))}

      </div>
    </section>
  );
}