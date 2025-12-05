import React, { useState } from "react";

const Bmi = () => {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [result, setResult] = useState(null);

  const calculate = () => {
    
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);

    if (!w || !h) {
      setResult("Please enter valid values!");
      return;
    }

    const bmi = (w / (h * h)).toFixed(2);
    let category = "";

    if (bmi < 18.5) category = "Underweight";
    else if (bmi >= 18.5 && bmi < 24.9) category = "Normal weight";
    else if (bmi >= 25 && bmi < 29.9) category = "Overweight";
    else category = "Obese";

    setResult(`Your BMI is ${bmi} (${category})`);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>BMI Calculator</h1>

      <label>Enter Weight (kg): </label>
      <input
        type="number"
        className="input"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
        placeholder="e.g. 60"
      />
      <br/>
                
      <label>Enter Height (cm): </label>
      <input
        type="number"
        className="input"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
        placeholder="e.g. 170"
      />
      <br />

      <button type="button" onClick={calculate} style={styles.button}>
        Calculate
      </button>

      <h3>Result:</h3>
      <p style={styles.result}>{result}</p>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    marginTop: "40px",
    fontFamily: "Poppins, sans-serif",
  },
  title: {
    color: "#2c3e50",
  },
  button: {
    marginTop: "10px",
    padding: "8px 16px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#5563DE",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
  },
  result: {
    marginTop: "10px",
    fontSize: "18px",
    fontWeight: "500",
    color: "#333",
  },
};

export default Bmi;
