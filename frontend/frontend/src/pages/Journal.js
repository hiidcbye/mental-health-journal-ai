import { useState } from "react";

function Journal() {
  const [text, setText] = useState("");
  const [emotion, setEmotion] = useState("");

  const analyzeEmotion = () => {
    if (text.trim() === "") {
      alert("Please write something first");
      return;
    }

    // TEMPORARY fake emotion (frontend only)
    setEmotion("Happy 😊");
  };

  return (
    <div>
      <h2>Daily Journal</h2>

      <textarea
        rows="6"
        cols="50"
        placeholder="Write how you feel today..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <p>Characters typed: {text.length}</p>

      <br />

      <button onClick={analyzeEmotion}>
        Analyze Emotion
      </button>

      {emotion && (
        <h3>Detected Emotion: {emotion}</h3>
      )}
    </div>
  );
}

export default Journal;
