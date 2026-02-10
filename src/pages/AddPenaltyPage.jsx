import { useState } from "react";
import { addPenalty, fetchPenalties } from "../api/penalties";

export default function AddPenaltyPage() {
  const [type, setType] = useState("");
  const [amount, setAmount] = useState("");

  const handleAddPenalty = async () => {
    if (!type || !amount) return;
    await addPenalty(type, parseFloat(amount));
    setType("");
    setAmount("");
  };

  return (
    <div className="bg-card p-6 rounded-2xl shadow-md border border-border">
      <h2 className="text-lg font-semibold mb-4">Add Penalty</h2>
      <div className="flex gap-4">
        <input
          type="text"
          placeholder="Type of Late"
          className="p-2 rounded-lg border border-border flex-1"
          value={type}
          onChange={(e) => setType(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          className="p-2 rounded-lg border border-border w-32"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button
          onClick={handleAddPenalty}
          className="bg-primary px-4 py-2 rounded-lg text-card font-bold hover:opacity-90"
        >
          Add
        </button>
      </div>
    </div>
  );
}
