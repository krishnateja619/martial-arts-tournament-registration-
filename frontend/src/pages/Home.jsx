import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Users, ShieldCheck, ChevronRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="container animate-fade-in">
      <div style={{ textAlign: 'center', padding: '5rem 0', maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(59, 130, 246, 0.1)', padding: '0.5rem 1rem', borderRadius: '9999px', color: 'var(--accent-primary)', marginBottom: '2rem', fontWeight: '600' }}>
          <Trophy size={18} />
          <span>The Ultimate Martial Arts Championship 2026</span>
        </div>
        
        <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem', lineHeight: '1.1' }}>
          Prove Your Might at <br />
          <span className="text-gradient">Combat Nexus</span>
        </h1>
        
        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '3rem', lineHeight: '1.6' }}>
          Register now for the most prestigious martial arts tournament of the year. Compete alongside top fighters globally and claim your victory.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/register" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
            Register as Fighter <ChevronRight size={20} />
          </Link>
          <Link to="/login" className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
            Participant Login
          </Link>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem', paddingBottom: '5rem' }}>
        <div className="glass-panel card animate-fade-in delay-100">
          <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--accent-primary)' }}>
            <Users size={24} />
          </div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Global Roster</h3>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>Join thousands of elite competitors from various disciplines including Karate, Judo, Taekwondo, and Brazilian Jiu-Jitsu.</p>
        </div>

        <div className="glass-panel card animate-fade-in delay-200">
          <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(139, 92, 246, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--accent-secondary)' }}>
            <Trophy size={24} />
          </div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Fair Competition</h3>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>Strict weight classes and belt level categorization ensures fair and competitive matches for every participant.</p>
        </div>

        <div className="glass-panel card animate-fade-in delay-300">
          <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(34, 197, 94, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--success)' }}>
            <ShieldCheck size={24} />
          </div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Secure Portal</h3>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>Our protected registration system ensures your data is secure. Connect with administrators easily to resolve any issues.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
