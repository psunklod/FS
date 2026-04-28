import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
function App() {
  const faqs = [
    {
      question: "What is this application?",
      answer: "This is an event registration system built using React and Node.js.",
    },
    {
      question: "How do I register for an event?",
      answer: "Select an event, fill your details, and click register.",
    },
    {
      question: "Can I register multiple times?",
      answer: "No, duplicate registrations for the same email are restricted.",
    },
    {
      question: "How can I view participants?",
      answer: "Participants are displayed in the dashboard once registered.",
    },
  ];

  return (
    <div className="bg-light min-vh-100 p-4">
      <div className="container">

        <h3 className="text-center mb-4">FAQ</h3>

        <div className="accordion" id="faqAccordion">

          {faqs.map((faq, index) => (
            <div className="accordion-item" key={index}>

              <h2 className="accordion-header">
                <button
                  className={`accordion-button ${index !== 0 ? "collapsed" : ""}`}
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#faq${index}`}
                >
                  {faq.question}
                </button>
              </h2>

              <div
                id={`faq${index}`}
                className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">
                  {faq.answer}
                </div>
              </div>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default App;