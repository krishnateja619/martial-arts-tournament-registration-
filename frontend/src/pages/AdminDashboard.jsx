import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Search, Check, X, ShieldAlert } from 'lucide-react';

const AdminDashboard = () => {
  const [participants, setParticipants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchParticipants();
  }, []);

  const fetchParticipants = async () => {
    try {
      const res = await api.get('/admin/participants');
      setParticipants(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/admin/participants/${id}/status`, { status });
      // Update local state
      setParticipants(participants.map(p => p._id === id ? { ...p, status } : p));
    } catch (err) {
      alert('Failed to update status');
    }
  };

  if (loading) return <div className="container" style={{ textAlign: 'center', paddingTop: '5rem' }}>Loading...</div>;

  const filtered = participants.filter(p => {
    const matchesSearch = p.userId?.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.martialArt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || p.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="container animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShieldAlert className="text-gradient" /> Admin Portal
          </h2>
          <p style={{ color: 'var(--text-secondary)' }}>Manage tournament registrations</p>
        </div>
      </div>

      <div className="glass-panel card" style={{ padding: '1.5rem', marginBottom: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ flex: '1', minWidth: '250px', position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input 
            type="text" 
            placeholder="Search by name or martial art..." 
            className="form-control"
            style={{ paddingLeft: '2.5rem' }}
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
        <select className="form-control" style={{ width: 'auto' }} value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div className="glass-panel" style={{ overflow: 'hidden' }}>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Applicant</th>
                <th>Martial Art</th>
                <th>Category</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>No participants found.</td>
                </tr>
              ) : (
                filtered.map(p => (
                  <tr key={p._id}>
                    <td>
                      <div style={{ fontWeight: '500' }}>{p.userId?.name}</div>
                      <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{p.userId?.email}</div>
                    </td>
                    <td>
                      <div>{p.martialArt}</div>
                      <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Belt: {p.beltLevel}</div>
                    </td>
                    <td>{p.weightCategory}</td>
                    <td>
                      <span className={`badge badge-${p.status}`}>{p.status}</span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        {p.status !== 'approved' && (
                          <button onClick={() => updateStatus(p._id, 'approved')} className="btn btn-success" style={{ padding: '0.5rem', fontSize: '0.875rem' }} title="Approve">
                            <Check size={16} />
                          </button>
                        )}
                        {p.status !== 'rejected' && (
                          <button onClick={() => updateStatus(p._id, 'rejected')} className="btn btn-danger" style={{ padding: '0.5rem', fontSize: '0.875rem' }} title="Reject">
                            <X size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
