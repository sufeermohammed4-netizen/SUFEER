"use client";
import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import { api } from '@/services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Briefcase, MapPin, Star, AlertTriangle, ChevronRight, X, Loader2 } from 'lucide-react';

export default function JobMarket() {
    const [jobs, setJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [matchingId, setMatchingId] = useState<number | null>(null);
    const [matchResult, setMatchResult] = useState<any>(null);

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

    const handleMatch = async (jobId: number) => {
        setMatchingId(jobId);
        setMatchResult(null);
        try {
            const res = await api.get(`/jobs/match/?job_id=${jobId}`);
            if (res.ok) {
                setMatchResult(await res.json());
            }
        } catch (error) {
            console.error(error);
        } finally {
            setMatchingId(null);
        }
    };

    if (loading) return <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>Loading...</div>;

    return (
        <>
            <Navbar />
            <div style={{ padding: '120px 80px', maxWidth: '1200px', margin: '0 auto' }}>
                <header style={{ marginBottom: '60px', textAlign: 'center' }}>
                    <h1 style={{ fontSize: '48px', marginBottom: '16px' }}>Explore <span style={{ color: 'var(--primary)' }}>Opportunities</span></h1>
                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '18px' }}>AI-powered matching based on your profile and skills.</p>
                </header>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
                    gap: '40px',
                    perspective: '1000px'
                }}>
                    {jobs.map((job) => (
                        <motion.div
                            key={job.id}
                            className="glass-card"
                            layout
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            whileHover={{
                                y: -12,
                                borderColor: 'var(--primary)',
                                boxShadow: '0 20px 50px rgba(99, 102, 241, 0.2)'
                            }}
                            style={{
                                padding: '40px',
                                display: 'flex',
                                flexDirection: 'column',
                                position: 'relative',
                                overflow: 'hidden',
                                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                            }}
                        >
                            {/* Decorative Glow */}
                            <div style={{
                                position: 'absolute',
                                top: '-20%',
                                right: '-20%',
                                width: '60%',
                                height: '60%',
                                background: 'radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 70%)',
                                zIndex: 0,
                                pointerEvents: 'none'
                            }} />

                            <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
                                    <div style={{
                                        width: '60px',
                                        height: '60px',
                                        borderRadius: '18px',
                                        background: 'rgba(255,255,255,0.03)',
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        border: '1px solid var(--border)',
                                        boxShadow: 'inset 0 0 15px rgba(255,255,255,0.02)'
                                    }}>
                                        <Briefcase color="var(--primary)" size={30} />
                                    </div>
                                    <div style={{
                                        background: 'rgba(99, 102, 241, 0.1)',
                                        color: 'var(--primary)',
                                        padding: '6px 16px',
                                        borderRadius: '10px',
                                        fontSize: '12px',
                                        fontWeight: 800,
                                        letterSpacing: '0.05em',
                                        textTransform: 'uppercase',
                                        border: '1px solid rgba(99, 102, 241, 0.15)'
                                    }}>
                                        Full Time
                                    </div>
                                </div>

                                <h3 style={{ fontSize: '24px', marginBottom: '12px', lineHeight: '1.2' }}>{job.title}</h3>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    marginBottom: '28px',
                                    color: 'rgba(255,255,255,0.4)',
                                    fontSize: '14px'
                                }}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                        <MapPin size={14} color="var(--primary)" /> {job.company}
                                    </span>
                                    <span>•</span>
                                    <span style={{ color: 'var(--secondary)', fontWeight: '600' }}>Remote</span>
                                </div>

                                <div style={{ flex: 1, marginBottom: '32px' }}>
                                    <p style={{
                                        fontSize: '15px',
                                        color: 'rgba(255,255,255,0.6)',
                                        lineHeight: '1.7',
                                        display: '-webkit-box',
                                        WebkitLineClamp: '3',
                                        WebkitBoxOrient: 'vertical',
                                        overflow: 'hidden'
                                    }}>
                                        {job.description}
                                    </p>
                                </div>

                                <div style={{ display: 'flex', gap: '16px' }}>
                                    <button
                                        onClick={() => handleMatch(job.id)}
                                        className="btn-primary"
                                        style={{
                                            flex: 1,
                                            padding: '14px',
                                            display: 'flex',
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                            gap: '10px',
                                            fontSize: '14px'
                                        }}
                                        disabled={matchingId === job.id}
                                    >
                                        {matchingId === job.id ? (
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                                style={{ display: 'flex' }}
                                            >
                                                <Loader2 size={18} />
                                            </motion.div>
                                        ) : 'Check Match %'}
                                    </button>
                                    <button className="btn-outline" style={{ padding: '14px 24px', fontSize: '14px' }}>
                                        Apply
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Match Result Modal */}
                <AnimatePresence>
                    {matchResult && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            style={{
                                position: 'fixed',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                background: 'rgba(0,0,0,0.8)',
                                zIndex: 1000,
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                padding: '20px'
                            }}
                        >
                            <motion.div
                                className="glass-card"
                                style={{ width: '100%', maxWidth: '600px', padding: '48px', position: 'relative' }}
                                initial={{ scale: 0.9, y: 20 }}
                                animate={{ scale: 1, y: 0 }}
                            >
                                <button
                                    onClick={() => setMatchResult(null)}
                                    style={{ position: 'absolute', top: '24px', right: '24px', background: 'none', color: 'white' }}
                                >
                                    <X size={24} />
                                </button>

                                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                                    <div style={{
                                        width: '100px',
                                        height: '100px',
                                        borderRadius: '50%',
                                        border: '4px solid var(--primary)',
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        margin: '0 auto 24px',
                                        fontSize: '32px',
                                        fontWeight: 'bold',
                                        color: 'var(--primary)'
                                    }}>
                                        {matchResult.match_score.score}%
                                    </div>
                                    <h2>AI Compatibility Score</h2>
                                </div>

                                <div style={{ marginBottom: '32px' }}>
                                    <h4 style={{ marginBottom: '12px', color: 'var(--primary)' }}>Analysis</h4>
                                    <p style={{ lineHeight: '1.6', color: 'rgba(255,255,255,0.7)' }}>{matchResult.match_score.explanation}</p>
                                </div>

                                {matchResult.match_score.missing_skills?.length > 0 && (
                                    <div style={{ marginBottom: '40px' }}>
                                        <h4 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent)' }}>
                                            <AlertTriangle size={18} /> Skill Gaps
                                        </h4>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                                            {matchResult.match_score.missing_skills.map((skill: string) => (
                                                <span key={skill} style={{ background: 'rgba(244, 63, 94, 0.1)', color: 'var(--accent)', padding: '6px 16px', borderRadius: '20px', fontSize: '14px', border: '1px solid rgba(244, 63, 94, 0.2)' }}>
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div style={{ display: 'flex', gap: '16px' }}>
                                    <button
                                        className="btn-primary"
                                        style={{ flex: 1 }}
                                        onClick={() => {
                                            window.location.href = `/jobs/interview-prep?job_id=${matchResult.job}`;
                                        }}
                                    >
                                        Start Interview Prep
                                    </button>
                                    <button className="btn-outline" style={{ flex: 1 }} onClick={() => setMatchResult(null)}>
                                        Close
                                    </button>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </>
    );
}
