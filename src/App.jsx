import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Button from "./components/Button";
import Input from "./components/Input";

export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignIn = () => {
    if (!email || !password) {
      setError("Please fill out all fields.");
      return;
    }
    setError("");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen grid place-items-center bg-gradient-to-br from-sky-50 via-white to-indigo-50">
      <main className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg shadow-indigo-100/50 border border-gray-100">
        <div className="space-y-1 text-center">
          <h1 className="text-2xl font-semibold text-gray-900">Sign in to Care Hub</h1>
          <p className="text-sm text-gray-500">Welcome back</p>
        </div>

        <div className="mt-6 space-y-5">
          <Input
            label="Email"
            name="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={error && !email ? "Email is required." : ""}
          />

          <Input
            label="Password"
            name="password"
            type="password"
            placeholder="••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={error && !password ? "Password is required." : ""}
            showToggle
          />

          <div className="flex items-center justify-between text-sm pt-1">
            <a className="text-blue-600 hover:underline" href="#" onClick={(e) => e.preventDefault()}>
              Forgot password?
            </a>
            <a className="text-gray-600 hover:underline" href="#" onClick={(e) => e.preventDefault()}>
              Need help?
            </a>
          </div>

          <Button onClick={handleSignIn}>Sign In</Button>

          {error && <p className="text-sm text-red-500 text-center">{error}</p>}

          <p className="text-sm text-center text-gray-600">
            Don’t have an account?{" "}
            <Link to="/signup" className="text-blue-600 hover:underline">
              Create one
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
