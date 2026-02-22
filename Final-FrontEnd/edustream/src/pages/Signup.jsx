import { useState } from "react";

export default function Signup({ setUser }) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("user");

  const handleSignup = (e) => {
    e.preventDefault();

    const newUser = {
      name,
      role
    };

    localStorage.setItem("user", JSON.stringify(newUser));
    setUser(newUser);
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Signup</h2>

      <form onSubmit={handleSignup}>
        <div style={{ marginBottom: "15px" }}>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <button type="submit">Signup</button>
      </form>
    </div>
  );
}