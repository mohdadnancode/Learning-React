import { useState } from "react";
import "./Color-change-btn.css";

function ColorChangeBtn() {
  const [color, setColor] = useState("");

  function handleMouseDown(newColor) {
    setColor(newColor);
  }

  function handleMouseUp() {
    setColor("");
  }

  return (
    <>
      <h1>HOLD THE BUTTON TO COLOR THE BOX!!</h1>
      <div  className="main">
        <button
          onMouseDown={() => handleMouseDown("red")}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          RED
        </button>
        <button
          onMouseDown={() => handleMouseDown("green")}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          GREEN
        </button>
        <button
          onMouseDown={() => handleMouseDown("blue")}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          BLUE
        </button>
      </div>
      <div className="box" style={{ backgroundColor: color }}>
        HI I"M A COLOR BOX
      </div>
    </>
  );
}

export default ColorChangeBtn;

