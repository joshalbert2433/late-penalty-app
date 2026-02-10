import { useEffect, useState } from "react";
import { fetchPenalties, deletePenalty } from "../api/penalties";

export default function PenaltyListPage() {
  const [penalties, setPenalties] = useState([]);

  const loadPenalties = async () => {
    const data = await fetchPenalties();
    setPenalties(data);
  };

  useEffect(() => {
    loadPenalties();
  }, []);

  return (
    <div className="bg-card p-6 rounded-2xl shadow-md border border-border">
      <h2 className="text-lg font-semibold mb-4">Penalty List</h2>
      <div className="space-y-2">
        {penalties.map((p) => (
          <div
            key={p.id}
            className="flex justify-between p-3 bg-bg rounded-lg border border-border"
          >
            <span>{p.type}</span>
            <div className="flex gap-4">
              <span>${p.amount}</span>
              <button
                className="text-red-500 font-bold"
                onClick={async () => {
                  await deletePenalty(p.id);
                  loadPenalties();
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
