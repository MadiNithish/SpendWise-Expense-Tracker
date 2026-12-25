
import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Wallet,
  ArrowUpRight,
  Eye,
  EyeOff,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AuthPage({ mode }) {
  const isRegister = mode === 'register';

  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    name: '',
    email: location.state?.email || '',
    password: ''
  });

  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const { login, register } = useAuth();

  const change = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);

    try {
      if (isRegister) {
        // Register a new account
        await register(form);

        // Redirect to login with email only
        navigate('/login', {
          replace: true,
          state: {
            message: 'Account created successfully! Please sign in.',
            email: form.email
          }
        });

      } else {
        // Login existing user
        await login({
          email: form.email,
          password: form.password
        });

        // Redirect to dashboard
        navigate('/dashboard', {
          replace: true
        });
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Something went wrong. Please try again.'
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="auth-shell">

      {/* Left visual section */}
      <section className="auth-visual">

        <div className="brand brand-light">
          <span className="brand-icon">
            <Wallet size={20} />
          </span>
          spendwise
        </div>

        <div className="visual-copy">
          <span className="eyebrow">
            <Sparkles size={14} />
            YOUR MONEY, IN FOCUS
          </span>

          <h1>
            Make every
            <br />
            rupee <em>count.</em>
          </h1>

          <p>
            A clearer picture of your money starts with a
            small step. Track spending, build better habits,
            and feel in control.
          </p>
        </div>

        <div className="visual-card">
          <div className="mini-label">
            YOUR FINANCIAL SNAPSHOT
          </div>

          <div className="visual-amount">
            ₹ 24,680
            <span>+12.8%</span>
          </div>

          <div className="visual-bars">
            <i /><i /><i /><i />
            <i /><i /><i /><i />
            <i /><i /><i /><i />
          </div>

          <div className="visual-foot">
            <span>Spending overview</span>
            <span>Last 30 days</span>
          </div>
        </div>

        <div className="visual-orb orb-one" />
        <div className="visual-orb orb-two" />

      </section>

      {/* Right authentication section */}
      <section className="auth-panel">

        <div className="auth-top">
          <span>Already tracking?</span>

          <Link to={isRegister ? '/login' : '/register'}>
            {isRegister ? 'Sign in' : 'Create account'}
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="auth-form-wrap">

          <div className="form-icon">
            <Wallet size={22} />
          </div>

          <div className="form-kicker">
            WELCOME {isRegister ? 'ABOARD' : 'BACK'}
          </div>

          <h2>
            {isRegister
              ? 'Start your money journey'
              : 'Good to see you again.'}
          </h2>

          <p className="muted">
            {isRegister
              ? 'Create an account to bring your finances into focus.'
              : 'Sign in to pick up right where you left off.'}
          </p>

          {/* Registration success message */}
          {!isRegister && location.state?.message && (
            <div className="success-box" role="status">
              {location.state.message}
            </div>
          )}

          <form onSubmit={submit}>

            {isRegister && (
              <label>
                Your name

                <input
                  name="name"
                  value={form.name}
                  onChange={change}
                  placeholder="Enter your full name"
                  required
                  autoComplete="name"
                />
              </label>
            )}

            <label>
              Email address

              <input
                name="email"
                type="email"
                value={form.email}
                onChange={change}
                placeholder="you@example.com"
                required
                autoComplete="email"
              />
            </label>

            <label>
              Password

              <div className="password-wrap">

                <input
                  name="password"
                  type={show ? 'text' : 'password'}
                  value={form.password}
                  onChange={change}
                  placeholder="At least 6 characters"
                  required
                  minLength={6}
                  autoComplete={
                    isRegister
                      ? 'new-password'
                      : 'off'
                  }
                />

                <button
                  type="button"
                  className="show-pass"
                  onClick={() => setShow(!show)}
                  aria-label="Toggle password visibility"
                >
                  {show
                    ? <EyeOff size={17} />
                    : <Eye size={17} />}
                </button>

              </div>
            </label>

            {error && (
              <div className="error-box" role="alert">
                {error}
              </div>
            )}

            <button
              className="primary-btn full-btn"
              disabled={busy}
            >
              {busy
                ? 'Please wait…'
                : isRegister
                  ? 'Create my account'
                  : 'Sign in'}

              <ArrowUpRight size={17} />
            </button>

          </form>

          <div className="form-note">
            By continuing, you agree to use SpendWise responsibly.
          </div>

        </div>

        <div className="auth-bottom">
          © 2026 SpendWise
          <span>Built for better money habits</span>
        </div>

      </section>

    </main>
  );
}
