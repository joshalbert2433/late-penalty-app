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
    <div className="bg-card p-6 rounded-2xl shadow-md border border-border max-w-md">
      <h2 className="text-2xl font-bold mb-4">Add New User</h2>

      <div className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Full Name"
          className="p-2 border border-border rounded-lg"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email (optional)"
          className="p-2 border border-border rounded-lg"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          onClick={handleAddUser}
          className="bg-primary px-4 py-2 rounded-lg text-card font-bold hover:opacity-90"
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
