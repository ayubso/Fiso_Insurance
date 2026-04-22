import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowRight, CheckCircle2, Globe, Users, TrendingUp } from 'lucide-react';

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background min-h-screen overflow-hidden">
      {/* Navbar */}
      <nav className="glass sticky top-0 z-50 px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="logo-wrapper">
            <img src="/logo.png" alt="FISO Logo" className="logo-sidebar" />
          </div>
          <div className="hidden md:block">
            <h1 className="text-xl font-bold m-0">FISO</h1>
            <p className="text-[10px] text-primary font-bold uppercase tracking-widest m-0">Takaful</p>
          </div>
        </div>
        <div className="flex gap-4">
          <button onClick={() => navigate('/login')} className="btn btn-outline text-sm py-2 px-6">Login</button>
          <button className="btn btn-primary text-sm py-2 px-6">Get Started</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="welcome-hero relative flex flex-col items-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -z-10"></div>
        
        <div className="animate-up w-full max-w-4xl px-6">
          <img src="/logo.png" alt="FISO Large Logo" className="logo-large mx-auto mb-12" />
          <h2 className="text-5xl md:text-7xl font-bold mb-6 text-gradient">
            Islamic Insurance <br /> Simplified.
          </h2>
          <p className="text-xl text-text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
            First Somali Takaful & Re-Takaful (FISO) provides Sharia-compliant financial protection rooted in mutual cooperation and transparency.
          </p>
          <div className="flex justify-center gap-6">
            <button onClick={() => navigate('/login')} className="btn btn-primary">
              Access Core System <ArrowRight size={20} />
            </button>
            <button className="btn btn-outline">Learn About Takaful</button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container py-20 mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<ShieldCheck size={32} className="text-primary" />} 
            title="Sharia Compliant" 
            desc="Operating strictly within Islamic principles of mutual cooperation and shared responsibility."
          />
          <FeatureCard 
            icon={<Users size={32} className="text-primary" />} 
            title="Community Focused" 
            desc="Building a safer future for Somali individuals and businesses through collective protection."
          />
          <FeatureCard 
            icon={<Globe size={32} className="text-primary" />} 
            title="Nationwide Reach" 
            desc="The leading provider of Takaful services across Somalia, supporting economic growth."
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 text-center text-text-muted text-sm">
        <p>&copy; 2024 First Somali Takaful & Re-Takaful Ltd. All rights reserved.</p>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <div className="glass-card text-left">
    <div className="mb-6 p-4 rounded-2xl bg-primary/10 inline-block">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-text-muted leading-relaxed">{desc}</p>
  </div>
);

export default Welcome;
