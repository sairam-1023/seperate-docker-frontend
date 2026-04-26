import React, { useState } from "react";

function App() {
  const [area, setArea] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [price, setPrice] = useState(null);

  const handlePredict = async () => {
    const response = await fetch("https://seperate-docker.onrender.com/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      
      body: JSON.stringify({
        area: parseFloat(area),
        bedrooms: parseInt(bedrooms),
      }),
    });

    const data = await response.json();
    setPrice(data.predicted_price);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>House Price Predictor</h1>

      <input placeholder="Area" onChange={(e) => setArea(e.target.value)} />
      <br /><br />

      <input placeholder="Bedrooms" onChange={(e) => setBedrooms(e.target.value)} />
      <br /><br />

      <button onClick={handlePredict}>Predict</button>

      {price && <h2>Price: ${price}</h2>}
    </div>
  );
}

export default App;