"use client";
import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { api } from '@/services/api';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { UserPlus, Mail, Lock, User as UserIcon, ArrowRight, Loader2, AlertCircle, Briefcase } from 'lucide-react';

export default function Register() {
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [role, setRole] = useState<'seeker' | 'hr'>('seeker');
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const res = await api.post('/auth/register/', formData);

            // Safely handle non-JSON responses (e.g. HTML error pages) to avoid
            // `Unexpected token '<'` when calling res.json() on HTML.
            const contentType = res.headers.get('content-type') || '';
            let data: any = null;
            if (contentType.includes('application/json')) {
                data = await res.json();
            } else {
                const text = await res.text();
                // Try to parse JSON-like text, fallback to raw text in `detail`.
                try {
                    data = JSON.parse(text);
                } catch {
                    data = { detail: text };
                }
            }

            if (res.ok) {
                // Auto-login after registration
                localStorage.setItem('access_token', data.access);
                localStorage.setItem('refresh_token', data.refresh);

                // Redirect based on role after registration
                if (role === 'hr') {
                    router.push('/recruiter');
                } else {
                    router.push('/main');
                }
            } else {
                // Handle validation errors (e.g., username already taken)
                const errorMsg = data?.username ? `Username: ${data.username[0]}` :
                    data?.email ? `Email: ${data.email[0]}` :
                        data?.password ? `Password: ${data.password[0]}` :
                            data?.detail ? String(data.detail) : "Registration failed. Please try again.";
                setError(errorMsg);
            }
        } catch (err) {
            console.error(err);
            setError("Failed to connect to server. Please check if backend is running.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Navbar />
            <div style={{
                height: '100vh',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                background: 'radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.05) 0%, transparent 100%)'
            }}>
                <motion.div
                    className="glass-card"
                    style={{ padding: '48px', width: '100%', maxWidth: '450px' }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                        <div style={{
                            width: '64px',
                            height: '64px',
                            background: 'rgba(99, 102, 241, 0.1)',
                            borderRadius: '20px',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            margin: '0 auto 20px',
                            border: '1px solid var(--border)'
                        }}>
                            <UserPlus color="var(--primary)" size={32} />
                        </div>
                        <h2 style={{ fontSize: '28px' }}>Create Account</h2>
                        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px', marginTop: '8px' }}>Start your AI-powered career journey</p>
                    </div>

                    {error && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            style={{
                                background: 'rgba(244, 63, 94, 0.1)',
                                color: 'var(--accent)',
                                padding: '12px 16px',
                                borderRadius: '12px',
                                marginBottom: '24px',
                                fontSize: '14px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                border: '1px solid rgba(244, 63, 94, 0.2)'
                            }}
                        >
                            <AlertCircle size={16} /> {error}
                        </motion.div>
                    )}

                    {/* Role Selection Tabs */}
                    <div style={{
                        display: 'flex',
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '16px',
                        padding: '4px',
                        marginBottom: '32px',
                        border: '1px solid var(--border)'
                    }}>
                        <button
                            onClick={() => setRole('seeker')}
                            style={{
                                flex: 1,
                                padding: '12px',
                                borderRadius: '12px',
                                background: role === 'seeker' ? 'var(--primary)' : 'transparent',
                                color: role === 'seeker' ? 'white' : 'rgba(255,255,255,0.5)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px',
                                fontSize: '14px'
                            }}
                        >
                            <UserIcon size={16} /> Job Seeker
                        </button>
                        <button
                            onClick={() => setRole('hr')}
                            style={{
                                flex: 1,
                                padding: '12px',
                                borderRadius: '12px',
                                background: role === 'hr' ? 'var(--secondary)' : 'transparent',
                                color: role === 'hr' ? 'white' : 'rgba(255,255,255,0.5)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px',
                                fontSize: '14px'
                            }}
                        >
                            <Briefcase size={16} /> HR / Recruiter
                        </button>
                    </div>

                    <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} onSubmit={handleSubmit}>
                        <div style={{ position: 'relative' }}>
                            <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.2)' }}>
                                <UserIcon size={18} />
                            </span>
                            <input
                                type="text"
                                placeholder="Username"
                                value={formData.username}
                                onChange={e => setFormData({ ...formData, username: e.target.value })}
                                style={{ paddingLeft: '48px', width: '100%' }}
                                required
                            />
                        </div>

                        <div style={{ position: 'relative' }}>
                            <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.2)' }}>
                                <Mail size={18} />
                            </span>
                            <input
                                type="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                style={{ paddingLeft: '48px', width: '100%' }}
                                required
                            />
                        </div>

                        <div style={{ position: 'relative' }}>
                            <span style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.2)' }}>
                                <Lock size={18} />
                            </span>
                            <input
                                type="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={e => setFormData({ ...formData, password: e.target.value })}
                                style={{ paddingLeft: '48px', width: '100%' }}
                                required
                            />
                        </div>

                        <button type="submit" className="btn-primary" style={{
                            height: '52px',
                            fontSize: '16px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px',
                            background: role === 'hr' ? 'var(--secondary)' : 'var(--primary)',
                            boxShadow: role === 'hr' ? '0 0 20px rgba(16, 185, 129, 0.4)' : '0 0 20px var(--primary-glow)'
                        }} disabled={loading}>
                            {loading ? <Loader2 className="animate-spin" size={20} /> : <>{role === 'hr' ? 'HR Register' : 'Seeker Register'} <ArrowRight size={18} /></>}
                        </button>
                    </form>

                    <p style={{ marginTop: '32px', textAlign: 'center', fontSize: '14px', color: 'rgba(255,255,255,0.5)' }}>
                        Already have an account? <Link href="/" style={{ color: 'var(--primary)', fontWeight: '600', textDecoration: 'none' }}>Login</Link>
                    </p>
                </motion.div>
            </div>
        </>
    );
}
