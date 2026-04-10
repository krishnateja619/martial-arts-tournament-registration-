import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { CheckCircle2, AlertCircle, Clock } from 'lucide-react';

const ParticipantDashboard = () => {
  const { user } = useContext(AuthContext);
  const [appStatus, setAppStatus] = useState(null); // null means no application yet
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    age: '', gender: 'Male', martialArt: 'Karate', weightCategory: 'Lightweight (under 60kg)', beltLevel: 'White', phone: ''
  });

  useEffect(() => {
    fetchStatus();
  }, []);

  const fetchStatus = async () => {
    try {
      const res = await api.get('/participant/status');
      setAppStatus(res.data);
    } catch (err) {
      if (err.response?.status !== 404) {
        setError('Failed to fetch status');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('/participant/register', formData);
      setAppStatus(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit application');
    }
  };

  if (loading) return <div className="container" style={{ textAlign: 'center', paddingTop: '5rem' }}>Loading...</div>;

  return (
    <div className="container animate-fade-in">
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2rem' }}>Fighter Dashboard</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Welcome back, {user?.name}</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {appStatus ? (
        <div className="glass-panel card">
          <h3 style={{ marginBottom: '1.5rem' }}>Your Registration File</h3>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', marginBottom: '2rem' }}>
            {appStatus.status === 'pending' && <Clock size={32} color="var(--warning)" />}
            {appStatus.status === 'approved' && <CheckCircle2 size={32} color="var(--success)" />}
            {appStatus.status === 'rejected' && <AlertCircle size={32} color="var(--danger)" />}
            
            <div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Current Status</p>
              <div className={`badge badge-${appStatus.status}`} style={{ marginTop: '0.25rem', display: 'inline-block' }}>
                {appStatus.status}
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
            <div><p className="form-label">Martial Art</p><p>{appStatus.martialArt}</p></div>
            <div><p className="form-label">Belt Level</p><p>{appStatus.beltLevel}</p></div>
            <div><p className="form-label">Weight Category</p><p>{appStatus.weightCategory}</p></div>
            <div><p className="form-label">Gender / Age</p><p>{appStatus.gender}, {appStatus.age}</p></div>
            <div><p className="form-label">Phone</p><p>{appStatus.phone}</p></div>
          </div>
        </div>
      ) : (
        <div className="glass-panel card" style={{ maxWidth: '800px' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Complete Your Registration</h3>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div className="form-group">
                <label className="form-label">Age</label>
                <input type="number" className="form-control" required value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Gender</label>
                <select className="form-control" value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})}>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Martial Art Type</label>
                <select className="form-control" value={formData.martialArt} onChange={e => setFormData({...formData, martialArt: e.target.value})}>
                  <option>Karate</option>
                  <option>Judo</option>
                  <option>Taekwondo</option>
                  <option>Brazilian Jiu-Jitsu</option>
                  <option>Muay Thai</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Belt / Experience Level</label>
                <select className="form-control" value={formData.beltLevel} onChange={e => setFormData({...formData, beltLevel: e.target.value})}>
                  <option>White / Beginner</option>
                  <option>Blue / Intermediate</option>
                  <option>Brown / Advanced</option>
                  <option>Black / Expert</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Weight Category</label>
                <select className="form-control" value={formData.weightCategory} onChange={e => setFormData({...formData, weightCategory: e.target.value})}>
                  <option>Lightweight (Under 60kg)</option>
                  <option>Middleweight (60-80kg)</option>
                  <option>Heavyweight (Over 80kg)</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input type="tel" className="form-control" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
              </div>
            </div>
            <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>Submit Registration</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ParticipantDashboard;
