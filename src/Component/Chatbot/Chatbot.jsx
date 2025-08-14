import { useState } from "react";
import "../../Style/Chatbot.css";

const faqData = {
  SEO: [
    { "question": "What is SEO?", "answer": "SEO stands for Search Engine Optimization..." },
    { "question": "How does SEO work?", "answer": "SEO uses different techniques to improve website visibility..." }
  ],
  "Web Development": [
    { "question": "What is Web Development?", "answer": "Web development is the process of building websites..." },
    { "question": "What is Frontend & Backend?", "answer": "Frontend is the UI, backend is the server logic..." }
  ],
  "Web Design": [
    { "question": "What is Web Design?", "answer": "Web design refers to the visual and UX design of a website..." },
    { "question": "What is Responsive Design?", "answer": "A design that looks good on all devices..." }
  ]
};

export default function FAQChatbot() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [openQuestion, setOpenQuestion] = useState(null);
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  return (
    <div>
      <div className="chatbot-toggle fixed" onClick={() => setIsChatbotOpen(!isChatbotOpen)}>
        {isChatbotOpen ? "✖" : "💬"}
      </div>
      
      {isChatbotOpen && (
        <div className="chatbot-container fixed">
          <div className="category-buttons">
            {Object.keys(faqData).map((category) => (
              <button key={category} onClick={() => setSelectedCategory(category)}>
                {category}
              </button>
            ))}
          </div>
          {selectedCategory && (
            <div className="faq-list">
              {faqData[selectedCategory].map((faq, index) => (
                <div key={index} className="faq-item">
                  <p className="question" onClick={() => setOpenQuestion(openQuestion === index ? null : index)}>
                    {faq.question}
                  </p>
                  {openQuestion === index && <p className="answer">{faq.answer}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
