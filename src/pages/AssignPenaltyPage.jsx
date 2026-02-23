import { useEffect, useState } from "react";
import dayjs from "dayjs";
import * as Dialog from "@radix-ui/react-dialog";
import { fetchUsers, assignPenalty, fetchUserPenalties, updateUserPenaltyPaid } from "../api/users";
import { fetchPenalties } from "../api/penalties";

export default function AssignPenaltyPage() {
  const [users, setUsers] = useState([]);
  const [penalties, setPenalties] = useState([]);
  const [userId, setUserId] = useState("");
  const [penaltyId, setPenaltyId] = useState("");
  const [incidentDate, setIncidentDate] = useState(""); // "YYYY-MM-DD"
  const [assignedList, setAssignedList] = useState([]);
  const [assignOpen, setAssignOpen] = useState(false);

  useEffect(() => {
    fetchUsers().then(setUsers);
    fetchPenalties().then(setPenalties);
    loadAssignedPenalties();
  }, []);

  const loadAssignedPenalties = async () => {
    const data = await fetchUserPenalties();
    setAssignedList(data);
  };

  const handleAssign = async () => {
    if (!userId || !penaltyId || !incidentDate) return;

    // incidentDate is "YYYY-MM-DD"
    const [year, month, day] = incidentDate.split("-").map(Number);

    console.log(incidentDate)

    // month is 0-based in JS Date
    const dateObj = new Date(year, month - 1, day);

    // Convert to ISO string (keeps the selected date)
    const isoDate = dateObj.toISOString();

    await assignPenalty(parseInt(userId), parseInt(penaltyId), isoDate);

    setUserId("");
    setPenaltyId("");
    setIncidentDate("");

    loadAssignedPenalties();
  };

  const togglePaid = async (id, nextPaid) => {
    await updateUserPenaltyPaid(id, nextPaid);
    loadAssignedPenalties();
  };
  return (
    <div className="flex flex-col gap-6">
      <div className="relative overflow-hidden surface-card p-6">
        <div className="pointer-events-none absolute -top-20 -right-24 h-56 w-56 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-blue-600/15 blur-3xl" />

        <div className="relative flex flex-col gap-2 mb-4">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Assignment</p>
          <h2 className="text-2xl font-bold text-slate-900">Mark Late / Apply Penalty</h2>
          <p className="text-sm text-slate-500">Select a user, penalty type, and incident date.</p>
        </div>

        <div className="relative flex items-center justify-between">
          <div className="text-sm text-slate-500">
            Use the assign button to keep the page compact.
          </div>
          <button
            onClick={() => setAssignOpen(true)}
            className="btn-3d px-4 py-2.5 rounded-lg text-white font-bold"
          >
            Assign Penalty
          </button>
        </div>
      </div>

      {/* Assigned Penalties Table */}
      <div className="surface-card p-6 overflow-x-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-900">Assigned Penalties</h3>
          <span className="text-xs uppercase tracking-[0.25em] text-slate-400">
            Recent Activity
          </span>
        </div>
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="text-slate-500 border-b border-slate-200">
              <th className="p-2 text-left">User</th>
              <th className="p-2 text-left">Penalty</th>
              <th className="p-2 text-left">Amount</th>
              <th className="p-2 text-left">Incident Date</th>
              <th className="p-2 text-left">Recorded At</th>
              <th className="p-2 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {assignedList.map((item) => (
              <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50/80">
                <td className="p-2 text-slate-700">{item.user.name}</td>
                <td className="p-2 text-slate-700">{item.penalty.type}</td>
                <td className="p-2 text-slate-700">₱{item.penalty.amount}</td>
                <td className="p-2 text-slate-700">
                  {dayjs(item.incident_date).format("MMM D, YYYY")}
                </td>
                <td className="p-2 text-slate-700">
                  {dayjs(item.assigned_at).format("MMM D, YYYY h:mm A")}
                </td>
                <td className="p-2">
                  <button
                    onClick={() => togglePaid(item.id, !item.paid)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-semibold ${
                      item.paid ? "btn-3d-success text-white" : "btn-ghost"
                    }`}
                  >
                    {item.paid ? "Paid" : "Mark Paid"}
                  </button>
                </td>
              </tr>
            ))}
            {assignedList.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center p-4 text-slate-500">
                  No penalties assigned yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Dialog.Root open={assignOpen} onOpenChange={setAssignOpen}>
        <Dialog.Overlay className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity duration-300" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          bg-white/95 rounded-2xl shadow-[0_20px_50px_rgba(15,23,42,0.2)] p-6 w-full max-w-md z-50
          scale-95 animate-fadeIn border border-slate-200/70 backdrop-blur-lg">
          <Dialog.Title className="text-lg font-bold mb-4 text-slate-900">
            Assign Penalty
          </Dialog.Title>

          <div className="flex flex-col gap-4">
            <select
              className="input-field"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
            >
              <option value="">Select User</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))}
            </select>

            <select
              className="input-field"
              value={penaltyId}
              onChange={(e) => setPenaltyId(e.target.value)}
            >
              <option value="">Select Penalty</option>
              {penalties.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.type} - ₱{p.amount}
                </option>
              ))}
            </select>

            <input
              type="date"
              className="input-field"
              value={incidentDate}
              onChange={(e) => setIncidentDate(e.target.value)}
            />
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <Dialog.Close asChild>
              <button className="btn-ghost px-4 py-2 rounded-lg">
                Cancel
              </button>
            </Dialog.Close>
            <button
              onClick={() => {
                handleAssign();
                setAssignOpen(false);
              }}
              className="btn-3d px-4 py-2 rounded-lg text-white font-bold"
            >
              Apply Penalty
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Root>
    </div>
  );
}
