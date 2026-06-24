"use client";

import { useState } from "react";

export default function Home() {
  const [orderId, setOrderId] = useState("");
  const [response, setResponse] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const checkRefund = async () => {
    setLoading(true);

    const res = await fetch("/api/refund", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ orderId }),
    });

    const data = await res.json();

    setResponse(data);
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-lg w-[600px]">
        <h1 className="text-3xl font-bold mb-4 text-black">
          AI Refund Agent
        </h1>

        <input
          type="text"
          placeholder="Enter Order ID (e.g. ORD001)"
          className="border p-3 w-full rounded-lg text-black bg-white font-semibold"
          style={{ color: "black" }}
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
        />

        <button
          onClick={checkRefund}
          className="bg-blue-600 text-white px-4 py-3 rounded-lg mt-4 w-full"
        >
          {loading ? "Checking..." : "Check Refund"}
        </button>

        {response && (
          <div className="mt-6 border rounded-lg p-4">
            <h2 className="font-bold text-xl mb-2 text-black">
              Result
            </h2>

            <p className="text-black">
              Status:
              {response.approved ? " ✅ Approved" : " ❌ Rejected"}
            </p>

            <p className="mt-2 text-black">
              Reason: {response.reason}
            </p>

            {response.logs && (
  <div className="mt-4">
    <h3 className="font-bold text-black mb-2">
      Agent Reasoning
    </h3>

    <ul className="list-disc pl-5 text-black">
      {response.logs.map((log: string, index: number) => (
        <li key={index}>{log}</li>
      ))}
    </ul>
  </div>
)}
          </div>
        )}
      </div>
    </main>
  );
}