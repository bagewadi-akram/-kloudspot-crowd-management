import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  IconButton,
  InputAdornment,
  TextField,
} from "@mui/material";

import {
  VisibilityRounded,
  VisibilityOffRounded,
  DashboardRounded,
  ArrowForwardRounded,
} from "@mui/icons-material";

import "./Login.css";
import { useNavigate } from "react-router-dom";
import CircularProgress from "@mui/material/CircularProgress";
import useAuth from "../hooks/useAuth";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const trimmedEmail = email.trim();

    if (!trimmedEmail || !password) {
      setError("Please enter your email and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);
      await login(trimmedEmail, password);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setError(
        error.response?.data?.errorMessage ||
          "Unable to sign in. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <main className="landing-page">
      <div className="landing-background" />
      <div className="landing-shade" />

      <header className="landing-header">
        <div className="brand">
          <div className="brand-symbol">
            <DashboardRounded />
          </div>
          <span>KLOUDSPOT</span>
        </div>

        <span className="header-caption">CROWD INTELLIGENCE PLATFORM</span>
      </header>

      <section className="landing-content">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="hero-line" />
            INTELLIGENT CROWD MANAGEMENT
          </div>

          <h1>
            Every space.
            <br />
            <span>Understood.</span>
          </h1>

          <p className="hero-description">
            Real-time crowd intelligence that helps you understand movement,
            monitor occupancy and create safer spaces.
          </p>

          <div className="hero-highlights">
            <div className="hero-highlight">
              <span className="highlight-dot" />
              Real-time occupancy
            </div>

            <div className="hero-highlight">
              <span className="highlight-dot" />
              Actionable insights
            </div>
          </div>
        </div>

        <div className="login-panel">
          <div className="panel-brand">
            <div className="kloudspot-logo">
              <svg
                viewBox="0 0 40 48"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M20 1C9.5 1 1 9.5 1 20c0 13 19 27 19 27s19-14 19-27C39 9.5 30.5 1 20 1Z"
                  fill="#fff"
                />
                <circle cx="20" cy="19" r="5.5" fill="#08716b" />
              </svg>
            </div>

            <span>kloudspot</span>
          </div>

          {error && (
            <Alert severity="error" className="login-error">
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} className="login-form">
            <TextField
              fullWidth
              size="small"
              label="Email address"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
              required
            />

            <TextField
              label="Password"
              type={showPassword ? "text" : "password"}
              fullWidth
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword((previous) => !previous)}
                        edge="end"
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showPassword ? (
                          <VisibilityOffRounded />
                        ) : (
                          <VisibilityRounded />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              className="signin-button"
              endIcon={!loading && <ArrowForwardRounded />}
              disabled={loading}
            >
              {loading ? (
                <CircularProgress size={21} color="inherit" />
              ) : (
                "Sign in"
              )}
            </Button>
          </Box>
        </div>
      </section>

      <footer className="landing-footer">
        © 2026 Kloudspot. All rights reserved.
      </footer>
    </main>
  );
}

export default Login;
