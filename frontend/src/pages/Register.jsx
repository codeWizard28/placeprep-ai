import { Link } from "react-router-dom";
import { UserRound, Mail, Lock } from "lucide-react";
import "./Auth.css";

function Register() {
  return (
    <main className="auth-page">
      <div className="auth-card">
        <Link to="/" className="auth-logo">
          PlacePrep <span>AI</span>
        </Link>

        <h1>Create your account</h1>
        <p>Start your preparation journey today.</p>

        <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
          {/* Full Name */}
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <div className="input-wrapper">
              <UserRound size={20} />
              <input
                type="text"
                id="name"
                placeholder="Enter your name"
                autoComplete="name"
                required
              />
            </div>
          </div>

          {/* Email Address */}
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <div className="input-wrapper">
              <Mail size={20} />
              <input
                type="email"
                id="email"
                placeholder="Enter your email"
                autoComplete="email"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="input-wrapper">
              <Lock size={20} />
              <input
                type="password"
                id="password"
                placeholder="Create a password"
                autoComplete="new-password"
                required
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <div className="input-wrapper">
              <Lock size={20} />
              <input
                type="password"
                id="confirmPassword"
                placeholder="Confirm your password"
                autoComplete="new-password"
                required
              />
            </div>
          </div>

          <button type="submit" className="auth-btn">
            Create Account
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign In</Link>
        </p>
      </div>
    </main>
  );
}

export default Register;
