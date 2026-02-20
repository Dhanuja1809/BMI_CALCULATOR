import Raect from "react";
import { useState } from "react";
function Toggle() {
  const [dark, setDark] = useState("dark");
  return (
    <div
      style={{
        backgroundColor: dark === "dark" ? "black" : "white",
        color: dark == "dark" ? "white" : "black",
        height: "100vh",
      }}
    >
      <h1>Welcome to KCE </h1>
      <button onClick={() => setDark(dark === "dark" ? "light" : "dark")}>
        {dark == "dark" ? "light theme" : "dark theme"}
      </button>
    </div>
  );
}
export default Toggle;
