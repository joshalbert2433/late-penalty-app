import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { fetchUserPenalties } from "../api/users";
import * as Dialog from "@radix-ui/react-dialog";

export default function DashboardPage() {
  const [assignedList, setAssignedList] = useState([]);
  const [userTotals, setUserTotals] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [grandTotal, setGrandTotal] = useState(0);

  useEffect(() => {
    loadAssignedPenalties();
  }, []);

  const loadAssignedPenalties = async () => {
    const data = await fetchUserPenalties();
    setAssignedList(data);

    const totals = {};
    let totalSum = 0;

    data.forEach(item => {
      const uid = item.user.id;
      if (!totals[uid]) totals[uid] = { name: item.user.name, total: 0, penalties: [] };
      totals[uid].total += Number(item.penalty.amount);
      totals[uid].penalties.push(item);

      totalSum += Number(item.penalty.amount);
    });

    setUserTotals(Object.values(totals));
    setGrandTotal(totalSum);
  };

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-2xl font-bold mb-4">Penalty Dashboard</h2>

      {/* Total Penalties Table */}
      <div className="bg-card p-6 rounded-2xl shadow-md border border-border overflow-x-auto">
        <h3 className="text-lg font-semibold mb-4">Total Penalties per User</h3>
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="text-gray-500 border-b border-gray-200">
              <th className="p-2 text-left">User</th>
              <th className="p-2 text-left">Total Penalty ($)</th>
            </tr>
          </thead>
          <tbody>
            {userTotals.map((user) => (
              <tr
                key={user.name}
                className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                onClick={() => setSelectedUser(user)}
              >
                <td className="p-2 text-gray-700">{user.name}</td>
                <td className="p-2 font-bold text-gray-800">{user.total.toFixed(2)}</td>
              </tr>
            ))}

            {/* Grand total row */}
            {userTotals.length > 0 && (
              <tr className="font-bold text-gray-900 border-t border-gray-200">
                <td className="p-2">Grand Total</td>
                <td className="p-2">{grandTotal.toFixed(2)}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Soft UI Modal using Radix Dialog */}
      <Dialog.Root open={!!selectedUser} onOpenChange={(open) => !open && setSelectedUser(null)}>
        <Dialog.Overlay className="fixed inset-0 bg-white/40 backdrop-blur-sm z-40 transition-opacity duration-300" />

        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          bg-white rounded-2xl shadow-xl p-6 w-full max-w-md z-50
          scale-95 animate-fadeIn">
          
          <Dialog.Title className="text-lg font-bold mb-4 text-gray-900">
            Penalties for {selectedUser?.name}
          </Dialog.Title>

          <table className="w-full table-auto border-collapse mb-4 bg-white rounded-lg shadow-sm">
            <thead>
              <tr className="text-gray-500 border-b border-gray-200">
                <th className="p-2 text-left">Penalty</th>
                <th className="p-2 text-left">Amount ($)</th>
                <th className="p-2 text-left">Incident Date</th>
              </tr>
            </thead>
            <tbody>
              {selectedUser?.penalties.map((item) => (
                <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="p-2 text-gray-700">{item.penalty.type}</td>
                  <td className="p-2 text-gray-700">{item.penalty.amount}</td>
                  <td className="p-2 text-gray-700">{dayjs(item.incident_date).format("MMM D, YYYY")}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <Dialog.Close asChild>
            <button className="bg-primary px-4 py-2 rounded-lg text-white font-bold hover:opacity-90">
              Close
            </button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Root>
    </div>
  );
}
