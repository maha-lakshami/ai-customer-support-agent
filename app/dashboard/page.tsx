"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/dashboard")
      .then((res) => res.json())
      .then((data) => setLogs(data))
      .catch((err) => console.error(err));
  }, []);

  const approvedCount = logs.filter(
    (log) => log.approved
  ).length;

  const rejectedCount = logs.filter(
    (log) => !log.approved
  ).length;

  return (
    <main className="min-h-screen bg-gray-100 p-8 text-black">
      <h1 className="text-4xl font-bold mb-8">
        Refund Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold">
            Total Requests
          </h2>
          <p className="text-3xl font-bold mt-2">
            {logs.length}
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold">
            Approved
          </h2>
          <p className="text-3xl font-bold text-green-600 mt-2">
            {approvedCount}
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold">
            Rejected
          </h2>
          <p className="text-3xl font-bold text-red-600 mt-2">
            {rejectedCount}
          </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-bold mb-4">
          Recent Agent Logs
        </h2>

        <ul className="space-y-2">
          {logs.map((log, index) => (
            <li key={index}>
              {log.approved ? "✓" : "✗"} {log.orderId}
              {" → "}
              {log.approved ? "Approved" : "Rejected"}
              {" | "}
              {log.timestamp}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}