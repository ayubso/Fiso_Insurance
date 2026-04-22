import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Mail, Lock, ArrowRight, AlertCircle } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'admin@fiso.so' && password === 'admin123') {
      navigate('/dashboard');
    } else {
      setError('Invalid credentials. Please use admin@fiso.so / admin123');
    }
  };

  return (
    <div className="auth-container">
      <div className="w-full max-w-md animate-up">
        <div className="text-center mb-10">
          <div className="logo-wrapper mx-auto mb-6 inline-flex" style={{ padding: '12px', borderRadius: '16px' }}>
            <img src="/logo.png" alt="FISO Logo" className="h-20 cursor-pointer" onClick={() => navigate('/')} />
          </div>
          <h2 className="text-3xl font-bold mb-2">Core System Access</h2>
          <p className="text-text-muted m-0">Enter your staff credentials to continue.</p>
        </div>

        <div className="glass-card p-8">
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-error/10 border border-error/20 text-error text-sm flex items-center gap-3">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-text-muted px-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" style={{ transform: 'translateY(-50%)' }} size={18} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@fiso.so"
                  className="w-full glass pl-12 pr-4 py-3 rounded-xl focus:outline-none focus:border-primary border border-white/10"
                  style={{ paddingLeft: '3rem' }}
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-text-muted px-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" style={{ transform: 'translateY(-50%)' }} size={18} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full glass pl-12 pr-4 py-3 rounded-xl focus:outline-none focus:border-primary border border-white/10"
                  style={{ paddingLeft: '3rem' }}
                  required
                />
              </div>
            </div>

            <div className="flex justify-between items-center text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="accent-primary" />
                <span className="text-text-muted">Remember me</span>
              </label>
              <a href="#" className="text-primary font-bold hover:underline">Forgot password?</a>
            </div>

            <button type="submit" className="btn btn-primary w-full py-4">
              Login to Dashboard <ArrowRight size={20} />
            </button>
          </form>
        </div>

        <p className="mt-8 text-center text-text-muted text-sm">
          Protected by FISO Security Protocol v1.4.0
        </p>
      </div>
    </div>
  );
};

export default Login;
