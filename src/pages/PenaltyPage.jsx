import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { fetchPenalties, addPenalty, updatePenalty, deletePenalty } from "../api/penalties";

export default function PenaltyPage() {
  const [penalties, setPenalties] = useState([]);
  const [type, setType] = useState("");
  const [amount, setAmount] = useState("");
  const [selectedPenalty, setSelectedPenalty] = useState(null);
  const [editPenalty, setEditPenalty] = useState(null); // for update modal

  useEffect(() => {
    loadPenalties();
  }, []);

  const loadPenalties = async () => {
    const data = await fetchPenalties();
    setPenalties(data);
  };

  const handleAddPenalty = async () => {
    if (!type || !amount) return;
    await addPenalty(type, parseFloat(amount));
    setType("");
    setAmount("");
    loadPenalties();
  };

  const handleDelete = async () => {
    if (!selectedPenalty) return;
    await deletePenalty(selectedPenalty.id);
    setSelectedPenalty(null);
    loadPenalties();
  };

  const handleUpdate = async () => {
    if (!editPenalty) return;
    await updatePenalty(editPenalty.id, editPenalty.type, parseFloat(editPenalty.amount));
    setEditPenalty(null);
    loadPenalties();
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Add Penalty Form */}
      <div className="bg-card p-6 rounded-2xl shadow-md border border-border">
        <h2 className="text-2xl font-bold mb-4">Add Penalty</h2>
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Type of Late"
            className="p-2 border border-border rounded-lg flex-1"
            value={type}
            onChange={(e) => setType(e.target.value)}
          />
          <input
            type="number"
            placeholder="Amount"
            className="p-2 border border-border rounded-lg w-64"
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

      {/* Penalty List */}
      <div className="bg-card p-6 rounded-2xl shadow-md border border-border overflow-x-auto">
        <h2 className="text-2xl font-bold mb-4">Penalty List</h2>
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="text-text-muted border-b border-border">
              <th className="p-2 text-left">Type</th>
              <th className="p-2 text-left">Amount</th>
              <th className="p-2 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {penalties.map((p) => (
              <tr key={p.id} className="border-b border-border">
                <td className="p-2">{p.type}</td>
                <td className="p-2">${p.amount}</td>
                <td className="p-2 flex gap-2">
                  <button
                    className="text-blue-500 font-bold"
                    onClick={() => setEditPenalty({ ...p })}
                  >
                    Update
                  </button>
                  <button
                    className="text-red-500 font-bold"
                    onClick={() => setSelectedPenalty(p)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {penalties.length === 0 && (
              <tr>
                <td colSpan="3" className="text-center p-4 text-text-muted">
                  No penalties found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Delete Confirmation Modal */}
      <Dialog.Root open={!!selectedPenalty} onOpenChange={(open) => !open && setSelectedPenalty(null)}>
        <Dialog.Overlay className="fixed inset-0 bg-white/40 backdrop-blur-sm z-40 transition-opacity duration-300" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          bg-white rounded-2xl shadow-xl p-6 w-full max-w-md z-50 scale-95 animate-fadeIn">
          
          <Dialog.Title className="text-lg font-bold mb-4 text-gray-900">
            Confirm Deletion
          </Dialog.Title>
          <p className="text-gray-700 mb-6">
            Are you sure you want to delete this penalty? <br />
            All related data connected to this penalty will also be removed.
          </p>

          <div className="flex justify-end gap-4">
            <Dialog.Close asChild>
              <button className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100">
                Cancel
              </button>
            </Dialog.Close>
            <button
              onClick={handleDelete}
              className="px-4 py-2 rounded-lg bg-red-500 text-white font-bold hover:opacity-90"
            >
              Delete
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Root>

      {/* Update Penalty Modal */}
      <Dialog.Root open={!!editPenalty} onOpenChange={(open) => !open && setEditPenalty(null)}>
        <Dialog.Overlay className="fixed inset-0 bg-white/40 backdrop-blur-sm z-40 transition-opacity duration-300" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          bg-white rounded-2xl shadow-xl p-6 w-full max-w-md z-50 scale-95 animate-fadeIn">
          
          <Dialog.Title className="text-lg font-bold mb-4 text-gray-900">
            Update Penalty
          </Dialog.Title>

          <div className="flex flex-col gap-4 mb-4">
            <input
              type="text"
              className="p-2 border border-border rounded-lg"
              value={editPenalty?.type || ""}
              onChange={(e) => setEditPenalty({ ...editPenalty, type: e.target.value })}
            />
            <input
              type="number"
              className="p-2 border border-border rounded-lg"
              value={editPenalty?.amount || ""}
              onChange={(e) => setEditPenalty({ ...editPenalty, amount: e.target.value })}
            />
          </div>

          <div className="flex justify-end gap-4">
            <Dialog.Close asChild>
              <button className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100">
                Cancel
              </button>
            </Dialog.Close>
            <button
              onClick={handleUpdate}
              className="px-4 py-2 rounded-lg bg-blue-500 text-white font-bold hover:opacity-90"
            >
              Update
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Root>
    </div>
  );
}
