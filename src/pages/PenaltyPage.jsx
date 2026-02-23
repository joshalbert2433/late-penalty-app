import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { fetchPenalties, addPenalty, updatePenalty, deletePenalty } from "../api/penalties";
import { PencilLine, Trash2 } from "lucide-react";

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
      <div className="relative overflow-hidden surface-card p-6">
        <div className="pointer-events-none absolute -top-20 -right-24 h-56 w-56 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-blue-600/15 blur-3xl" />

        <div className="relative flex flex-col gap-2 mb-6">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Penalties</p>
          <h2 className="text-2xl font-bold text-slate-900">Manage Penalties</h2>
          <p className="text-sm text-slate-500">Create and update penalty types.</p>
        </div>

        <div className="relative surface-panel p-5 flex flex-col gap-4">
          <div className="flex flex-col gap-4 lg:flex-row">
            <input
              type="text"
              placeholder="Type of Late"
              className="input-field flex-1"
              value={type}
              onChange={(e) => setType(e.target.value)}
            />
            <input
              type="number"
              placeholder="Amount"
              className="input-field lg:w-64"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <button
              onClick={handleAddPenalty}
              className="btn-3d px-4 py-2.5 rounded-lg text-white font-bold w-full sm:w-auto"
            >
              Add
            </button>
          </div>
        </div>
      </div>

      {/* Penalty List */}
      <div className="surface-card p-6 overflow-x-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">Penalty List</h2>
          <span className="text-xs uppercase tracking-[0.25em] text-slate-400">Tap Actions</span>
        </div>
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="text-slate-500 border-b border-slate-200">
              <th className="p-2 text-left">Type</th>
              <th className="p-2 text-left">Amount</th>
              <th className="p-2 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {penalties.map((p) => (
              <tr key={p.id} className="border-b border-slate-100 hover:bg-slate-50/80">
                <td className="p-2 text-slate-700">{p.type}</td>
                <td className="p-2 text-slate-700">₱{p.amount}</td>
                <td className="p-2">
                  <div className="flex items-center gap-2">
                    <button
                      className="btn-ghost px-3 py-1.5 rounded-lg inline-flex items-center gap-2 text-sm font-semibold"
                      onClick={() => setEditPenalty({ ...p })}
                    >
                      <PencilLine size={16} />
                      Update
                    </button>
                    <button
                      className="btn-3d-danger px-3 py-1.5 rounded-lg inline-flex items-center gap-2 text-sm font-semibold text-white"
                      onClick={() => setSelectedPenalty(p)}
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {penalties.length === 0 && (
              <tr>
                <td colSpan="3" className="text-center p-4 text-slate-500">
                  No penalties found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Delete Confirmation Modal */}
      <Dialog.Root open={!!selectedPenalty} onOpenChange={(open) => !open && setSelectedPenalty(null)}>
        <Dialog.Overlay className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity duration-300" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          bg-white/95 rounded-2xl shadow-[0_20px_50px_rgba(15,23,42,0.2)] p-6 w-full max-w-md z-50 scale-95 animate-fadeIn
          border border-slate-200/70 backdrop-blur-lg">
          
          <Dialog.Title className="text-lg font-bold mb-4 text-slate-900">
            Confirm Deletion
          </Dialog.Title>
          <p className="text-slate-700 mb-6">
            Are you sure you want to delete this penalty? <br />
            All related data connected to this penalty will also be removed.
          </p>

          <div className="flex justify-end gap-4">
            <Dialog.Close asChild>
              <button className="btn-ghost px-4 py-2 rounded-lg">
                Cancel
              </button>
            </Dialog.Close>
            <button
              onClick={handleDelete}
              className="btn-3d-danger px-4 py-2 rounded-lg text-white font-bold"
            >
              Delete
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Root>

      {/* Update Penalty Modal */}
      <Dialog.Root open={!!editPenalty} onOpenChange={(open) => !open && setEditPenalty(null)}>
        <Dialog.Overlay className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity duration-300" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          bg-white/95 rounded-2xl shadow-[0_20px_50px_rgba(15,23,42,0.2)] p-6 w-full max-w-md z-50 scale-95 animate-fadeIn
          border border-slate-200/70 backdrop-blur-lg">
          
          <Dialog.Title className="text-lg font-bold mb-4 text-slate-900">
            Update Penalty
          </Dialog.Title>

          <div className="flex flex-col gap-4 mb-4">
            <input
              type="text"
              className="input-field"
              value={editPenalty?.type || ""}
              onChange={(e) => setEditPenalty({ ...editPenalty, type: e.target.value })}
            />
            <input
              type="number"
              className="input-field"
              value={editPenalty?.amount || ""}
              onChange={(e) => setEditPenalty({ ...editPenalty, amount: e.target.value })}
            />
          </div>

          <div className="flex justify-end gap-4">
            <Dialog.Close asChild>
              <button className="btn-ghost px-4 py-2 rounded-lg">
                Cancel
              </button>
            </Dialog.Close>
            <button
              onClick={handleUpdate}
              className="btn-3d px-4 py-2 rounded-lg text-white font-bold"
            >
              Update
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Root>
    </div>
  );
}
