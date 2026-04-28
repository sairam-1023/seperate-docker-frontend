import React, { useState } from "react";
import Layout from "../components/Layout";

function Dashboard() {
  const [sqft, setSqft] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [bathrooms, setBathrooms] = useState("");
  const [price, setPrice] = useState(null);
  const [loading, setLoading] = useState(false);

  const predict = async () => {
    setLoading(true);

    const token = localStorage.getItem("token");

    const res = await fetch("https://seperate-docker.onrender.com/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        sqft_living: parseFloat(sqft),
        bedrooms: parseInt(bedrooms),
        bathrooms: parseFloat(bathrooms),
      }),
    });

    const data = await res.json();
    setPrice(data.predicted_price);
    setLoading(false);
  };

  return (
    <Layout>

      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="bg-white p-6 rounded-xl shadow w-96">

        <input className="border p-2 mb-3 w-full" placeholder="Sqft" onChange={(e) => setSqft(e.target.value)} />
        <input className="border p-2 mb-3 w-full" placeholder="Bedrooms" onChange={(e) => setBedrooms(e.target.value)} />
        <input className="border p-2 mb-3 w-full" placeholder="Bathrooms" onChange={(e) => setBathrooms(e.target.value)} />

        <button onClick={predict} className="bg-blue-600 text-white w-full p-2 rounded">
          {loading ? "Predicting..." : "Predict"}
        </button>

        {price && (
          <h2 className="mt-5 text-green-600 text-xl font-bold text-center">
            ${price}
          </h2>
        )}

      </div>

    </Layout>
  );
}

export default Dashboard;