import { useState, useEffect } from "react";

function App() {
  const [text, setText] = useState("");
  const [status, setStatus] = useState("Not Saved");

  useEffect(() => {
    setStatus("Saving...");

    const timeout = setTimeout(() => {
      setStatus("Saved!");
    }, 2000);

    return () => clearTimeout(timeout);
  }, [text]);

  return (
    <div>
      <h1>Auto Save App</h1>
      <textarea 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="Start typing..."
      />
      <p>Status: {status}</p>
    </div>
  );
}

export default App;
