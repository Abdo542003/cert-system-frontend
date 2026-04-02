import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { getMyCertificates } from '../api';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const CertIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
  </svg>
);

const DownloadIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

const StatCard = ({ label, value, sub, accent = false }) => (
  <div className={`card p-5 ${accent ? 'border-gold-500/30 bg-gold-500/5' : ''}`}>
    <p className="text-xs text-slate-500 uppercase tracking-wider font-body mb-1">{label}</p>
    <p className={`font-display text-2xl font-bold ${accent ? 'student-code' : 'text-white'}`}>{value}</p>
    {sub && <p className="text-xs text-slate-500 mt-1 font-body">{sub}</p>}
  </div>
);

export default function StudentDashboard() {
  const { user } = useAuth();
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await getMyCertificates();
        setCertificates(data.certificates);
      } catch {
        toast.error('Failed to load certificates');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <div className="flex items-center gap-2 text-gold-500/60 text-sm font-body mb-2">
            <span>Student Portal</span>
            <span>›</span>
            <span className="text-gold-400">Dashboard</span>
          </div>
          <h1 className="font-display text-3xl font-bold text-white">
            Welcome, <span className="text-gold-400">{user?.name}</span>
          </h1>
          <p className="text-slate-400 mt-1 font-body">Track your certificates and achievements</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 animate-slide-up" style={{animationDelay:'0.1s'}}>
          <StatCard label="Student Code" value={user?.studentCode} accent />
          <StatCard
            label="Account Status"
            value={user?.isCompleted ? 'Completed' : 'Active'}
            sub={user?.isCompleted ? 'Course completed ✓' : 'In progress'}
          />
          <StatCard
            label="Certificates"
            value={loading ? '—' : certificates.length}
            sub="Total issued"
          />
        </div>

        {/* Profile Card */}
        <div className="card p-6 mb-8 animate-slide-up" style={{animationDelay:'0.15s'}}>
          <h2 className="font-display text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold-400">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
            Profile Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Full Name', value: user?.name },
              { label: 'Email', value: user?.email },
              { label: 'Phone', value: user?.phone },
              { label: 'Member Since', value: user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { year:'numeric', month:'long', day:'numeric' }) : '—' },
            ].map(({ label, value }) => (
              <div key={label} className="bg-slate-800/40 rounded-xl p-4 border border-slate-700/40">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-body mb-1">{label}</p>
                <p className="text-slate-200 font-medium font-body">{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certificates */}
        <div className="animate-slide-up" style={{animationDelay:'0.2s'}}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl font-semibold text-white flex items-center gap-2">
              <span className="text-gold-400"><CertIcon /></span>
              My Certificates
            </h2>
            {certificates.length > 0 && (
              <span className="text-xs text-slate-500 font-body bg-slate-800/60 px-2.5 py-1 rounded-full border border-slate-700/40">
                {certificates.length} total
              </span>
            )}
          </div>

          {loading ? (
            <div className="card p-12 flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-gold-500/30 border-t-gold-500 rounded-full animate-spin" />
            </div>
          ) : certificates.length === 0 ? (
            <div className="card p-12 text-center">
              <div className="w-16 h-16 bg-slate-800/60 rounded-2xl flex items-center justify-center mx-auto mb-4 text-slate-600">
                <CertIcon />
              </div>
              <p className="text-slate-400 font-body">No certificates yet</p>
              <p className="text-slate-600 text-sm mt-1 font-body">Complete your course to receive a certificate</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {certificates.map((cert) => (
                <div
                  key={cert._id}
                  className="card p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-gold-500/25 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gold-500/15 border border-gold-500/30 rounded-xl flex items-center justify-center text-gold-400 flex-shrink-0">
                      <CertIcon />
                    </div>
                    <div>
                      <p className="text-white font-semibold font-body">{cert.courseName}</p>
                      <p className="text-slate-400 text-sm font-body mt-0.5">
                        Issued {new Date(cert.issuedAt).toLocaleDateString('en-US', { year:'numeric', month:'long', day:'numeric' })}
                      </p>
                    </div>
                  </div>
                  <a
                    href={`${API_URL}${cert.pdfUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="btn-secondary flex items-center gap-2 text-sm whitespace-nowrap"
                  >
                    <DownloadIcon />
                    Download PDF
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
