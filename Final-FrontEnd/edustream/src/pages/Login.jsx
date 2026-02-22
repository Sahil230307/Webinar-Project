import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ setUser }) {

  const [email, setEmail] = useState("");
  const [role, setRole] = useState("user");
  const navigate = useNavigate();

  const handleLogin = () => {
    const userData = { email, role };
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);

    if (role === "admin") navigate("/admin");
    else navigate("/dashboard");
  };

  return (
    <div style={{ padding: "80px" }}>
      <h2>Login</h2>

      <input 
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <select onChange={(e) => setRole(e.target.value)}>
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>

      <br /><br />

      <button onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}