import { useState } from "react";
import api from "../api";
import Navbar from "./Navbar";

function AIChat() {

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const askAI = async () => {

    if (!question.trim()) return;

    setLoading(true);

    try {

      const response = await api.post("/ask", {
        question: question
      });

      setAnswer(response.data.answer);

    } catch (error) {

      console.error(error);
      setAnswer("Unable to get response from AI.");

    }

    setLoading(false);

  };

  return (

    <div className="dashboard-layout">

      <Navbar />

      <div className="main-content">

        <h1>AI Supply Chain Copilot</h1>

        <p>
          Ask questions about your company documents.
        </p>

        <textarea
          rows="5"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Example: What is the inventory policy?"
          style={{
            width: "100%",
            padding: "15px",
            fontSize: "16px",
            borderRadius: "10px",
            marginTop: "20px"
          }}
        />

        <br />
        <br />

        <button
          onClick={askAI}
          style={{
            padding: "12px 25px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          Ask AI
        </button>

        <br />
        <br />

        {loading && <h3>Thinking...</h3>}

        {answer && (

          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
            }}
          >
            <h2>Answer</h2>

            <p>{answer}</p>

          </div>

        )}

      </div>

    </div>

  );
}

export default AIChat;