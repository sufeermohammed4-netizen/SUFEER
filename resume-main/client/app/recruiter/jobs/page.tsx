"use client";
import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import { api } from '@/services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Edit2, Trash2, Plus, ArrowLeft, Search, Building2, Calendar } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function ManageJobs() {
    const [jobs, setJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const router = useRouter();

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const res = await api.get('/jobs/');
            if (res.ok) setJobs(await res.json());
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this job posting?")) return;

        try {
            const res = await fetch(`http://localhost:8000/api/jobs/${id}/`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('access_token')}`
                }
            });
            if (res.ok) {
                setJobs(jobs.filter(job => job.id !== id));
            }
        } catch (error) {
            console.error(error);
        }
    };

    const filteredJobs = jobs.filter(job =>
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (loading) return (
        <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '20px' }}>
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            >
                <Briefcase size={40} color="var(--primary)" />
            </motion.div>
            <p style={{ color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em' }}>LOADING POSITIONS...</p>
        </div>
    );

    return (
        <>
            <Navbar />
            <div style={{ padding: '120px 80px', maxWidth: '1400px', margin: '0 auto' }}>
                <header style={{ marginBottom: '48px' }}>
                    <Link href="/recruiter" style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px', fontSize: '14px' }}>
                        <ArrowLeft size={16} /> Back to Dashboard
                    </Link>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                        <div>
                            <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>Manage <span style={{ color: 'var(--primary)' }}>Jobs</span></h1>
                            <p style={{ color: 'rgba(255,255,255,0.5)' }}>Edit, delete, and monitor your active job listings.</p>
                        </div>
                        <Link href="/recruiter/jobs/create" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
                            <Plus size={18} /> Add New Job
                        </Link>
                    </div>
                </header>

                <div style={{ marginBottom: '32px', position: 'relative', maxWidth: '400px' }}>
                    <Search style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.3)' }} size={18} />
                    <input
                        placeholder="Search jobs by title or company..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{ width: '100%', paddingLeft: '48px', height: '48px' }}
                    />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
                    <AnimatePresence mode="popLayout">
                        {filteredJobs.length === 0 ? (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                style={{ textAlign: 'center', padding: '80px', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px dashed var(--border)' }}
                            >
                                <p style={{ color: 'rgba(255,255,255,0.3)' }}>No jobs found matching your criteria.</p>
                            </motion.div>
                        ) : (
                            filteredJobs.map((job, i) => (
                                <motion.div
                                    key={job.id}
                                    layout
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0, transition: { delay: i * 0.05 } }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="glass-card"
                                    style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                                >
                                    <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                                        <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                            <Briefcase color="var(--primary)" size={24} />
                                        </div>
                                        <div>
                                            <h3 style={{ fontSize: '18px', marginBottom: '4px' }}>{job.title}</h3>
                                            <div style={{ display: 'flex', gap: '16px', fontSize: '14px', color: 'rgba(255,255,255,0.5)' }}>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Building2 size={14} /> {job.company}</span>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={14} /> {new Date(job.created_at).toLocaleDateString()}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', gap: '12px' }}>
                                        <Link href={`/recruiter/jobs/${job.id}/edit`} className="btn-outline" style={{ padding: '10px 16px', color: 'white', display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
                                            <Edit2 size={16} /> Edit
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(job.id)}
                                            style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '8px' }}
                                        >
                                            <Trash2 size={16} /> Delete
                                        </button>
                                    </div>
                                </motion.div>
                            ))
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </>
    );
}
