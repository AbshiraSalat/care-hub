import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Button from "../components/Button";
import Input from "../components/Input";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = () => {
  if (!email || !password || !confirm) {
    setError("All fields are required.");
  } else if (password !== confirm) {
    setError("Passwords do not match.");
  } else {
    setError("");
    navigate("/"); 
  }
};


  return (
    <div className="min-h-screen grid place-items-center bg-gray-50">
      <main className="w-full max-w-md bg-white p-8 rounded-xl shadow-md space-y-6">
        <div className="space-y-1 text-center">
          <h1 className="text-2xl font-semibold text-gray-900">Create an Account</h1>
          <p className="text-sm text-gray-500">Join Care Hub today</p>
        </div>

        <div className="space-y-4">
          <Input
            label="Email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            label="Password"
            type="password"
            placeholder="••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Input
            label="Confirm Password"
            type="password"
            placeholder="••••••"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />
          {error && <p className="text-sm text-red-500">{error}</p>}

          <Button onClick={handleSignup}>Sign Up</Button>
          <p className="text-sm text-center text-gray-600">
            Already have an account?{" "}
            <Link to="/" className="text-blue-600 hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
