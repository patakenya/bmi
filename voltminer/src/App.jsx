import { useState } from "react";

const App = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState("");
  const [message, setMessage] = useState("");

  const calculateBmi = () => {
    if (height === "" || weight === "") {
      alert("Please enter a valid height and weight");
      return;
    }

    let heightInMeters = height / 100;
    let bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(2);
    setBmi(bmiValue);

    let category = "";

    if (bmiValue < 18.5) {
      category = "Underweight";
    } else if (bmiValue >= 18.5 && bmiValue < 24.9) {
      category = "Normal weight";
    } else if (bmiValue >= 25 && bmiValue < 29.9) {
      category = "Overweight";
    } else {
      category = "Obesity";
    }

    setMessage(`Your BMI is ${bmiValue}, you are ${category}`);
  };

  return (
    <div className="container">
      <h1>BMI CALCULATOR</h1>

      <label>Height (cm)</label>
      <input
        type="number"
        placeholder="Enter height in cm"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />

      <label>Weight (kg)</label>
      <input
        type="number"
        placeholder="Enter weight in kg"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      <button onClick={calculateBmi}>CALCULATE BMI</button>

      <div className="result">
        <h2>{bmi}</h2>
        <p>{message}</p>
      </div>
    </div>
  );
};

export default App;
