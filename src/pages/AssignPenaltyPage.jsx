import { useEffect, useMemo, useState } from "react";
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
  const [userSort, setUserSort] = useState("name-asc");
  const [userFilterId, setUserFilterId] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [penaltyFilterId, setPenaltyFilterId] = useState("");
  const [listSort, setListSort] = useState({ key: "assigned_at", dir: "desc" });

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

  const sortedUsers = useMemo(() => {
    const list = [...users];
    if (userSort === "name-asc") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (userSort === "name-desc") {
      list.sort((a, b) => b.name.localeCompare(a.name));
    } else if (userSort === "id-asc") {
      list.sort((a, b) => a.id - b.id);
    } else if (userSort === "id-desc") {
      list.sort((a, b) => b.id - a.id);
    }
    return list;
  }, [users, userSort]);

  const sortedAssigned = useMemo(() => {
    const list = [...assignedList].filter((item) => {
      if (userFilterId && String(item.user.id) !== String(userFilterId)) return false;
      if (penaltyFilterId && String(item.penalty.id) !== String(penaltyFilterId)) return false;
      if (statusFilter === "paid" && !item.paid) return false;
      if (statusFilter === "unpaid" && item.paid) return false;
      return true;
    });
    const dir = listSort.dir === "asc" ? 1 : -1;
    list.sort((a, b) => {
      switch (listSort.key) {
        case "user":
          return dir * a.user.name.localeCompare(b.user.name);
        case "penalty":
          return dir * a.penalty.type.localeCompare(b.penalty.type);
        case "amount":
          return dir * (Number(a.penalty.amount) - Number(b.penalty.amount));
        case "incident_date":
          return dir * (new Date(a.incident_date) - new Date(b.incident_date));
        case "assigned_at":
          return dir * (new Date(a.assigned_at) - new Date(b.assigned_at));
        case "status":
          return dir * ((a.paid === b.paid) ? 0 : a.paid ? 1 : -1);
        default:
          return 0;
      }
    });
    return list;
  }, [assignedList, listSort, userFilterId, statusFilter, penaltyFilterId]);

  const toggleSort = (key) => {
    setListSort((prev) => {
      if (prev.key === key) {
        return { key, dir: prev.dir === "asc" ? "desc" : "asc" };
      }
      return { key, dir: "asc" };
    });
  };

  const sortLabel = (key, label) => {
    if (listSort.key !== key) return `${label}`;
    return `${label} ${listSort.dir === "asc" ? "↑" : "↓"}`;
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

        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            onClick={() => setAssignOpen(true)}
            className="btn-3d px-4 py-2.5 rounded-lg text-white font-bold w-full sm:w-auto"
          >
            Assign Penalty
          </button>
        </div>
      </div>

      <div className="surface-card p-6">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900">Filters</h3>
            <button
              className="btn-ghost px-3 py-1.5 rounded-lg text-sm font-semibold"
              onClick={() => {
                setUserFilterId("");
                setPenaltyFilterId("");
                setStatusFilter("all");
              }}
            >
              Reset
            </button>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-[0.28em] text-slate-500">
                User
              </label>
              <select
                className="input-field"
                value={userFilterId}
                onChange={(e) => setUserFilterId(e.target.value)}
              >
                <option value="">All Users</option>
                {sortedUsers.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-[0.28em] text-slate-500">
                Status
              </label>
              <select
                className="input-field"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All</option>
                <option value="paid">Paid</option>
                <option value="unpaid">Unpaid</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-[0.28em] text-slate-500">
                Penalty
              </label>
              <select
                className="input-field"
                value={penaltyFilterId}
                onChange={(e) => setPenaltyFilterId(e.target.value)}
              >
                <option value="">All Penalties</option>
                {penalties.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.type}
                  </option>
                ))}
              </select>
            </div>
          </div>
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
              <th className="p-2 text-left">
                <button className="text-left font-semibold" onClick={() => toggleSort("user")}>
                  {sortLabel("user", "User")}
                </button>
              </th>
              <th className="p-2 text-left">
                <button className="text-left font-semibold" onClick={() => toggleSort("penalty")}>
                  {sortLabel("penalty", "Penalty")}
                </button>
              </th>
              <th className="p-2 text-left">
                <button className="text-left font-semibold" onClick={() => toggleSort("amount")}>
                  {sortLabel("amount", "Amount")}
                </button>
              </th>
              <th className="p-2 text-left">
                <button className="text-left font-semibold" onClick={() => toggleSort("incident_date")}>
                  {sortLabel("incident_date", "Incident Date")}
                </button>
              </th>
              <th className="p-2 text-left">
                <button className="text-left font-semibold" onClick={() => toggleSort("assigned_at")}>
                  {sortLabel("assigned_at", "Recorded At")}
                </button>
              </th>
              <th className="p-2 text-left">
                <button className="text-left font-semibold" onClick={() => toggleSort("status")}>
                  {sortLabel("status", "Status")}
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedAssigned.map((item) => (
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
            {sortedAssigned.length === 0 && (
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
          <Dialog.Title className="text-lg font-bold mb-4 text-slate-900 text-center">
            Assign Penalty
          </Dialog.Title>

          <div className="flex flex-col gap-4">
            <select
              className="input-field"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
            >
              <option value="">Select User</option>
              {sortedUsers.map((u) => (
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
