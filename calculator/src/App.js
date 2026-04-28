import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const clearInput = () => {
    setInput("");
  };

  const calculateResult = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="bg-dark min-vh-100 d-flex justify-content-center align-items-center">
      <div className="card p-4 shadow" style={{ width: "300px" }}>
        
        {/* Display */}
        <input
          type="text"
          className="form-control mb-3 text-end"
          value={input}
          readOnly
        />

        {/* Buttons */}
        <div className="row g-2">

          {["7","8","9","/"].map((btn) => (
            <div className="col-3" key={btn}>
              <button className="btn btn-secondary w-100" onClick={() => handleClick(btn)}>
                {btn}
              </button>
            </div>
          ))}

          {["4","5","6","*"].map((btn) => (
            <div className="col-3" key={btn}>
              <button className="btn btn-secondary w-100" onClick={() => handleClick(btn)}>
                {btn}
              </button>
            </div>
          ))}

          {["1","2","3","-"].map((btn) => (
            <div className="col-3" key={btn}>
              <button className="btn btn-secondary w-100" onClick={() => handleClick(btn)}>
                {btn}
              </button>
            </div>
          ))}

          {["0",".","=","+"].map((btn) => (
            <div className="col-3" key={btn}>
              <button
                className={`btn w-100 ${btn === "=" ? "btn-success" : "btn-secondary"}`}
                onClick={btn === "=" ? calculateResult : () => handleClick(btn)}
              >
                {btn}
              </button>
            </div>
          ))}

          {/* Clear */}
          <div className="col-12">
            <button className="btn btn-danger w-100 mt-2" onClick={clearInput}>
              Clear
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;