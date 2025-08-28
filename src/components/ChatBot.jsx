import React, { useState, useEffect } from "react";
import { X, MessageCircle } from "lucide-react";

const initialBotMessage = "Hi! Welcome to V-Solution. Please enter your email to start.";

const optionsAfterEmail = [
  { label: "Services", response: "We offer Web Development, Mobile Apps, Cyber Security, and Business Consultancy." },
  { label: "Portfolio", response: "You can check our projects in the Portfolio section." },
  { label: "Contact", response: "You can contact us via the Contact page or call us at +91-1234567890." },
];

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ from: "bot", text: initialBotMessage }]);
  const [input, setInput] = useState("");
  const [emailVerified, setEmailVerified] = useState(false);

  // Automatically open chatbot after 10 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(true);
    }, 10000); // 10000ms = 10 seconds

    return () => clearTimeout(timer); // Cleanup
  }, []);

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages([...messages, { from: "user", text: input }]);

    if (!emailVerified) {
      const emailRegex = /\S+@\S+\.\S+/;
      if (emailRegex.test(input)) {
        setEmailVerified(true);
        setTimeout(() => {
          setMessages(prev => [
            ...prev,
            { from: "bot", text: `Thanks! Your email is verified. How can I help you today?` },
          ]);
        }, 500);
      } else {
        setTimeout(() => {
          setMessages(prev => [
            ...prev,
            { from: "bot", text: `Hmm, that doesn't look like a valid email. Please enter a valid email.` },
          ]);
        }, 500);
      }
    } else {
      const option = optionsAfterEmail.find(
        o => o.label.toLowerCase() === input.toLowerCase()
      );
      setTimeout(() => {
        setMessages(prev => [
          ...prev,
          { from: "bot", text: option ? option.response : "Sorry, I didn't understand. Please select an option below." },
        ]);
      }, 500);
    }

    setInput("");
  };

  const handleOptionClick = (option) => {
    setMessages([...messages, { from: "user", text: option.label }]);
    setTimeout(() => {
      setMessages(prev => [...prev, { from: "bot", text: option.response }]);
    }, 500);
  };

  return (
    <div>
      {/* Floating Chat Icon */}
      <div
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg cursor-pointer z-50"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </div>

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-20 right-6 w-80 bg-white rounded-lg shadow-xl z-50 flex flex-col">
          <div className="bg-green-500 text-white p-3 rounded-t-lg font-semibold text-center">
            Chat with us
          </div>

          <div className="p-4 flex-1 flex flex-col gap-2 overflow-y-auto max-h-96">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`p-2 rounded-lg text-sm max-w-xs ${
                  msg.from === "bot" ? "bg-gray-200 self-start" : "bg-green-100 self-end"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {emailVerified && (
            <div className="p-2 flex flex-wrap gap-2 border-t border-gray-200">
              {optionsAfterEmail.map((option, index) => (
                <button
                  key={index}
                  className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm hover:bg-green-200 transition"
                  onClick={() => handleOptionClick(option)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}

          <div className="flex p-3 gap-2 border-t border-gray-200">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSend()}
              placeholder={emailVerified ? "Type your message..." : "Enter your email..."}
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
            />
            <button
              onClick={handleSend}
              className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition text-sm"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBot;
