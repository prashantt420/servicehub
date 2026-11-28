
"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What is ServiceHub?",
    answer:
      "ServiceHub helps you find and arrange essential home services, including pest control, solar panel cleaning, doorstep car cleaning and home maintenance.",
  },
  {
    question: "Which areas does ServiceHub serve?",
    answer:
      "Our initial service areas in Surat include Adajan, Vesu, Pal and Althan. Service availability may vary depending on the location and service.",
  },
  {
    question: "How do I book a service?",
    answer:
      "Select the service you need, share your requirements and contact details, and submit your booking request. Our team will coordinate the next steps with you.",
  },
  {
    question: "Which services can I book?",
    answer:
      "You can explore services such as pest control, solar panel cleaning, doorstep car cleaning, home cleaning, AC servicing, plumbing, electrical work and more.",
  },
  {
    question: "Can I book multiple services?",
    answer:
      "You can request multiple services. Their availability and scheduling will be confirmed separately based on your requirements.",
  },
  {
    question: "How much do the services cost?",
    answer:
      "Pricing depends on the service, property size and work required. Confirm the applicable price and scope before proceeding with a booking.",
  },
  {
    question: "Can I choose a preferred date and time?",
    answer:
      "You can share your preferred date and time when submitting your request. The final slot depends on service availability.",
  },
  {
    question: "How will I know my booking is confirmed?",
    answer:
      "After submitting your request, our team will contact you to coordinate the service details and confirmation.",
  },
  {
    question: "Can I cancel or reschedule a booking?",
    answer:
      "Contact the ServiceHub team as early as possible if you need to change or cancel a booking. Any applicable cancellation terms will be communicated during booking.",
  },
  {
    question: "How are service professionals selected?",
    answer:
      "ServiceHub works with local service providers. Ask our team about the provider, experience and verification details relevant to your requested service before confirming.",
  },
  {
    question: "What if I have an issue with a service?",
    answer:
      "Contact our team with your booking details and explain the issue. We can help you coordinate with the relevant service provider.",
  },
  {
    question: "How can I contact ServiceHub?",
    answer:
      "Use the contact or booking section on our website to send your details and service enquiry. Our team can guide you through the next steps.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="faq-section" id="faqs">
      <div className="faq-container">

        <div className="faq-heading">
          <span className="faq-eyebrow">FAQ'S</span>
          <h2>Frequently Asked Questions</h2>
          <p>
            Got questions? Find answers to the things
            you might want to know about ServiceHub.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                className={`faq-item ${isOpen ? "is-open" : ""}`}
                key={faq.question}
              >
                <button
                  className="faq-question"
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                >
                  <span>{faq.question}</span>

                  <span className="faq-chevron" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path
                        d="m6 9 6 6 6-6"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>

                <div
                  className="faq-answer"
                  aria-hidden={!isOpen}
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                  }}
                >
                  <div className="faq-answer-inner">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
