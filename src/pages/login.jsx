import { useState } from "react";

function Login({ onLogin, navigate }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const match = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password)
    if (match) {
      setError('')
      onLogin()
    } else {
      setError('Invalid email or password')
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "0 auto", padding: "20px" }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <p style={{ marginTop: 12 }}>
        Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); navigate('/signup') }}>Create one</a>
      </p>
    </div>
  );
}

export default Login;