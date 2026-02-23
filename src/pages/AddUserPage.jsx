import { useState } from "react";
import { addUser } from "../api/users";

export default function AddUserPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleAddUser = async () => {
    if (!name) return;

    await addUser(name, email || null);

    setSuccessMessage(`User "${name}" added successfully!`);
    setName("");
    setEmail("");

    // Hide message after 3 seconds
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  return (
    <div className="relative overflow-hidden surface-card p-6 max-w-md">
      <div className="pointer-events-none absolute -top-20 -right-24 h-56 w-56 rounded-full bg-cyan-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-blue-600/15 blur-3xl" />

      <div className="relative flex flex-col gap-2 mb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Users</p>
        <h2 className="text-2xl font-bold text-slate-900">Add New User</h2>
        <p className="text-sm text-slate-500">Create a profile to track penalties.</p>
      </div>

      <div className="relative flex flex-col gap-4">
        <input
          type="text"
          placeholder="Full Name"
          className="input-field"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email (optional)"
          className="input-field"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          onClick={handleAddUser}
          className="btn-3d px-4 py-2.5 rounded-lg text-white font-bold w-full sm:w-auto"
        >
          Add User
        </button>

        {successMessage && (
          <p className="text-green-600 font-medium">{successMessage}</p>
        )}
      </div>
    </div>
  );
}
