import { useState } from "react";
function App() {
  const [color, setColor] = useState("🤍");
  const changeColor = () => {
    setColor(color === "🤍" ? "❤️" : "🤍");
  };
  return (
    <>
      <button onClick={changeColor}>{color}</button>
    </>
  );
}
export default App;