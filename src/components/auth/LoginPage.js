import { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignIn = () => {
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      setMessage("Enter both email and password.");
      return;
    }

    setMessage("Signed in successfully. Redirecting...");
    setTimeout(() => navigate("/"), 800);
  };

  return (
    <div className="login">
      <p className="login-tag">Member Access</p>
      <h2>Welcome Back</h2>
      <p>Sign in to track orders, save favorites, and checkout faster.</p>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleSignIn}>Sign In</button>
      {message ? <p className="login-msg">{message}</p> : null}
    </div>
  );
}

export default LoginPage;
