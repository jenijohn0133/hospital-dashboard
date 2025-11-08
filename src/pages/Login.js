import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Hospital Login:", { email, password });
    // TODO: Call backend API here
    navigate("/dashboard"); // redirect after login
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
      <form
        onSubmit={handleLogin}
        style={{ padding: "20px", border: "1px solid gray", borderRadius: "8px" }}
      >
        <h2>🏥 Hospital Login</h2>
        <input
          type="email"
          placeholder="Enter hospital email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ margin: "10px", padding: "8px", width: "250px" }}
        />
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ margin: "10px", padding: "8px", width: "250px" }}
        />
        <button type="submit" style={{ padding: "10px 20px", marginTop: "10px" }}>
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
