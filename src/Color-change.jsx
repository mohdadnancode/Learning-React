import { useState } from "react";
import "./Color-change.css";

function ColorChange() {
  const [color, setColor] = useState("");

  return (
    <>
      <input
        className="inputt"
        placeholder="Enter a color"
        onChange={(e) => setColor(e.target.value)}
      />
      <div
        className="box"
        style={{
          backgroundColor: color,
        }}
      >
        I"M A COLOR BOX
      </div>
    </>
  );
}

export default ColorChange;
