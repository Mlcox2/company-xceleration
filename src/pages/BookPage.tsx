import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, Users, Compass, CheckCircle2, Mail } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Seo } from '../components/Seo';
import { Button } from '../components/Button';
import { identifyContact } from '../lib/hubspot';
import { BookMockup } from '../components/BookMockup';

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

const referralMailto = (fromName: string) => {
    const subject = "Thought you'd want this";
    const body = `Hey, I thought you'd like this. Matthew and Dan Cox are putting out a book on why strategy dies in the middle, and how to fix it. Here's the waitlist: https://www.xcel.team/book${fromName ? `\n\n${fromName}` : ''}`;
    return `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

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
            <Seo path="/book" title="The Hidden Operating System | Book by Matthew and Dan Cox" description="Coming 2027. Join the waitlist for The Hidden Operating System by Matthew and Dan Cox, on the invisible patterns that decide whether a team holds together." />
            <Navbar />

            <main className="pt-32">
                <section className="container mx-auto px-6 mb-24">
                    <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="flex flex-col items-center gap-10"
                        >
                            <div className="relative">
                                <div className="absolute -inset-6 bg-primary/10 rounded-3xl blur-3xl" />
                                <BookMockup />
                            </div>
                            <figure className="w-full max-w-md">
                                <img
                                    src="/assets/images/book-above-below-line.png"
                                    alt="Management Model: above the line (alignment, clarity, collaboration) and below the line (defensiveness, complaints)"
                                    className="w-full rounded-2xl border border-slate-200 shadow-md bg-white"
                                />
                                <figcaption className="mt-3 text-sm text-text-secondary text-center">
                                    From the book: where your managers live decides where your company goes.
                                </figcaption>
                            </figure>
                        </motion.div>

                        <div>
                            <div className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent-dark mb-6">
                                <span className="font-semibold text-sm tracking-wide uppercase">Coming 2027. Waitlist open</span>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-navy font-heading leading-tight">
                                The Hidden Operating System
                            </h1>
                            <p className="text-xl text-navy mb-4 leading-relaxed font-medium">
                                One night I called my brother from the parking lot and said, "Dan, this isn't working." He said, "I know. I've known for a while."
                            </p>
                            <p className="text-lg text-text-secondary mb-8 leading-relaxed">
                                We were running 190 people, and the middle was breaking. This book is what we learned fixing it. Join the waitlist and you'll get the launch date, the first look, and first access to the team offer below.
                            </p>

                            {submitted ? (
                                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
                                    <div className="flex gap-4 items-start">
                                        <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                                        <div>
                                            <p className="font-bold text-navy mb-1">You're on the list</p>
                                            <p className="text-text-secondary">
                                                Thanks, {firstName.trim()}. We'll email you the launch date for The Hidden Operating System, and you'll hear about the team offer first.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="border-t border-slate-200 pt-5">
                                        <p className="font-bold text-navy mb-1">Know a CEO who needs this?</p>
                                        <p className="text-text-secondary text-sm mb-4">
                                            Optional. This opens your own email with a short note already written. Add their address and send it from you.
                                        </p>
                                        <Button
                                            variant="outline"
                                            fullWidth
                                            onClick={() => { window.location.href = referralMailto(firstName.trim()); }}
                                            className="group"
                                        >
                                            <Mail className="mr-2 w-5 h-5" />
                                            Send to a friend
                                        </Button>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} id="book-waitlist-form" name="book-waitlist" className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4" noValidate>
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
                                        Join the waitlist
                                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                    <p className="text-xs text-text-secondary text-center">
                                        No payment. Just your name and email. We'll reach out when the book has a date.
                                    </p>
                                </form>
                            )}
                        </div>
                    </div>
                </section>

                <section className="bg-white border-y border-slate-200 py-20">
                    <div className="container mx-auto px-6 max-w-6xl">
                        <div className="grid lg:grid-cols-5 gap-12 items-center">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="lg:col-span-2"
                            >
                                <img
                                    src="/assets/images/brothers.jpg"
                                    alt="Matthew and Dan Cox"
                                    className="w-full rounded-3xl shadow-lg object-cover aspect-[4/5]"
                                    loading="lazy"
                                />
                            </motion.div>
                            <div className="lg:col-span-3">
                                <p className="text-sm font-semibold tracking-wide uppercase text-accent-dark mb-4">Why we wrote this</p>
                                <div className="space-y-5 text-lg text-text-secondary leading-relaxed">
                                    <p>
                                        For years the outpatient practice was just ours. Then my brother Dan called with an idea for an inpatient facility, and by the time it was all said and done there were about 190 people wearing our badge. From the outside that looks like a line going up and to the right. From the inside it felt like steering a truck that kept getting heavier while it was already rolling.
                                    </p>
                                    <p>
                                        Our managers were stuck between what Dan and I wanted and what the floor was actually living, and nobody had ever shown them how to carry that. Every hard decision found its way back to one of us, usually at the worst possible hour. One night I called Dan from the parking lot and said, "This isn't working." He said, "I know. I've known for a while."
                                    </p>
                                    <p>
                                        That call was the turn. Over the next two years we rebuilt how we led, and for the first time the middle of the company held without us standing underneath it. In 2021 we sold. Everything we learned, the parking lot, the phone call, the two years of rebuilding, is in this book.
                                    </p>
                                </div>
                                <p className="mt-6 font-heading font-bold text-navy">Matthew and Dan Cox</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-20">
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

                <section className="container mx-auto px-6 py-20">
                    <div className="max-w-4xl mx-auto bg-navy text-white rounded-3xl p-10 md:p-14 text-center shadow-lg">
                        <p className="text-sm font-semibold tracking-wide uppercase text-accent mb-4">For CEOs and owners</p>
                        <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6">
                            Buy ten. Get your team's audit.
                        </h2>
                        <p className="text-lg text-white/85 leading-relaxed mb-8 max-w-2xl mx-auto">
                            The book is built around self-audits. With the purchase of 10 books or more, your managers each take the audit and you get a team audit: a 45-minute call with Matthew or Dan walking through what it says about your team.
                        </p>
                        <Button size="lg" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                            Put me first in line
                        </Button>
                    </div>
                </section>

                <section className="container mx-auto px-6 py-20 max-w-3xl text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-navy font-heading mb-6">
                        Most CEOs hope the middle is working. This book shows you how to know.
                    </h2>
                    <Button size="lg" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        Join the waitlist
                    </Button>
                </section>
            </main>

            <Footer />
        </div>
    );
};
