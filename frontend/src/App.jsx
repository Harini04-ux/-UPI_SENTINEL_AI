import { useState, useEffect } from "react";
import axios from "axios";
import {
  ShieldCheck, ShieldAlert, Activity, Search,
  LayoutDashboard, CreditCard, Bell, Settings,
  TrendingUp, ArrowUpRight, Menu, X, RefreshCw
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area,
  XAxis, YAxis, Tooltip, CartesianGrid
} from "recharts";
import "./App.css";

const API = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const initialForm = {
  step: 100,
  type: "TRANSFER",
  amount: 500000,
  oldbalanceOrg: 500000,
  newbalanceOrig: 0,
  oldbalanceDest: 0,
  newbalanceDest: 500000
};

const chartData = [
  { time: "09 AM", transactions: 32 },
  { time: "10 AM", transactions: 48 },
  { time: "11 AM", transactions: 39 },
  { time: "12 PM", transactions: 65 },
  { time: "01 PM", transactions: 52 },
  { time: "02 PM", transactions: 78 },
  { time: "03 PM", transactions: 61 }
];

function App() {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [backendStatus, setBackendStatus] = useState("Checking");
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("Overview");

  const checkBackend = async () => {
    try {
      const response = await axios.get(`${API}/health`, {
        timeout: 5000
      });

      setBackendStatus(
        response.data.status === "healthy" &&
        response.data.model_loaded ? "Online" : "Unavailable"
      );
    } catch {
      setBackendStatus("Offline");
    }
  };

  useEffect(() => {
    checkBackend();
    const timer = setInterval(checkBackend, 15000);
    return () => clearInterval(timer);
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({
      ...previous,
      [name]: name === "type" ? value : Number(value)
    }));
  };

  const analyzeTransaction = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await axios.post(`${API}/predict`, form, {
        timeout: 15000
      });

      setResult(response.data);

      setHistory((previous) => [
        {
          id: Date.now(),
          type: form.type,
          amount: form.amount,
          decision: response.data.decision,
          probability: response.data.fraud_probability
        },
        ...previous
      ]);
    } catch (err) {
      setError(
        err.response?.data?.detail
          ? JSON.stringify(err.response.data.detail)
          : "Unable to connect to the backend. Check that the API server is running."
      );
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setForm(initialForm);
    setResult(null);
    setError("");
  };

  const formatPercent = (value) =>
    `${(Number(value) * 100).toFixed(2)}%`;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><ShieldCheck size={25} /></div>
          <div>
            <h2>UPI SENTINEL</h2>
            <span>AI FRAUD DETECTION</span>
          </div>
        </div>

        <div className="nav-label">WORKSPACE</div>
        <nav>
          <button
            className={activeTab === "Overview" ? "nav-item active" : "nav-item"}
            onClick={() => setActiveTab("Overview")}
          >
            <LayoutDashboard size={19} /> Overview
          </button>
          <button
            className={activeTab === "Transactions" ? "nav-item active" : "nav-item"}
            onClick={() => setActiveTab("Transactions")}
          >
            <CreditCard size={19} /> Transactions
          </button>
          <button
            className={activeTab === "Alerts" ? "nav-item active" : "nav-item"}
            onClick={() => setActiveTab("Alerts")}
          >
            <Bell size={19} /> Alerts
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="security-card">
            <ShieldCheck size={22} />
            <strong>AI Protection Active</strong>
            <span>Fraud monitoring system</span>
          </div>
          <button
            className="nav-item"
            onClick={() => setActiveTab("Settings")}
          >
            <Settings size={19} /> Settings
          </button>
          <div className="profile">
            <div className="avatar">US</div>
            <div>
              <strong>Security Admin</strong>
              <span>Administrator</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <div className="breadcrumb">Workspace / {activeTab}</div>
            <h1>{activeTab}</h1>
          </div>
          <div className="topbar-right">
            <div className={`status-pill ${backendStatus.toLowerCase()}`}>
              <span className="status-dot"></span>
              Backend {backendStatus}
            </div>
            <button className="icon-button" onClick={checkBackend} title="Refresh API status">
              <RefreshCw size={18} />
            </button>
            <div className="top-avatar">HA</div>
          </div>
        </header>

        <section className="welcome-section">
          <div>
            <p className="eyebrow">INTELLIGENT TRANSACTION SECURITY</p>
            <h2>Good day, Administrator <span>✦</span></h2>
            <p>Monitor and analyze digital transactions with AI-powered fraud detection.</p>
          </div>
          <div className="date-chip"><Activity size={16} /> Live monitoring dashboard</div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-top">
              <span>Transactions Analyzed</span>
              <div className="stat-icon blue"><Activity size={19} /></div>
            </div>
            <h3>{history.length}</h3>
            <p>Current session</p>
          </div>
          <div className="stat-card">
            <div className="stat-top">
              <span>Fraud Alerts</span>
              <div className="stat-icon red"><ShieldAlert size={19} /></div>
            </div>
            <h3>{history.filter((item) => item.decision === "FRAUD ALERT").length}</h3>
            <p>Detected in this session</p>
          </div>
          <div className="stat-card">
            <div className="stat-top">
              <span>Genuine Transactions</span>
              <div className="stat-icon green"><ShieldCheck size={19} /></div>
            </div>
            <h3>{history.filter((item) => item.decision === "GENUINE").length}</h3>
            <p>Detected in this session</p>
          </div>
          <div className="stat-card">
            <div className="stat-top">
              <span>Detection Engine</span>
              <div className="stat-icon purple"><TrendingUp size={19} /></div>
            </div>
            <h3 className="engine-status">{backendStatus === "Online" ? "Active" : "Waiting"}</h3>
            <p>FastAPI + ML model</p>
          </div>
        </section>

        <section className="content-grid">
          <div className="panel transaction-panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">AI ANALYSIS ENGINE</p>
                <h3>Analyze Transaction</h3>
              </div>
              <div className="panel-icon"><CreditCard size={20} /></div>
            </div>

            <form onSubmit={analyzeTransaction}>
              <div className="form-grid">
                <label>
                  Transaction Step
                  <input type="number" name="step" min="1" value={form.step} onChange={handleChange} required />
                </label>
                <label>
                  Transaction Type
                  <select name="type" value={form.type} onChange={handleChange}>
                    {["PAYMENT", "TRANSFER", "CASH_OUT", "CASH_IN", "DEBIT"].map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </label>
                <label className="full-width">
                  Transaction Amount (₹)
                  <input type="number" name="amount" min="0" step="0.01" value={form.amount} onChange={handleChange} required />
                </label>
                <label>
                  Sender Old Balance
                  <input type="number" name="oldbalanceOrg" min="0" step="0.01" value={form.oldbalanceOrg} onChange={handleChange} required />
                </label>
                <label>
                  Sender New Balance
                  <input type="number" name="newbalanceOrig" min="0" step="0.01" value={form.newbalanceOrig} onChange={handleChange} required />
                </label>
                <label>
                  Receiver Old Balance
                  <input type="number" name="oldbalanceDest" min="0" step="0.01" value={form.oldbalanceDest} onChange={handleChange} required />
                </label>
                <label>
                  Receiver New Balance
                  <input type="number" name="newbalanceDest" min="0" step="0.01" value={form.newbalanceDest} onChange={handleChange} required />
                </label>
              </div>

              {error && <div className="error-message">{error}</div>}

              <div className="form-actions">
                <button type="button" className="secondary-button" onClick={resetForm}>Reset</button>
                <button type="submit" className="primary-button" disabled={loading}>
                  {loading ? "Analyzing..." : <><Search size={17} /> Analyze Transaction <ArrowUpRight size={16} /></>}
                </button>
              </div>
            </form>

            {result && (
              <div className={`result-card ${result.prediction === 1 ? "fraud-result" : "genuine-result"}`}>
                <div className="result-heading">
                  {result.prediction === 1 ? <ShieldAlert size={23} /> : <ShieldCheck size={23} />}
                  <div>
                    <span>AI DECISION</span>
                    <h3>{result.decision}</h3>
                  </div>
                </div>
                <div className="result-metrics">
                  <div>
                    <span>Fraud Probability</span>
                    <strong>{formatPercent(result.fraud_probability)}</strong>
                  </div>
                  <div>
                    <span>Model Threshold</span>
                    <strong>{formatPercent(result.fraud_threshold)}</strong>
                  </div>
                  <div>
                    <span>Prediction</span>
                    <strong>{result.prediction}</strong>
                  </div>
                </div>
                <p className="result-note">
                  {result.prediction === 1
                    ? "Warning: This transaction was classified as potentially fraudulent by the model."
                    : "This transaction was classified as genuine by the model."}
                </p>
              </div>
            )}
          </div>

          <div className="right-column">
            <div className="panel chart-panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">ACTIVITY OVERVIEW</p>
                  <h3>Transaction Activity</h3>
                </div>
                <span className="live-tag">SAMPLE DATA</span>
              </div>
              <div className="chart-area">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="transactionGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#6487ff" stopOpacity={0.35} />
                        <stop offset="100%" stopColor="#6487ff" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#273248" vertical={false} />
                    <XAxis dataKey="time" stroke="#7d8ba5" tickLine={false} axisLine={false} />
                    <YAxis stroke="#7d8ba5" tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ background: "#151f31", border: "1px solid #34425c", borderRadius: 10 }} />
                    <Area type="monotone" dataKey="transactions" stroke="#7896ff" strokeWidth={3} fill="url(#transactionGradient)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <p className="chart-note">Illustrative activity data — not live transaction totals.</p>
            </div>

            <div className="panel history-panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">RECENT ACTIVITY</p>
                  <h3>Analysis History</h3>
                </div>
                <span className="history-count">{history.length} records</span>
              </div>
              {history.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon"><Activity size={22} /></div>
                  <strong>No transactions analyzed yet</strong>
                  <span>Your analysis results will appear here.</span>
                </div>
              ) : (
                <div className="history-list">
                  {history.slice(0, 5).map((item) => (
                    <div className="history-item" key={item.id}>
                      <div className={item.decision === "FRAUD ALERT" ? "history-icon fraud" : "history-icon genuine"}>
                        {item.decision === "FRAUD ALERT" ? <ShieldAlert size={18} /> : <ShieldCheck size={18} />}
                      </div>
                      <div className="history-details">
                        <strong>{item.type} · ₹{Number(item.amount).toLocaleString("en-IN")}</strong>
                        <span>Fraud probability: {formatPercent(item.probability)}</span>
                      </div>
                      <span className={item.decision === "FRAUD ALERT" ? "decision fraud-text" : "decision genuine-text"}>
                        {item.decision}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        <footer className="footer">
          <span>UPI SENTINEL AI · Intelligent Fraud Detection</span>
          <span>Powered by Machine Learning <ShieldCheck size={14} /></span>
        </footer>
      </main>
    </div>
  );
}

export default App;
