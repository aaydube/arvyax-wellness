import React, { useState } from "react";
import api from "../api.js";
import { useAuth } from "../hooks/useAuth.js";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (mode === "register") {
        await api.post("/auth/register", { email, password });
      }
      const { data } = await api.post("/auth/login", { email, password });
      login(data.token, data.user);
      navigate("/");
    } catch (e) {
      setError(e?.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center pt-50 p-4">
      <form
        onSubmit={submit}
        className="w-full max-w-sm border-2 border-gray-300 rounded-2xl p-6 space-y-4"
      >
        <h1 className="text-2xl font-bold">
          {mode === "login" ? "Login" : "Register"}
        </h1>
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <input
          className="w-full border-2 border-gray-300 rounded-lg p-2"
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="w-full border-2 border-gray-300 rounded-lg p-2"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="w-full bg-black text-white rounded-lg cursor-pointer py-2">
          {mode === "login" ? "Login" : "Create account"}
        </button>
        <div className="text-sm">
          {mode === "login" ? (
            <span>
              No account?{" "}
              <button
                type="button"
                className="underline cursor-pointer"
                onClick={() => setMode("register")}
              >
                Register
              </button>
            </span>
          ) : (
            <span>
              Already have an account?{" "}
              <button
                type="button"
                className="underline cursor-pointer"
                onClick={() => setMode("login")}
              >
                Login
              </button>
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
