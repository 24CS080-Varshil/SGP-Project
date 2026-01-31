import { useState } from "react";
import "./Auth.css";

export default function Auth() {
  const [mode, setMode] = useState<"login" | "register">("login");

  return (
    <div className="auth-container">
      {/* LEFT SIDE */}
      <div className="auth-left">
        <div className="back">← Back to Store</div>

        <div className="left-content">
          <h1>Welcome to WoodMaps Co.</h1>
          <p>
            Join our community of explorers and bring the beauty of handcrafted
            wooden maps into your home.
          </p>
        </div>

        <div className="stats">
          <div>
            <strong>10,000+</strong>
            <span>Happy Customers</span>
          </div>
          <div>
            <strong>50+</strong>
            <span>Countries Shipped</span>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="auth-right">
        <div className="form-box">
          {/* Tabs */}
          <div className="tabs">
            <button
              className={mode === "login" ? "active" : ""}
              onClick={() => setMode("login")}
            >
              Sign In
            </button>
            <button
              className={mode === "register" ? "active" : ""}
              onClick={() => setMode("register")}
            >
              Create Account
            </button>
          </div>

          <h2>{mode === "login" ? "Welcome back" : "Create account"}</h2>
          <p className="subtitle">
            {mode === "login"
              ? "Sign in to access your account and orders"
              : "Create an account to start shopping"}
          </p>

          <form>
            <input type="email" placeholder="Email address" />
            <input type="password" placeholder="Password" />

            {mode === "login" && (
              <div className="options">
                <label>
                  <input type="checkbox" />
                  Keep me signed in
                </label>
                <a>Forgot password?</a>
              </div>
            )}

            <button className="primary">
              {mode === "login" ? "Sign In" : "Create Account"}
            </button>
          </form>

          <div className="divider">OR CONTINUE WITH</div>

          <div className="social">
            <button>Google</button>
            <button>GitHub</button>
          </div>
        </div>
      </div>
    </div>
  );
}
