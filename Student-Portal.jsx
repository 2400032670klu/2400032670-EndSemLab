import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { createContext, useContext, useState } from "react";

/* ---------------- AUTH CONTEXT ---------------- */
const AuthContext = createContext();
const useAuth = () => useContext(AuthContext);

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (username) => setUser({ name: username });
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

/* ---------------- PROTECTED ROUTE ---------------- */
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

/* ---------------- LOGIN PAGE ---------------- */
function LoginPage() {
  const [username, setUsername] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(username);
    navigate("/dashboard");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Student Portal Login</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

/* ---------------- DASHBOARD PAGE ---------------- */
function DashboardPage() {
  const { user, logout } = useAuth();

  return (
    <div style={{ padding: 20 }}>
      <h2>Welcome, {user?.name}</h2>
      <p>This is your student dashboard.</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

/* ---------------- MAIN APP ---------------- */
export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>

          <Route path="/login" element={<LoginPage />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />

          {/* default route */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
