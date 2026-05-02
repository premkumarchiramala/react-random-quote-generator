import React, { useState } from "react";

const QuoteBox = () => {
  const quotes = [
    "Believe in yourself.",
    "Success starts with self-discipline.",
    "Never give up.",
    "Dream big and dare to fail.",
    "Push yourself, because no one else will."
  ];

  const [quote, setQuote] = useState(quotes[0]);

  const generateQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  const copyQuote = () => {
    navigator.clipboard.writeText(quote);
    alert("Quote copied!");
  };

  return (
    <div className="quote-box">
      <h1>Random Quote Generator</h1>
      <p>"{quote}"</p>

      <div className="buttons">
        <button onClick={generateQuote}>New Quote</button>
        <button onClick={copyQuote}>Copy Quote</button>
      </div>
    </div>
  );
};

export default QuoteBox;