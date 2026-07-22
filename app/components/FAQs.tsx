"use client";

import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const faqs = [
  {
    question: "What training programs do you offer?",
    answer:
      "We provide AI, Machine Learning, Data Science, Cloud Computing, Full Stack Development, and Leadership training programs tailored for enterprises.",
  },
  {
    question: "Are the courses customized for organizations?",
    answer:
      "Yes. Every learning program is customized according to your company's goals, employees' skill levels, and industry requirements.",
  },
  {
    question: "Do you provide certificates?",
    answer:
      "Yes. Participants receive industry-recognized certificates after successfully completing the training program.",
  },
  {
    question: "Can training be conducted online?",
    answer:
      "Absolutely. We offer both online and offline instructor-led sessions with hands-on projects and mentoring.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section 
    id="faqs"
    className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
          Frequently Asked Questions
        </h2>

        <p className="text-center text-gray-600 mb-12">
          Everything you need to know about our enterprise learning solutions.
        </p>

        {/* FAQ Cards */}
        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-6 text-left"
              >
                <span className="text-lg font-semibold text-gray-900">
                  {faq.question}
                </span>

                {openIndex === index ? (
                  <FaChevronUp className="text-blue-600" />
                ) : (
                  <FaChevronDown className="text-blue-600" />
                )}
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-gray-600 leading-7">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}