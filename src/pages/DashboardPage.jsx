import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { fetchUserPenalties } from "../api/users";
import * as Dialog from "@radix-ui/react-dialog";

export default function DashboardPage() {
  const [assignedList, setAssignedList] = useState([]);
  const [userTotals, setUserTotals] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [grandTotal, setGrandTotal] = useState(0);
  const [grandPaid, setGrandPaid] = useState(0);
  const [grandUnpaid, setGrandUnpaid] = useState(0);

  useEffect(() => {
    loadAssignedPenalties();
  }, []);

  const loadAssignedPenalties = async () => {
    const data = await fetchUserPenalties();
    setAssignedList(data);

    const totals = {};
    let totalSum = 0;
    let paidSum = 0;
    let unpaidSum = 0;

    data.forEach(item => {
      const uid = item.user.id;
      if (!totals[uid]) {
        totals[uid] = { name: item.user.name, total: 0, paid: 0, unpaid: 0, penalties: [] };
      }
      totals[uid].total += Number(item.penalty.amount);
      if (item.paid) {
        totals[uid].paid += Number(item.penalty.amount);
      } else {
        totals[uid].unpaid += Number(item.penalty.amount);
      }
      totals[uid].penalties.push(item);

      totalSum += Number(item.penalty.amount);
      if (item.paid) paidSum += Number(item.penalty.amount);
      else unpaidSum += Number(item.penalty.amount);
    });

    setUserTotals(Object.values(totals));
    setGrandTotal(totalSum);
    setGrandPaid(paidSum);
    setGrandUnpaid(unpaidSum);
  };

  return (
    <div className="relative flex flex-col gap-6 overflow-hidden rounded-3xl border border-slate-200/60 bg-white/70 p-6 shadow-[0_20px_50px_rgba(15,23,42,0.12)] backdrop-blur-lg">
      <div className="pointer-events-none absolute -top-24 -right-32 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -left-32 h-72 w-72 rounded-full bg-blue-600/15 blur-3xl" />

      <div className="relative flex flex-col gap-2">
        <p className="text-xs uppercase tracking-[0.32em] text-slate-500">Overview</p>
        <h2 className="text-2xl font-bold text-slate-900">Penalty Dashboard</h2>
        <p className="text-sm text-slate-500">
          Track totals by user and review incidents in one place.
        </p>
      </div>

      <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/70 bg-white/80 p-5 shadow-[0_10px_30px_rgba(15,23,42,0.08)]">
          <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Grand Total</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">₱{grandTotal.toFixed(2)}</p>
          <p className="text-xs text-slate-500 mt-2">Across all recorded penalties.</p>
        </div>
        <div className="rounded-2xl border border-slate-200/70 bg-white/80 p-5 shadow-[0_10px_30px_rgba(15,23,42,0.08)]">
          <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Paid Total</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">₱{grandPaid.toFixed(2)}</p>
          <p className="text-xs text-slate-500 mt-2">Settled penalties.</p>
        </div>
        <div className="rounded-2xl border border-slate-200/70 bg-white/80 p-5 shadow-[0_10px_30px_rgba(15,23,42,0.08)]">
          <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Unpaid Total</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">₱{grandUnpaid.toFixed(2)}</p>
          <p className="text-xs text-slate-500 mt-2">Outstanding balance.</p>
        </div>
        <div className="rounded-2xl border border-slate-200/70 bg-white/80 p-5 shadow-[0_10px_30px_rgba(15,23,42,0.08)]">
          <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Active Users</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">{userTotals.length}</p>
          <p className="text-xs text-slate-500 mt-2">Click a user to view details.</p>
        </div>
      </div>

      {/* Total Penalties Table */}
      <div className="relative bg-white/85 p-6 rounded-2xl shadow-[0_18px_45px_rgba(15,23,42,0.12)] border border-slate-200/60 overflow-x-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-900">Total Penalties per User</h3>
          <span className="text-xs uppercase tracking-[0.25em] text-slate-400">Tap Row</span>
        </div>
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="text-slate-500 border-b border-slate-200">
              <th className="p-2 text-left">User</th>
              <th className="p-2 text-left">Total (₱)</th>
              <th className="p-2 text-left">Paid (₱)</th>
              <th className="p-2 text-left">Unpaid (₱)</th>
            </tr>
          </thead>
          <tbody>
            {userTotals.map((user) => (
              <tr
                key={user.name}
                className="border-b border-slate-100 hover:bg-slate-50/80 cursor-pointer transition"
                onClick={() => setSelectedUser(user)}
              >
                <td className="p-2 text-slate-700">{user.name}</td>
                <td className="p-2 font-bold text-slate-900">{user.total.toFixed(2)}</td>
                <td className="p-2 text-slate-700">{user.paid.toFixed(2)}</td>
                <td className="p-2 text-slate-700">{user.unpaid.toFixed(2)}</td>
              </tr>
            ))}

            {/* Grand total row */}
            {userTotals.length > 0 && (
              <tr className="font-bold text-slate-900 border-t border-slate-200">
                <td className="p-2">Grand Total</td>
                <td className="p-2">{grandTotal.toFixed(2)}</td>
                <td className="p-2">{grandPaid.toFixed(2)}</td>
                <td className="p-2">{grandUnpaid.toFixed(2)}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Soft UI Modal using Radix Dialog */}
      <Dialog.Root open={!!selectedUser} onOpenChange={(open) => !open && setSelectedUser(null)}>
        <Dialog.Overlay className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity duration-300" />

        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          bg-white/95 rounded-2xl shadow-[0_20px_50px_rgba(15,23,42,0.2)] p-6 w-full max-w-lg z-50
          scale-95 animate-fadeIn border border-slate-200/70 backdrop-blur-lg">
          
          <Dialog.Title className="text-lg font-bold mb-4 text-slate-900">
            Penalties for {selectedUser?.name}
          </Dialog.Title>

          <table className="w-full table-auto border-collapse mb-4 bg-white rounded-lg shadow-sm">
            <thead>
              <tr className="text-slate-500 border-b border-slate-200">
                <th className="p-2 text-left">Penalty</th>
                <th className="p-2 text-left">Amount (₱)</th>
                <th className="p-2 text-left">Incident Date</th>
                <th className="p-2 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {selectedUser?.penalties.map((item) => (
                <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50/80">
                  <td className="p-2 text-slate-700">{item.penalty.type}</td>
                  <td className="p-2 text-slate-700">{item.penalty.amount}</td>
                  <td className="p-2 text-slate-700">{dayjs(item.incident_date).format("MMM D, YYYY")}</td>
                  <td className="p-2 text-slate-700">{item.paid ? "Paid" : "Unpaid"}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <Dialog.Close asChild>
            <button className="btn-3d px-5 py-2.5 rounded-lg text-white font-bold">
              Close
            </button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Root>
    </div>
  );
}
