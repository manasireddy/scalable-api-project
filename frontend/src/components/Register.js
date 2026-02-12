import { useState } from "react";

import API, { extractError } from "../api";

import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "", role: "user" });
  const [message, setMessage] = useState("");

  const register = async () => {
    try {
      await API.post("/auth/register", form);
      setMessage("Registered successfully!");
      navigate("/login");
    } catch (err) {
  setMessage(extractError(err));
}

  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Register</h2>

      <input
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      /><br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      /><br /><br />

      <select
        onChange={(e) => setForm({ ...form, role: e.target.value })}
      >
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select><br /><br />

      <button onClick={register}>Register</button>
      <p>{message}</p>
    </div>
  );
}

export default Register;
