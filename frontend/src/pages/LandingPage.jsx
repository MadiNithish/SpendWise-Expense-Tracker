
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronRight,
  CircleDollarSign,
  ShieldCheck,
  Sparkles,
  Wallet,
  TrendingUp,
  PieChart,
  Menu,
  X,
} from 'lucide-react';

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const features = [
  {
    icon: Wallet,
    title: 'All your money, in one view',
    text: 'See your balance, income, and expenses together in a clear monthly overview.',
  },
  {
    icon: BarChart3,
    title: 'Understand your cash flow',
    text: 'Visualize how money moves over time and spot patterns worth paying attention to.',
  },
  {
    icon: PieChart,
    title: 'Know where it goes',
    text: 'Explore spending by category and get a clearer picture of your everyday habits.',
  },
  {
    icon: ShieldCheck,
    title: 'Your own private workspace',
    text: 'Sign in to keep your personal transactions connected to your account.',
  },
];

export default function LandingPage() {
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const dashboardPath = user ? '/dashboard' : '/register';

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="landing-page">

      {/* Navigation */}
      <header className="landing-nav">

        <a
          className="landing-brand"
          href="#home"
          onClick={closeMenu}
        >
          <span className="landing-brand-icon">
            <Wallet size={19} />
          </span>
          <span>spendwise</span>
        </a>

        <button
          className="landing-menu-toggle"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav className={menuOpen ? 'landing-links open' : 'landing-links'}>

          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#features" onClick={closeMenu}>Features</a>
          <a href="#about" onClick={closeMenu}>About</a>

          {user ? (
            <Link
              className="landing-login"
              to="/dashboard"
              onClick={closeMenu}
            >
              Dashboard <ArrowUpRight size={15} />
            </Link>
          ) : (
            <Link
              className="landing-login"
              to="/login"
              onClick={closeMenu}
            >
              Login <ArrowUpRight size={15} />
            </Link>
          )}

          <Link
            className="landing-nav-cta"
            to={dashboardPath}
            onClick={closeMenu}
          >
            {user ? 'Open app' : 'Get started'}
            <ArrowRight size={16} />
          </Link>

        </nav>
      </header>

      {/* Hero Section */}
      <section className="landing-hero" id="home">

        <div className="landing-hero-glow landing-glow-one" />
        <div className="landing-hero-glow landing-glow-two" />

        <div className="landing-hero-inner">

          <div className="landing-hero-copy">

            <div className="landing-eyebrow">
              <Sparkles size={14} />
              A clearer way to manage money
            </div>

            <h1>
              Your money,
              <br />
              <em>in focus.</em>
            </h1>

            <p className="landing-lead">
              Take control of your everyday finances. Track income,
              understand expenses, and build better money habits —
              one step at a time.
            </p>

            {/* Hero Buttons */}
            <div className="landing-hero-actions">

              <Link
                className="landing-primary"
                to={dashboardPath}
              >
                {user ? 'Go to dashboard' : 'Get started for free'}
                <ArrowUpRight size={17} />
              </Link>

              {!user && (
                <Link
                  className="landing-hero-login"
                  to="/login"
                >
                  Login
                  <ArrowRight size={16} />
                </Link>
              )}

              <a
                className="landing-secondary"
                href="#features"
              >
                Explore features
                <ChevronRight size={16} />
              </a>

            </div>

            <div className="landing-trust">
              <span><Check size={14} /> Simple to use</span>
              <span><Check size={14} /> Clear insights</span>
              <span><Check size={14} /> Made for you</span>
            </div>

          </div>

          {/* Dashboard Preview */}
          <div
            className="landing-preview-wrap"
            aria-label="Illustration of a personal finance dashboard"
          >

            <div className="landing-preview-orbit" />

            <div className="landing-preview">

              <div className="preview-top">
                <div>
                  <i className="preview-dot" />
                  <i className="preview-dot" />
                  <i className="preview-dot" />
                </div>

                <span>YOUR OVERVIEW</span>
                <span className="preview-avatar">S</span>
              </div>

              <div className="preview-greeting">
                Good money habits start here.
              </div>

              <div className="preview-balance">
                <span>Total balance</span>
                <strong>₹ 48,520</strong>
                <small>
                  <TrendingUp size={13} />
                  Your finances at a glance
                </small>
              </div>

              <div className="preview-stats">

                <div>
                  <span>
                    <i className="preview-income" />
                    Income
                  </span>
                  <b>₹ 62,000</b>
                </div>

                <div>
                  <span>
                    <i className="preview-expense" />
                    Expenses
                  </span>
                  <b>₹ 13,480</b>
                </div>

              </div>

              <div className="preview-chart-head">
                <b>Cash flow</b>
                <span>Last 6 months</span>
              </div>

              <div className="preview-chart">
                {[38, 57, 44, 72, 55, 88, 64, 78, 51, 94, 69, 83].map(
                  (height, index) => (
                    <i
                      key={index}
                      style={{ '--bar-height': `${height}%` }}
                    />
                  )
                )}
              </div>

              <div className="preview-chart-labels">
                <span>JUL</span>
                <span>AUG</span>
                <span>SEP</span>
                <span>OCT</span>
                <span>NOV</span>
                <span>DEC</span>
              </div>

            </div>

            <div className="preview-float">
              <span className="preview-float-icon">
                <CircleDollarSign size={19} />
              </span>

              <span>
                <small>Spend with clarity</small>
                <b>Every rupee counts.</b>
              </span>
            </div>

          </div>
        </div>

        <div className="landing-hero-bottom">
          <span>SPEND WITH INTENTION</span>
          <span>PLAN WITH CONFIDENCE</span>
          <span>MAKE PROGRESS VISIBLE</span>
        </div>

      </section>

      {/* Features Section */}
      <section className="landing-features section-wrap" id="features">

        <div className="section-intro">
          <span className="landing-section-kicker">
            THE SPENDWISE TOOLKIT
          </span>

          <h2>
            Clarity for the money
            <br />
            moments that matter.
          </h2>

          <p>
            Everything you need to understand your finances,
            without making money management feel complicated.
          </p>
        </div>

        <div className="landing-feature-grid">

          {features.map(({ icon: Icon, title, text }, index) => (
            <article className="landing-feature-card" key={title}>

              <span className={`landing-feature-icon feature-${index}`}>
                <Icon size={21} />
              </span>

              <span className="feature-number">
                0{index + 1}
              </span>

              <h3>{title}</h3>
              <p>{text}</p>

            </article>
          ))}

        </div>
      </section>

      {/* About Section */}
      <section className="landing-about" id="about">

        <div className="landing-about-inner">

          <div className="about-mark">
            <Wallet size={26} />
            <span>spendwise</span>
          </div>

          <div className="about-copy">

            <span className="landing-section-kicker">
              A LITTLE MORE ABOUT US
            </span>

            <h2>
              Better money habits
              <br />
              start with <em>awareness.</em>
            </h2>

            <p>
              SpendWise is a personal expense tracker designed to make
              your money easier to understand. Record income and expenses,
              review monthly summaries, and use simple visual insights
              to make more informed everyday decisions.
            </p>

            <Link to={dashboardPath} className="about-link">
              {user ? 'Return to your dashboard' : 'Start your journey'}
              <ArrowUpRight size={16} />
            </Link>

          </div>

          <div className="about-note">
            <Sparkles size={18} />
            <strong>
              Small steps.
              <br />
              Clearer choices.
            </strong>
            <span>
              Make your money work with intention.
            </span>
          </div>

        </div>
      </section>

      {/* Final Call To Action */}
      <section className="landing-final-cta">

        <div>
          <span className="landing-section-kicker">
            READY WHEN YOU ARE
          </span>

          <h2>
            Bring your finances
            <br />
            into focus.
          </h2>

          <p>
            Start building a clearer picture of your money today.
          </p>
        </div>

        <Link to={dashboardPath} className="landing-primary">
          {user ? 'Open SpendWise' : 'Create your free account'}
          <ArrowUpRight size={17} />
        </Link>

      </section>

      {/* Footer */}
      <footer className="landing-footer">

        <a className="landing-brand" href="#home">
          <span className="landing-brand-icon">
            <Wallet size={18} />
          </span>
          <span>spendwise</span>
        </a>

        <span>© 2026 SpendWise. Built for better money habits.</span>

        <a href="#home">Back to top ↑</a>

      </footer>

    </main>
  );
}
