import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShieldCheck, 
  FileText, 
  Users, 
  PieChart, 
  Settings, 
  Bell, 
  Search,
  PlusCircle,
  TrendingUp,
  AlertCircle,
  ScanLine,
  CheckCircle2,
  XCircle,
  LogOut
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';

const API_BASE = 'http://localhost:5000/api';

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [verifyPlate, setVerifyPlate] = useState('');
  const [verificationResult, setVerificationResult] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const statsRes = await axios.get(`${API_BASE}/dashboard/stats`);
        const chartRes = await axios.get(`${API_BASE}/dashboard/charts`);
        setStats(statsRes.data);
        setChartData(chartRes.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching data:', err);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleVerify = (e) => {
    e.preventDefault();
    if (verifyPlate.toUpperCase() === '615-ABC-123') {
      setVerificationResult({
        status: 'active',
        policy: 'FISO-MOT-9921',
        expiry: '2025-12-31',
        owner: 'Ahmed Hassan'
      });
    } else {
      setVerificationResult({ status: 'not_found' });
    }
  };

  if (loading) return (
    <div className="flex-center h-screen bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-primary font-bold animate-pulse">Initializing Takaful Core...</p>
      </div>
    </div>
  );

  return (
    <div className="grid-cols-dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="flex items-center gap-3 px-2 cursor-pointer mb-6" onClick={() => navigate('/')}>
          <div className="logo-wrapper">
            <img src="/logo.png" alt="Logo" className="logo-sidebar" />
          </div>
          <div className="hidden xl:block">
            <h1 className="text-xl font-bold tracking-tight leading-none m-0">FISO</h1>
            <p className="text-[9px] text-primary font-bold uppercase tracking-widest mt-1 m-0">Takaful</p>
          </div>
        </div>

        <nav className="flex flex-col gap-2">
          <NavItem 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')} 
          />
          <NavItem 
            icon={<FileText size={20} />} 
            label="Policies" 
            active={activeTab === 'policies'} 
            onClick={() => setActiveTab('policies')} 
          />
          <NavItem 
            icon={<AlertCircle size={20} />} 
            label="Claims" 
            active={activeTab === 'claims'} 
            onClick={() => setActiveTab('claims')} 
          />
          <NavItem 
            icon={<Users size={20} />} 
            label="Participants" 
            active={activeTab === 'participants'} 
            onClick={() => setActiveTab('participants')} 
          />
          <NavItem 
            icon={<PieChart size={20} />} 
            label="Financials" 
            active={activeTab === 'financials'} 
            onClick={() => setActiveTab('financials')} 
          />
          <NavItem 
            icon={<ScanLine size={20} />} 
            label="Verification" 
            active={activeTab === 'verification'} 
            onClick={() => setActiveTab('verification')} 
          />
        </nav>

        <div className="mt-auto flex flex-col gap-2">
          <NavItem 
            icon={<Settings size={20} />} 
            label="Settings" 
            active={activeTab === 'settings'} 
            onClick={() => setActiveTab('settings')} 
          />
          <NavItem 
            icon={<LogOut size={20} />} 
            label="Logout" 
            active={false} 
            onClick={() => navigate('/login')} 
          />
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="flex justify-between items-center mb-10">
          <div className="animate-up">
            <h2 className="text-3xl font-bold mb-1">Assalamu Alaikum, Admin</h2>
            <p className="text-text-muted m-0">Welcome back to the FISO Takaful Core Engine.</p>
          </div>
          <div className="flex gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" style={{ transform: 'translateY(-50%)' }} size={18} />
              <input 
                type="text" 
                placeholder="Search anything..." 
                className="glass pl-10 pr-4 py-2 w-64 rounded-xl focus:outline-none focus:border-primary border border-white/10"
                style={{ paddingLeft: '2.5rem' }}
              />
            </div>
            <button className="glass p-2 rounded-xl relative border border-white/10 hover:bg-white/5 transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full"></span>
            </button>
            <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex-center text-primary font-bold">
              AD
            </div>
          </div>
        </header>

        {activeTab === 'dashboard' && (
          <div className="animate-up">
            {/* Stats Grid */}
            <section className="grid grid-cols-4 gap-6 mb-8">
              <StatCard title="Active Policies" value={stats?.activePolicies.toLocaleString()} change={stats?.growth.policies} icon={<FileText className="text-primary" />} />
              <StatCard title="Total Contributions" value={`$${stats?.totalContributions.toLocaleString()}`} change={stats?.growth.contributions} icon={<TrendingUp className="text-primary" />} />
              <StatCard title="Pending Claims" value={stats?.pendingClaims} change={stats?.growth.claims} icon={<AlertCircle className="text-warning" />} />
              <StatCard title="Tabarru Fund" value={`$${(stats?.tabarruFund / 1000000).toFixed(1)}M`} change={stats?.growth.fund} icon={<ShieldCheck className="text-accent" />} />
            </section>

            {/* Charts Row */}
            <section className="grid grid-cols-2 gap-6 mb-8">
              <div className="glass-card">
                <h3 className="text-lg font-bold mb-6">Growth Performance</h3>
                <div style={{ width: '100%', height: '300px' }}>
                  <ResponsiveContainer>
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="colorPol" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2e7d32" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#2e7d32" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                      <XAxis dataKey="name" stroke="#94a3b8" axisLine={false} tickLine={false} />
                      <YAxis stroke="#94a3b8" axisLine={false} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ background: '#0f172a', border: '1px solid #ffffff10', borderRadius: '12px', color: '#fff' }}
                        cursor={{ stroke: '#2e7d32', strokeWidth: 2 }}
                      />
                      <Area type="monotone" dataKey="policies" stroke="#2e7d32" strokeWidth={3} fillOpacity={1} fill="url(#colorPol)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="glass-card">
                <h3 className="text-lg font-bold mb-6">Recent Activities</h3>
                <div className="flex flex-col gap-4">
                  <ActivityItem title="New Policy Issued" desc="Motor Takaful - 615-ABC-123" time="2 mins ago" status="success" />
                  <ActivityItem title="Claim Registered" desc="Medical Takaful - Participant #4492" time="15 mins ago" status="warning" />
                  <ActivityItem title="Payment Received" desc="Annual Contribution - Somali Corp" time="1 hour ago" status="success" />
                  <ActivityItem title="System Update" desc="Re-Takaful rates adjusted" time="3 hours ago" status="info" />
                </div>
              </div>
            </section>

            {/* Bottom Section */}
            <section className="grid grid-cols-3 gap-6">
              <div className="grid-cols-2 glass-card" style={{ gridColumn: 'span 2' }}>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold">Recent Policies</h3>
                  <button className="btn btn-outline py-2 px-4 text-xs">View All</button>
                </div>
                <div className="w-full">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-text-muted text-xs uppercase tracking-wider border-b border-white/10">
                        <th className="pb-4 px-2">Policy No.</th>
                        <th className="pb-4 px-2">Participant</th>
                        <th className="pb-4 px-2">Product</th>
                        <th className="pb-4 px-2" style={{ textAlign: 'center' }}>Status</th>
                        <th className="pb-4 px-2" style={{ textAlign: 'right' }}>Amount</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm">
                      <PolicyRow id="FISO-2024-001" name="Ahmed Hassan" product="Motor Comprehensive" status="active" amount="$1,200" />
                      <PolicyRow id="FISO-2024-002" name="Dahabshiil Ltd" product="Corporate Property" status="active" amount="$15,000" />
                      <PolicyRow id="FISO-2024-003" name="Mariam Farah" product="Medical Gold" status="pending" amount="$450" />
                      <PolicyRow id="FISO-2024-004" name="SomCable" product="Marine Cargo" status="active" amount="$8,200" />
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="glass-card">
                <h3 className="text-lg font-bold mb-6">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-4">
                  <QuickAction icon={<PlusCircle size={24} />} label="Issue Policy" color="bg-primary/20 text-primary" />
                  <QuickAction icon={<AlertCircle size={24} />} label="Register Claim" color="bg-warning/20 text-warning" />
                  <QuickAction icon={<Users size={24} />} label="New Participant" color="bg-accent/20 text-accent" />
                  <QuickAction icon={<ScanLine size={24} />} label="Scan Plate" color="bg-blue-500/20 text-blue-400" onClick={() => setActiveTab('verification')} />
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'verification' && (
          <div className="animate-up mx-auto py-10" style={{ maxWidth: '42rem' }}>
            <div className="glass-card py-12 px-10 flex flex-col items-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex-center mb-6 text-primary">
                <ScanLine size={40} />
              </div>
              <h3 className="text-2xl font-bold mb-2">Policy Verification Tool</h3>
              <p className="text-text-muted mb-10 text-center">Scan or enter a vehicle plate number to verify insurance status.</p>
              
              <form onSubmit={handleVerify} className="flex gap-4 mb-10 w-full">
                <input 
                  type="text" 
                  value={verifyPlate}
                  onChange={(e) => setVerifyPlate(e.target.value)}
                  placeholder="Enter Plate (e.g. 615-ABC-123)" 
                  className="glass flex-1 px-6 py-4 rounded-2xl focus:outline-none focus:border-primary border border-white/10 text-lg"
                />
                <button type="submit" className="btn btn-primary px-10">Verify</button>
              </form>

              {verificationResult && (
                <div className="w-full p-8 rounded-3xl border animate-up" style={{ 
                  background: verificationResult.status === 'active' ? 'rgba(46, 125, 50, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                  borderColor: verificationResult.status === 'active' ? 'rgba(46, 125, 50, 0.3)' : 'rgba(239, 68, 68, 0.3)'
                }}>
                  {verificationResult.status === 'active' ? (
                    <div className="text-left flex gap-8 items-start">
                      <div className="w-16 h-16 rounded-2xl bg-primary flex-center text-white shadow-lg">
                        <CheckCircle2 size={32} />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-2xl font-bold text-primary mb-6">Vehicle Insured</h4>
                        <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                          <DetailItem label="Policy Number" value={verificationResult.policy} />
                          <DetailItem label="Expiry Date" value={verificationResult.expiry} />
                          <DetailItem label="Registered Owner" value={verificationResult.owner} />
                          <DetailItem label="Status" value={<span className="badge badge-success text-xs">ACTIVE</span>} />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-4 py-4 w-full">
                      <XCircle size={64} className="text-error" />
                      <h4 className="text-2xl font-bold text-error">No Policy Found</h4>
                      <p className="text-text-muted text-center">The vehicle with plate "{verifyPlate}" is not insured.</p>
                      <button className="btn btn-outline mt-4" onClick={() => setVerificationResult(null)}>Try Again</button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 w-full cursor-pointer ${
      active ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-text-muted hover:bg-white/5 hover:text-white'
    }`}
    style={{ border: 'none', background: active ? 'var(--primary)' : 'transparent', color: active ? 'white' : 'var(--text-muted)' }}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </button>
);

const StatCard = ({ title, value, change, icon }) => (
  <div className="glass-card">
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 rounded-xl bg-white/5 border border-white/10">
        {icon}
      </div>
      <div className="flex items-center gap-1 text-xs font-bold" style={{ color: change?.startsWith('+') ? 'var(--primary)' : 'var(--error)' }}>
        <TrendingUp size={12} style={{ transform: change?.startsWith('-') ? 'rotate(180deg)' : 'none' }} />
        {change}
      </div>
    </div>
    <h4 className="text-text-muted text-sm font-medium mb-1 m-0">{title}</h4>
    <p className="text-2xl font-bold m-0">{value}</p>
  </div>
);

const ActivityItem = ({ title, desc, time, status }) => (
  <div className="flex gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all cursor-pointer group">
    <div className="w-3 h-3 mt-1.5 rounded-full ring-4 ring-white/5" style={{ 
      background: status === 'success' ? 'var(--primary)' : status === 'warning' ? 'var(--warning)' : 'var(--accent)'
    }} />
    <div className="flex-1">
      <p className="text-sm font-bold m-0 group-hover:text-primary transition-colors">{title}</p>
      <p className="text-xs text-text-muted mt-0.5 m-0">{desc}</p>
    </div>
    <span className="text-[10px] text-text-muted uppercase font-bold tracking-wider">{time}</span>
  </div>
);

const PolicyRow = ({ id, name, product, status, amount }) => (
  <tr className="border-b border-white/5 hover:bg-white/5 transition-colors group">
    <td className="py-4 px-2 font-medium">{id}</td>
    <td className="py-4 px-2">{name}</td>
    <td className="py-4 px-2 text-text-muted">{product}</td>
    <td className="py-4 px-2" style={{ textAlign: 'center' }}>
      <span className={`badge ${status === 'active' ? 'badge-success' : 'badge-warning'}`}>
        {status}
      </span>
    </td>
    <td className="py-4 px-2 font-bold" style={{ textAlign: 'right' }}>{amount}</td>
  </tr>
);

const DetailItem = ({ label, value }) => (
  <div>
    <p className="text-[10px] text-text-muted uppercase font-bold tracking-widest mb-1 m-0">{label}</p>
    <div className="text-lg font-bold">{value}</div>
  </div>
);

const QuickAction = ({ icon, label, color, onClick }) => (
  <button 
    onClick={onClick}
    className="flex flex-col items-center justify-center gap-3 p-5 rounded-3xl glass hover:bg-white/5 transition-all w-full border border-white/10 cursor-pointer"
  >
    <div className={`p-4 rounded-2xl ${color} shadow-lg shadow-black/20`}>
      {icon}
    </div>
    <span className="text-xs font-bold text-center tracking-tight text-white">{label}</span>
  </button>
);

export default Dashboard;
