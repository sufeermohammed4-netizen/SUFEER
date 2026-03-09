"use client";
import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import { api } from '@/services/api';
import { motion } from 'framer-motion';
import { Briefcase, FileText, Save, ArrowLeft, Loader2 } from 'lucide-react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';

export default function EditJob() {
    const { id } = useParams();
    const [formData, setFormData] = useState({ title: '', description: '', company: '' });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const router = useRouter();

    useEffect(() => {
        fetchJob();
    }, [id]);

    const fetchJob = async () => {
        try {
            const res = await api.get(`/jobs/${id}/`);
            if (res.ok) {
                const data = await res.json();
                setFormData({
                    title: data.title,
                    description: data.description,
                    company: data.company
                });
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            const res = await api.put(`/jobs/${id}/`, formData);
            if (res.ok) {
                router.push('/recruiter/jobs');
            }
        } catch (error) {
            console.error(error);
        } finally {
            setSaving(false);
        }
    };

    if (loading) return (
        <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Loader2 className="animate-spin" size={40} color="var(--primary)" />
        </div>
    );

    return (
        <>
            <Navbar />
            <div style={{ padding: '120px 20px', maxWidth: '800px', margin: '0 auto' }}>
                <Link href="/recruiter/jobs" style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '32px', fontSize: '14px' }}>
                    <ArrowLeft size={16} /> Back to Job List
                </Link>
                <motion.div
                    className="glass-card"
                    style={{ padding: '48px' }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h2 style={{ marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <Briefcase color="var(--primary)" /> Edit Job Posting
                    </h2>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <label style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)' }}>Job Title</label>
                            <input
                                placeholder="e.g. Senior Frontend Engineer"
                                value={formData.title}
                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                                required
                            />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <label style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)' }}>Company</label>
                            <input
                                placeholder="e.g. AIVault Corp"
                                value={formData.company}
                                onChange={e => setFormData({ ...formData, company: e.target.value })}
                                required
                            />
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <label style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)' }}>Job Description</label>
                            <textarea
                                rows={12}
                                placeholder="Describe the role and requirements..."
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn-primary"
                            disabled={saving}
                            style={{ padding: '16px', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
                        >
                            {saving ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                            {saving ? 'Saving Changes...' : 'Save Changes'}
                        </button>
                    </form>
                </motion.div>
            </div>
        </>
    );
}
