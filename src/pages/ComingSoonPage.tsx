import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Seo } from '../components/Seo';
import { Button } from '../components/Button';
import { identifyContact } from '../lib/hubspot';

export const ComingSoonPage = ({ title, blurb, cta }: { title: string; blurb: string; cta: string }) => {
    const [firstName, setFirstName] = useState('');
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [done, setDone] = useState(false);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!firstName.trim()) { setError('Enter your first name.'); return; }
        if (!/^\S+@\S+\.\S+$/.test(email.trim())) { setError('Enter a valid email address.'); return; }
        setError('');
        identifyContact({ email: email.trim(), firstname: firstName.trim() });
        window.setTimeout(() => setDone(true), 400);
    };

    const input = 'w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-navy focus:outline-none focus:ring-2 focus:ring-primary';

    return (
        <div className="bg-background min-h-screen text-text-primary font-body">
            <Seo path={`/${title.toLowerCase()}`} title={`${title} | Company Xceleration`} description={blurb} />
            <Navbar />
            <main className="pt-36 pb-24">
                <section className="container mx-auto px-6 max-w-xl text-center">
                    <p className="text-sm font-bold uppercase tracking-widest text-accent-dark mb-4">Coming soon</p>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold text-navy font-heading mb-5">{title}</motion.h1>
                    <p className="text-lg text-text-secondary mb-10">{blurb}</p>
                    {done ? (
                        <div className="rounded-2xl bg-white border border-slate-200 p-8 shadow-sm">
                            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-3" />
                            <p className="font-bold text-navy text-lg">You're on the list.</p>
                            <p className="text-text-secondary mt-1">We'll email you when it's ready.</p>
                        </div>
                    ) : (
                        <form onSubmit={submit} className="rounded-2xl bg-white border border-slate-200 p-8 shadow-sm text-left space-y-4">
                            <div><label className="block text-xs font-bold uppercase tracking-wider text-text-secondary mb-1">First name</label><input className={input} value={firstName} onChange={(e) => setFirstName(e.target.value)} /></div>
                            <div><label className="block text-xs font-bold uppercase tracking-wider text-text-secondary mb-1">Email</label><input type="email" className={input} value={email} onChange={(e) => setEmail(e.target.value)} /></div>
                            {error && <p className="text-sm text-red-600">{error}</p>}
                            <Button type="submit" fullWidth size="lg">{cta}</Button>
                        </form>
                    )}
                </section>
            </main>
            <Footer />
        </div>
    );
};
