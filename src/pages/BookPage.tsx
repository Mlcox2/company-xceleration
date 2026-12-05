import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, Users, Compass, CheckCircle2 } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '../components/Button';
import { identifyContact } from '../lib/hubspot';

const AUDIENCES = [
    {
        icon: Briefcase,
        title: 'CEOs and owners',
        body: "You're carrying the weight of every change. This shows you what's really happening underneath your rollout.",
    },
    {
        icon: Users,
        title: 'Operators and managers',
        body: "You're stuck in the middle, holding it all together. This gives you the tools to lead people through the change, not just the process.",
    },
    {
        icon: Compass,
        title: 'Implementation coaches',
        body: 'EOS, Scale, Bloom, or your own system. Every one of them runs on people. This is the playbook for the part the software can\'t fix.',
    },
];

const ROLES = ['CEO or owner', 'Operator or manager', 'Implementation coach', 'Other'];

export const BookPage = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState(ROLES[0]);
    const [error, setError] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!firstName.trim()) {
            setError('Enter your first name.');
            return;
        }
        if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
            setError('Enter a valid email address.');
            return;
        }
        setError('');
        identifyContact({
            email: email.trim(),
            firstname: firstName.trim(),
            lastname: lastName.trim(),
            jobtitle: role,
        });
        window.setTimeout(() => setSubmitted(true), 400);
    };

    return (
        <div className="bg-background min-h-screen text-text-primary font-body">
            <Navbar />

            <main className="pt-32">
                <section className="container mx-auto px-6 mb-24">
                    <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="flex justify-center"
                        >
                            <div className="relative">
                                <div className="absolute -inset-6 bg-primary/10 rounded-3xl blur-3xl" />
                                <div
                                    className="relative [--w:256px] md:[--w:320px] w-[var(--w)] h-[calc(var(--w)*1.5)] group"
                                    style={{ perspective: "1800px" }}
                                >
                                    <div
                                        className="absolute inset-0 transition-transform duration-700 ease-out motion-reduce:transition-none [transform:rotateY(28deg)_rotateX(3deg)] group-hover:[transform:rotateY(12deg)_rotateX(1deg)]"
                                        style={{ transformStyle: "preserve-3d" }}
                                    >
                                        {/* Front cover, unaltered artwork */}
                                        <img
                                            src="/assets/images/hidden-os-cover.jpg"
                                            alt="The Hidden Operating System by Matthew and Dan Cox"
                                            className="absolute inset-0 w-full h-full rounded-r-sm shadow-2xl"
                                            style={{ transform: "translateZ(calc(var(--w) * 0.0417))", backfaceVisibility: "hidden" }}
                                        />
                                        {/* Spine, cut from the printer sleeve */}
                                        <div
                                            aria-hidden="true"
                                            className="absolute top-0 left-0 h-full"
                                            style={{
                                                width: "calc(var(--w) * 0.0833)",
                                                backgroundImage: "url(/assets/images/hidden-os-spine.jpg)",
                                                backgroundSize: "100% 100%",
                                                transform: "translateX(calc(var(--w) * -0.0417)) rotateY(-90deg)",
                                                backfaceVisibility: "hidden",
                                            }}
                                        />
                                        {/* Page block */}
                                        <div
                                            aria-hidden="true"
                                            className="absolute top-0 h-full"
                                            style={{
                                                left: "calc(var(--w) * 0.9167)",
                                                width: "calc(var(--w) * 0.0833)",
                                                background: "repeating-linear-gradient(to right, #f6f1e7 0 2px, #e4dccb 2px 3px)",
                                                transform: "translateX(calc(var(--w) * 0.0417)) rotateY(90deg)",
                                                backfaceVisibility: "hidden",
                                            }}
                                        />
                                        {/* Back cover */}
                                        <div
                                            aria-hidden="true"
                                            className="absolute inset-0 bg-[#0b1f3a]"
                                            style={{ transform: "translateZ(calc(var(--w) * -0.0417)) rotateY(180deg)", backfaceVisibility: "hidden" }}
                                        />
                                        {/* Floor shadow */}
                                        <div
                                            aria-hidden="true"
                                            className="absolute left-[6%] right-[-4%] -bottom-6 h-6 rounded-[50%] bg-black/30 blur-xl"
                                            style={{ transform: "translateZ(-40px)" }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        <div>
                            <div className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent-dark mb-6">
                                <span className="font-semibold text-sm tracking-wide uppercase">Pre-order list open</span>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-navy font-heading leading-tight">
                                The Hidden Operating System
                            </h1>
                            <p className="text-xl text-text-secondary mb-4 leading-relaxed">
                                CEOs are carrying the weight. Managers are stuck in the middle, holding it all together. And great systems stall for one reason: people.
                            </p>
                            <p className="text-lg text-text-secondary mb-8 leading-relaxed">
                                Matthew and Dan Cox wrote the book for the middle, where behavior decides whether the system works. Get on the pre-order list and you'll be first to know the day it's available.
                            </p>

                            {submitted ? (
                                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex gap-4 items-start">
                                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-bold text-navy mb-1">You're on the list</p>
                                        <p className="text-text-secondary">
                                            Thanks, {firstName.trim()}. We'll email you the moment The Hidden Operating System is available.
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} id="book-preorder-form" name="book-preorder" className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4" noValidate>
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <label className="block">
                                            <span className="block text-sm font-medium text-navy mb-1">First name</span>
                                            <input
                                                type="text"
                                                name="firstname"
                                                autoComplete="given-name"
                                                value={firstName}
                                                onChange={(e) => { setFirstName(e.target.value); setError(''); }}
                                                placeholder="Jordan"
                                                className="w-full h-11 px-4 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                                            />
                                        </label>
                                        <label className="block">
                                            <span className="block text-sm font-medium text-navy mb-1">Last name</span>
                                            <input
                                                type="text"
                                                name="lastname"
                                                autoComplete="family-name"
                                                value={lastName}
                                                onChange={(e) => setLastName(e.target.value)}
                                                placeholder="Lee"
                                                className="w-full h-11 px-4 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                                            />
                                        </label>
                                    </div>
                                    <label className="block">
                                        <span className="block text-sm font-medium text-navy mb-1">Email</span>
                                        <input
                                            type="email"
                                            name="email"
                                            autoComplete="email"
                                            value={email}
                                            onChange={(e) => { setEmail(e.target.value); setError(''); }}
                                            placeholder="jordan@company.com"
                                            className="w-full h-11 px-4 rounded-lg border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                                        />
                                    </label>
                                    <label className="block">
                                        <span className="block text-sm font-medium text-navy mb-1">I'm a</span>
                                        <select
                                            name="jobtitle"
                                            value={role}
                                            onChange={(e) => setRole(e.target.value)}
                                            className="w-full h-11 px-4 rounded-lg border border-slate-300 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                                        >
                                            {ROLES.map((r) => <option key={r}>{r}</option>)}
                                        </select>
                                    </label>
                                    {error && <p className="text-sm text-red-600">{error}</p>}
                                    <Button type="submit" size="lg" fullWidth className="group">
                                        Pre-order your copy
                                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                    <p className="text-xs text-text-secondary text-center">
                                        No payment today. We'll email you the moment it's available.
                                    </p>
                                </form>
                            )}
                        </div>
                    </div>
                </section>

                <section className="bg-white border-y border-slate-200 py-20">
                    <div className="container mx-auto px-6 max-w-6xl">
                        <h2 className="text-3xl md:text-4xl font-bold text-navy font-heading text-center mb-12">
                            Written for everyone living through the change
                        </h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            {AUDIENCES.map(({ icon: Icon, title, body }, i) => (
                                <motion.div
                                    key={title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-background border border-slate-200 rounded-2xl p-6"
                                >
                                    <Icon className="w-8 h-8 text-primary mb-4" />
                                    <h3 className="text-xl font-bold text-navy mb-2">{title}</h3>
                                    <p className="text-text-secondary leading-relaxed">{body}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="container mx-auto px-6 py-20 max-w-3xl text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-navy font-heading mb-6">
                        Your people are ready. Give them the playbook.
                    </h2>
                    <Button size="lg" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        Pre-order your copy
                    </Button>
                </section>
            </main>

            <Footer />
        </div>
    );
};
