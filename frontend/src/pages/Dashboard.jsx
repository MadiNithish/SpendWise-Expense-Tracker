
import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Plus,
  Search,
  CalendarDays,
  Wallet,
  TrendingUp,
  TrendingDown,
  MoreHorizontal,
  Pencil,
  Trash2,
  Download,
  Bell,
  Menu,
} from 'lucide-react';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

import api from '../services/api';
import Sidebar from '../components/Sidebar';
import TransactionModal from '../components/TransactionModal';

const money = n =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n || 0);

const COLORS = [
  '#7667e8',
  '#38b99b',
  '#f4ad59',
  '#ec7896',
  '#62a7dc',
  '#9a83ca',
  '#9bc47b',
  '#e18c63',
];

const monthNow = () => new Date().toISOString().slice(0, 7);

export default function Dashboard() {
  const [active, setActive] = useState('Overview');

  // Mobile sidebar state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Lock background scrolling when mobile sidebar is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    };
  }, [mobileMenuOpen]);

  const [month, setMonth] = useState(monthNow());

  const [summary, setSummary] = useState({
    income: 0,
    expenses: 0,
    balance: 0,
    categories: [],
    monthly: [],
  });

  const [transactions, setTransactions] = useState([]);
  const [modal, setModal] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [busy, setBusy] = useState(true);
  const [menuId, setMenuId] = useState(null);

  const load = async () => {
    setBusy(true);

    try {
      const [s, t] = await Promise.all([
        api.get('/transactions/summary', {
          params: { month },
        }),
        api.get('/transactions', {
          params: { month },
        }),
      ]);

      setSummary(s.data);
      setTransactions(t.data.transactions);
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    load().catch(console.error);
  }, [month]);

  const filtered = useMemo(
    () =>
      transactions.filter(
        t =>
          (filter === 'all' || t.type === filter) &&
          `${t.title} ${t.category}`
            .toLowerCase()
            .includes(search.toLowerCase())
      ),
    [transactions, filter, search]
  );

  const save = async payload => {
    if (modal?._id) {
      await api.put(`/transactions/${modal._id}`, payload);
    } else {
      await api.post('/transactions', payload);
    }

    setModal(null);
    await load();
  };

  const remove = async id => {
    if (!window.confirm('Delete this transaction?')) return;

    await api.delete(`/transactions/${id}`);

    setMenuId(null);
    await load();
  };

  const exportCsv = () => {
    const rows = [
      ['Title', 'Type', 'Category', 'Date', 'Amount'],
      ...filtered.map(t => [
        t.title,
        t.type,
        t.category,
        new Date(t.date).toLocaleDateString(),
        t.amount,
      ]),
    ];

    const csv = rows
      .map(r =>
        r
          .map(v => `"${String(v).replaceAll('"', '""')}"`)
          .join(',')
      )
      .join('\n');

    const a = document.createElement('a');

    a.href = URL.createObjectURL(
      new Blob([csv], { type: 'text/csv' })
    );

    a.download = 'spendwise-transactions.csv';
    a.click();

    URL.revokeObjectURL(a.href);
  };

  const dateLabel = new Date(
    `${month}-02T00:00:00`
  ).toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="app-shell">

      {/* Sidebar */}
      <Sidebar
        active={active}
        setActive={setActive}
        mobileOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <main className="main-area">

        {/* Topbar */}
        <header className="topbar">

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <Menu size={23} />
          </button>

          <div className="mobile-brand">
            <span className="mobile-brand-icon">◈</span>
            spendwise
          </div>

          <div className="breadcrumb">
            Workspace <span>/</span> <strong>{active}</strong>
          </div>

          <div className="top-actions">

            <span className="top-date">
              <CalendarDays size={15} />
              {new Date().toLocaleDateString('en-IN', {
                weekday: 'short',
                day: 'numeric',
                month: 'short',
              })}
            </span>

            <button
              type="button"
              className="icon-btn notification"
              aria-label="Notifications"
            >
              <Bell size={18} />
              <i />
            </button>

          </div>
        </header>

        <div className="page-content">

          {/* Page heading */}
          <div className="page-heading">

            <div>
              <div className="eyebrow dark-eyebrow">
                YOUR FINANCIAL OVERVIEW
              </div>

              <h1>
                {active === 'Overview'
                  ? 'Good money habits start here.'
                  : active === 'Transactions'
                    ? 'Your transactions.'
                    : 'Spending insights.'}
              </h1>

              <p>
                Here's what's happening with your money.
              </p>
            </div>

            <div className="heading-actions">

              <input
                className="month-input"
                type="month"
                value={month}
                onChange={e => setMonth(e.target.value)}
              />

              <button
                type="button"
                className="primary-btn"
                onClick={() => setModal({})}
              >
                <Plus size={17} />
                Add transaction
              </button>

            </div>
          </div>

          {/* Statistics */}
          <section className="stats-grid">

            <article className="stat-card balance-card">

              <div className="stat-top">
                <span>Total balance</span>
                <span className="stat-icon">
                  <Wallet size={18} />
                </span>
              </div>

              <div className="stat-value">
                {money(summary.balance)}
              </div>

              <div className="stat-foot">
                <span className="trend neutral">
                  <TrendingUp size={13} />
                  Monthly net
                </span>
                <span>For {dateLabel}</span>
              </div>

              <div className="balance-decoration" />

            </article>

            <article className="stat-card">

              <div className="stat-top">
                <span>Total income</span>
                <span className="stat-icon green">
                  <ArrowDownLeft size={18} />
                </span>
              </div>

              <div className="stat-value">
                {money(summary.income)}
              </div>

              <div className="stat-foot">
                <span className="trend positive">
                  <TrendingUp size={13} />
                  Money in
                </span>
                <span>{summary.count || 0} entries</span>
              </div>

            </article>

            <article className="stat-card">

              <div className="stat-top">
                <span>Total expenses</span>
                <span className="stat-icon orange">
                  <ArrowUpRight size={18} />
                </span>
              </div>

              <div className="stat-value">
                {money(summary.expenses)}
              </div>

              <div className="stat-foot">
                <span className="trend negative">
                  <TrendingDown size={13} />
                  Money out
                </span>
                <span>{summary.count || 0} entries</span>
              </div>

            </article>

            <article className="stat-card">

              <div className="stat-top">
                <span>Savings rate</span>
                <span className="stat-icon purple">
                  <TrendingUp size={18} />
                </span>
              </div>

              <div className="stat-value">
                {summary.income
                  ? Math.max(
                      0,
                      Math.round(
                        (summary.balance / summary.income) * 100
                      )
                    )
                  : 0}%
              </div>

              <div className="stat-foot">
                <span className="trend neutral">
                  Income retained
                </span>
                <span>This month</span>
              </div>

            </article>

          </section>

          {/* Charts */}
          <section className="charts-grid">

            <article className="panel chart-panel">

              <div className="panel-heading">
                <div>
                  <h3>Cash flow</h3>
                  <p>Income vs expenses · Last 6 months</p>
                </div>

                <span className="panel-menu">
                  <MoreHorizontal size={19} />
                </span>
              </div>

              <div className="chart-legend">
                <span>
                  <i className="legend-income" />
                  Income
                </span>

                <span>
                  <i className="legend-expense" />
                  Expenses
                </span>
              </div>

              <div className="bar-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={summary.monthly || []}
                    barGap={7}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#edf0f5"
                    />

                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{
                        fill: '#9299aa',
                        fontSize: 11,
                      }}
                    />

                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{
                        fill: '#9299aa',
                        fontSize: 10,
                      }}
                      tickFormatter={v =>
                        v >= 1000 ? `${v / 1000}k` : v
                      }
                      width={38}
                    />

                    <Tooltip
                      formatter={v => money(v)}
                      contentStyle={{
                        border: '1px solid #edf0f5',
                        borderRadius: 12,
                        fontSize: 12,
                      }}
                    />

                    <Bar
                      dataKey="income"
                      fill="#42b99a"
                      radius={[5, 5, 0, 0]}
                      maxBarSize={18}
                    />

                    <Bar
                      dataKey="expenses"
                      fill="#8274e8"
                      radius={[5, 5, 0, 0]}
                      maxBarSize={18}
                    />

                  </BarChart>
                </ResponsiveContainer>
              </div>

            </article>

            <article className="panel chart-panel">

              <div className="panel-heading">
                <div>
                  <h3>Where it goes</h3>
                  <p>Expense categories · {dateLabel}</p>
                </div>

                <span className="panel-menu">
                  <MoreHorizontal size={19} />
                </span>
              </div>

              {summary.categories?.length ? (
                <>
                  <div className="donut-wrap">

                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>

                        <Pie
                          data={summary.categories}
                          dataKey="value"
                          nameKey="name"
                          innerRadius="62%"
                          outerRadius="84%"
                          paddingAngle={3}
                          stroke="none"
                        >
                          {summary.categories.map((e, i) => (
                            <Cell
                              key={e.name}
                              fill={COLORS[i % COLORS.length]}
                            />
                          ))}
                        </Pie>

                        <Tooltip
                          formatter={v => money(v)}
                        />

                      </PieChart>
                    </ResponsiveContainer>

                    <div className="donut-center">
                      <strong>{money(summary.expenses)}</strong>
                      <span>Total spent</span>
                    </div>

                  </div>

                  <div className="category-legend">

                    {summary.categories.slice(0, 4).map((c, i) => (
                      <div key={c.name}>

                        <span>
                          <i
                            style={{
                              background: COLORS[i % COLORS.length],
                            }}
                          />
                          {c.name}
                        </span>

                        <strong>
                          {Math.round(
                            (c.value / (summary.expenses || 1)) * 100
                          )}%
                        </strong>

                      </div>
                    ))}

                  </div>
                </>
              ) : (
                <div className="empty-chart">
                  <div className="empty-chart-icon">◌</div>
                  <strong>No expense data yet</strong>
                  <span>
                    Add expenses to see your breakdown.
                  </span>
                </div>
              )}

            </article>

          </section>

          {/* Transactions */}
          <section className="panel transactions-panel">

            <div className="panel-heading transactions-heading">

              <div>
                <h3>
                  {active === 'Insights'
                    ? 'Recent activity'
                    : 'Recent transactions'}
                </h3>

                <p>
                  Your latest money movements for {dateLabel}
                </p>
              </div>

              <div className="table-actions">

                <button
                  type="button"
                  className="secondary-btn export-btn"
                  onClick={exportCsv}
                >
                  <Download size={15} />
                  Export
                </button>

                <button
                  type="button"
                  className="text-btn"
                  onClick={() => setActive('Transactions')}
                >
                  View all <ArrowUpRight size={14} />
                </button>

              </div>

            </div>

            <div className="table-toolbar">

              <div className="search-box">
                <Search size={16} />

                <input
                  placeholder="Search transactions…"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>

              <div className="filter-tabs">

                {['all', 'income', 'expense'].map(f => (
                  <button
                    key={f}
                    type="button"
                    className={filter === f ? 'chosen' : ''}
                    onClick={() => setFilter(f)}
                  >
                    {f === 'all'
                      ? 'All'
                      : f[0].toUpperCase() + f.slice(1)}
                  </button>
                ))}

              </div>

            </div>

            <div className="table-scroll">

              <table>

                <thead>
                  <tr>
                    <th>TRANSACTION</th>
                    <th>CATEGORY</th>
                    <th>DATE</th>
                    <th>AMOUNT</th>
                    <th />
                  </tr>
                </thead>

                <tbody>

                  {busy ? (
                    <tr>
                      <td colSpan="5" className="table-empty">
                        Loading transactions…
                      </td>
                    </tr>
                  ) : filtered.length ? (
                    filtered.map(t => (
                      <tr key={t._id}>

                        <td>
                          <div className="transaction-name">

                            <span
                              className={`transaction-symbol ${t.type}`}
                            >
                              {t.type === 'income'
                                ? <ArrowDownLeft size={16} />
                                : <ArrowUpRight size={16} />}
                            </span>

                            <div>
                              <strong>{t.title}</strong>
                              <small>
                                {t.note ||
                                  (t.type === 'income'
                                    ? 'Income'
                                    : 'Expense')}
                              </small>
                            </div>

                          </div>
                        </td>

                        <td>
                          <span className="category-pill">
                            {t.category}
                          </span>
                        </td>

                        <td className="date-cell">
                          {new Date(t.date).toLocaleDateString(
                            'en-IN',
                            {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric',
                            }
                          )}
                        </td>

                        <td className={`amount-cell ${t.type}`}>
                          {t.type === 'income' ? '+' : '−'}
                          {money(t.amount)}
                        </td>

                        <td className="row-menu-cell">

                          <button
                            type="button"
                            className="icon-btn row-menu"
                            onClick={() =>
                              setMenuId(
                                menuId === t._id ? null : t._id
                              )
                            }
                            aria-label="Transaction options"
                          >
                            <MoreHorizontal size={18} />
                          </button>

                          {menuId === t._id && (
                            <div className="row-menu-pop">

                              <button
                                type="button"
                                onClick={() => {
                                  setModal(t);
                                  setMenuId(null);
                                }}
                              >
                                <Pencil size={14} />
                                Edit
                              </button>

                              <button
                                type="button"
                                className="delete-action"
                                onClick={() => remove(t._id)}
                              >
                                <Trash2 size={14} />
                                Delete
                              </button>

                            </div>
                          )}

                        </td>

                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="table-empty">

                        <div className="empty-state">
                          <span>✦</span>
                          <strong>No transactions found</strong>

                          <small>
                            Try another filter or add your first transaction.
                          </small>

                          <button
                            type="button"
                            className="text-btn"
                            onClick={() => setModal({})}
                          >
                            Add a transaction
                            <ArrowUpRight size={14} />
                          </button>
                        </div>

                      </td>
                    </tr>
                  )}

                </tbody>

              </table>

            </div>

            <div className="table-footer">
              Showing <strong>{filtered.length}</strong> of{' '}
              <strong>{transactions.length}</strong> transactions

              <span>Amounts in INR (₹)</span>
            </div>

          </section>

          <footer className="page-footer">
            Made for mindful money management
            <span>SpendWise © 2026</span>
          </footer>

        </div>

      </main>

      {/* Transaction Modal */}
      {modal && (
        <TransactionModal
          initial={modal._id ? modal : null}
          onClose={() => setModal(null)}
          onSave={save}
        />
      )}

    </div>
  );
}
