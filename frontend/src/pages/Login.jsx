import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { signUp, logIn, launchDemoMode, isFirebaseConfigured } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState("login"); // 'login' | 'signup'
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (mode === "signup") {
        await signUp(email, password);
      } else {
        await logIn(email, password);
      }
      navigate("/");
    } catch (err) {
      setError(err.message?.replace("Firebase: ", "") || "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemo = () => {
    launchDemoMode();
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-4xl mb-2">🌱</div>
          <h1 className="font-condensed font-bold text-3xl">
            Dispose Smart. <span className="text-accent">Recycle Right.</span>
          </h1>
          <p className="text-muted text-sm mt-2 font-mono">
            AI-powered waste classification & recycling guide
          </p>
        </div>

        <div className="bg-surface border border-border rounded-xl p-6">
          {isFirebaseConfigured ? (
            <>
              <div className="flex gap-2 mb-5">
                <button
                  onClick={() => setMode("login")}
                  className={`flex-1 py-2 rounded-lg font-mono text-sm ${mode === "login" ? "bg-accent text-panel font-bold" : "bg-surface2 text-muted"}`}
                >
                  Log In
                </button>
                <button
                  onClick={() => setMode("signup")}
                  className={`flex-1 py-2 rounded-lg font-mono text-sm ${mode === "signup" ? "bg-accent text-panel font-bold" : "bg-surface2 text-muted"}`}
                >
                  Sign Up
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  type="email"
                  required
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg bg-panel border border-border text-white text-sm focus:outline-none focus:border-accent"
                />
                <input
                  type="password"
                  required
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg bg-panel border border-border text-white text-sm focus:outline-none focus:border-accent"
                />
                {error && <p className="text-danger text-xs">{error}</p>}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 rounded-lg bg-accent text-panel font-bold text-sm disabled:opacity-60"
                >
                  {loading ? "Please wait..." : mode === "signup" ? "Create Account" : "Log In"}
                </button>
              </form>

              <div className="flex items-center gap-3 my-5">
                <div className="h-px bg-border flex-1" />
                <span className="text-muted text-xs font-mono">OR</span>
                <div className="h-px bg-border flex-1" />
              </div>
            </>
          ) : (
            <p className="text-muted text-sm mb-4 font-mono text-center">
              Firebase isn't configured yet — explore the full app in Demo Mode.
            </p>
          )}

          <button
            onClick={handleDemo}
            className="w-full py-2.5 rounded-lg bg-surface2 border border-accent/40 text-accent font-bold text-sm hover:bg-accent/10"
          >
            🚀 Launch Demo Mode
          </button>
        </div>
      </div>
    </div>
  );
}
