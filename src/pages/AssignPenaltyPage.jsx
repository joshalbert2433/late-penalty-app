import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { fetchUsers, assignPenalty, fetchUserPenalties } from "../api/users";
import { fetchPenalties } from "../api/penalties";

export default function AssignPenaltyPage() {
  const [users, setUsers] = useState([]);
  const [penalties, setPenalties] = useState([]);
  const [userId, setUserId] = useState("");
  const [penaltyId, setPenaltyId] = useState("");
  const [incidentDate, setIncidentDate] = useState(""); // "YYYY-MM-DD"
  const [assignedList, setAssignedList] = useState([]);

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
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-2xl font-bold mb-4">Mark Late / Apply Penalty</h2>

      {/* Form */}
      <div className="bg-card p-6 rounded-2xl shadow-md border border-border max-w-md flex flex-col gap-4">
        <select
          className="p-2 border border-border rounded-lg"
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
          className="p-2 border border-border rounded-lg"
          value={penaltyId}
          onChange={(e) => setPenaltyId(e.target.value)}
        >
          <option value="">Select Penalty</option>
          {penalties.map((p) => (
            <option key={p.id} value={p.id}>
              {p.type} - ${p.amount}
            </option>
          ))}
        </select>

        <input
          type="date"
          className="p-2 border border-border rounded-lg"
          value={incidentDate}
          onChange={(e) => setIncidentDate(e.target.value)}
        />

        <button
          onClick={handleAssign}
          className="bg-primary px-4 py-2 rounded-lg text-card font-bold hover:opacity-90"
        >
          Apply Penalty
        </button>
      </div>

      {/* Assigned Penalties Table */}
      <div className="bg-card p-6 rounded-2xl shadow-md border border-border overflow-x-auto">
        <h3 className="text-lg font-semibold mb-4">Assigned Penalties</h3>
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="text-text-muted border-b border-border">
              <th className="p-2 text-left">User</th>
              <th className="p-2 text-left">Penalty</th>
              <th className="p-2 text-left">Amount</th>
              <th className="p-2 text-left">Incident Date</th>
              <th className="p-2 text-left">Recorded At</th>
            </tr>
          </thead>
          <tbody>
            {assignedList.map((item) => (
              <tr key={item.id} className="border-b border-border">
                <td className="p-2">{item.user.name}</td>
                <td className="p-2">{item.penalty.type}</td>
                <td className="p-2">${item.penalty.amount}</td>
                <td className="p-2">
                  {dayjs(item.incident_date).format("MMM D, YYYY")}
                </td>
                <td className="p-2">
                  {dayjs(item.assigned_at).format("MMM D, YYYY h:mm A")}
                </td>
              </tr>
            ))}
            {assignedList.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center p-4 text-text-muted">
                  No penalties assigned yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
