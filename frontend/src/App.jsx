import React, { useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import AuthProvider from "./context/AuthContext.jsx";
import { useAuth } from "./hooks/useAuth.js";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import MySessions from "./pages/MySessions.jsx";
import Editor from "./pages/Editor.jsx";
import SessionDetail from "./pages/SessionDetail.jsx";
import { Menu, X } from "lucide-react";

function Layout({ children }) {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div>
      <header className="border-b-2 border-gray-300">
        <div className="max-w-4xl mx-auto p-4 flex items-center justify-between">
          <Link to="/" className="font-semibold text-xl">
            Arvyax
          </Link>

          <nav className="hidden md:flex gap-6 pl-8 items-center">
            <Link to="/">Dashboard</Link>
            <Link to="/my-sessions">My Sessions</Link>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <span className="text-sm opacity-70">{user.email}</span>
                <button
                  onClick={logout}
                  className="px-3 py-1.5 border-2 border-gray-400 cursor-pointer rounded-lg"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/auth"
                className="px-3 py-1.5 border-2 border-gray-400 cursor-pointer rounded-lg"
              >
                Login
              </Link>
            )}
          </div>

      
          <button
            className="md:hidden p-2 rounded-lg border border-gray-300"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-gray-300 bg-white px-4 py-3 space-y-2">
            <nav className="flex flex-col gap-2">
              <Link to="/" onClick={() => setMenuOpen(false)}>
                Dashboard
              </Link>
              <Link to="/my-sessions" onClick={() => setMenuOpen(false)}>
                My Sessions
              </Link>
            </nav>
            <div className="mt-3">
              {user ? (
                <div className="flex flex-col gap-2">
                  <span className="text-sm opacity-70">{user.email}</span>
                  <button
                    onClick={() => {
                      logout();
                      setMenuOpen(false);
                    }}
                    className="px-3 py-1.5 border-2 border-gray-400 rounded-lg"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  to="/auth"
                  className="px-3 py-1.5 border-2 border-gray-400 rounded-lg block text-center"
                  onClick={() => setMenuOpen(false)}
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      <main>{children}</main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Layout>
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/" element={<Dashboard />} />
          <Route path="/sessions/:id" element={<SessionDetail />} />
          <Route
            path="/my-sessions"
            element={
              <ProtectedRoute>
                <MySessions />
              </ProtectedRoute>
            }
          />
          <Route
            path="/editor"
            element={
              <ProtectedRoute>
                <Editor />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Layout>
    </AuthProvider>
  );
}
