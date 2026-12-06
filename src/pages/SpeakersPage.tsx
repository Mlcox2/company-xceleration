import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { TEAM_MEMBERS } from '../data/teamMembers';
import { Button } from '../components/Button';
import { Play, Mic, Presentation, Users, Video } from 'lucide-react';
import { motion } from 'framer-motion';

const bookingLink = (name?: string) => {
    const subject = name ? `Speaker Booking Request: ${name}` : 'Speaker Booking Request';
    return `mailto:matthew@xcel.team?subject=${encodeURIComponent(subject)}`;
};

const PROOF = ['TEDx St. George speakers', 'Built a company to 190 employees', 'Author, The Courage to Learn Differently', 'Workshops for parents and educators'];

const ATTENDEE_QUOTES = [
    { q: 'Excellent presentation. I hope we can get you to present in San Marino.', a: 'Valerie K.' },
    { q: "It was right on. Thank you for bringing the children's point of view into focus for those who do not naturally see it.", a: 'Jason H.' },
    { q: 'Nice presentation! Very therapeutic! Good ideas!', a: 'Ian M.' },
];

const FORMATS = [
    { icon: Mic, title: 'Keynote', text: '45 to 60 minutes on your main stage.' },
    { icon: Presentation, title: 'Workshop', text: 'Half-day or full-day working session for your leaders or staff.' },
    { icon: Users, title: 'Panel', text: 'A seat on your panel with other operators.' },
    { icon: Video, title: 'Virtual', text: 'Live keynote or workshop for remote and hybrid events.' },
];

const STEPS = [
    ['Tell us about the event', 'Date, city, audience and what you want them to walk away with.'],
    ['We reply with availability and fees', 'You get a clear answer on who is free and what it costs. Fees depend on format, date and travel.'],
    ['One agreement, one invoice', 'Company Xceleration handles the contract, the logistics and the invoice.'],
];

const byName = (n: string) => TEAM_MEMBERS.find((m) => m.name === n)!;

type Speaker = { name: string; short: string; role: string; photo: string; focus: string; topics: string[]; bio: string; featured?: boolean };

const SPEAKERS: Speaker[] = [
    {
        name: 'Matthew Cox, MPA, HonD',
        short: 'Matthew',
        role: 'TEDx Speaker | Author | Executive Coach',
        photo: '/assets/images/speaker-matthew.jpg',
        focus: 'object-[50%_35%]',
        topics: ['Building a company to 190 employees', 'Clear operating rhythms', 'Learning differently'],
        bio: byName('Matthew Cox, MPA, HonD').bio!,
        featured: true,
    },
    {
        name: 'Dan Cox',
        short: 'Dan',
        role: 'TEDx Speaker | Executive Coach',
        photo: '/assets/images/speaker-dan.jpg',
        focus: 'object-[50%_30%]',
        topics: ['Operational success', 'Growing teams and programs', 'Leading in human services'],
        bio: byName('Dan Cox').bio!,
        featured: true,
    },
    {
        name: 'Kim Riggs',
        short: 'Kim',
        role: byName('Kim Riggs').role,
        photo: byName('Kim Riggs').image,
        focus: 'object-top',
        topics: ['Medicaid and public health', 'Behavioral health service delivery'],
        bio: byName('Kim Riggs').bio!,
    },
    {
        name: 'Dr. Michael Hatch',
        short: 'Mike',
        role: 'Senior Pastor | Leadership Trainer | Community Convener',
        photo: byName('Dr. Michael Hatch').image,
        focus: 'object-top',
        topics: ['Leadership', 'Strengthening the family', 'Community and faith partnerships'],
        bio: byName('Dr. Michael Hatch').bio!,
    },
];

const SpeakerCard = ({ s, index }: { s: Speaker; index: number }) => (
    <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 * index }}
        className="grid md:grid-cols-5 gap-0 bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm"
    >
        <div className="md:col-span-2 relative min-h-[280px] md:min-h-[360px] bg-slate-100">
            <img src={s.photo} alt={s.name} className={`absolute inset-0 w-full h-full object-cover ${s.focus}`} />
        </div>
        <div className="md:col-span-3 p-8 md:p-10 flex flex-col">
            <h2 className="text-3xl font-bold text-navy font-heading mb-1">{s.name}</h2>
            <p className="text-primary font-semibold text-sm mb-5">{s.role}</p>
            <p className="text-xs font-bold uppercase tracking-widest text-text-secondary mb-2">Speaks on</p>
            <div className="flex flex-wrap gap-2 mb-5">
                {s.topics.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full bg-slate-100 text-navy text-sm font-medium">{t}</span>
                ))}
            </div>
            <p className="text-text-secondary text-sm leading-relaxed line-clamp-5 mb-6">{s.bio}</p>
            <div className="mt-auto flex flex-wrap gap-3">
                <Button onClick={() => (window.location.href = bookingLink(s.name))}>Book {s.short}</Button>
            </div>
        </div>
    </motion.article>
);

const InquiryForm = () => {
    const [f, setF] = useState({ name: '', email: '', org: '', date: '', city: '', size: '', type: 'Keynote', who: 'Not sure yet', notes: '' });
    const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const body = [
            `Name: ${f.name}`, `Email: ${f.email}`, `Organization: ${f.org}`,
            `Event date: ${f.date}`, `City: ${f.city}`, `Audience size: ${f.size}`,
            `Format: ${f.type}`, `Speaker: ${f.who}`, '', f.notes,
        ].join('\n');
        window.location.href = `mailto:matthew@xcel.team?subject=${encodeURIComponent('Speaker Inquiry: ' + (f.org || f.name))}&body=${encodeURIComponent(body)}`;
    };
    const input = 'w-full rounded-lg bg-white text-navy px-3 py-2.5 text-sm border border-white/20 focus:outline-none focus:ring-2 focus:ring-accent';
    const label = 'block text-xs font-bold uppercase tracking-wider text-white/70 mb-1';
    return (
        <form onSubmit={submit} className="rounded-2xl bg-white/5 border border-white/15 p-6 md:p-8 space-y-4">
            <h3 className="text-xl font-bold font-heading">Check availability</h3>
            <div className="grid sm:grid-cols-2 gap-4">
                <div><label className={label}>Your name</label><input required className={input} value={f.name} onChange={set('name')} /></div>
                <div><label className={label}>Email</label><input required type="email" className={input} value={f.email} onChange={set('email')} /></div>
                <div className="sm:col-span-2"><label className={label}>Organization</label><input className={input} value={f.org} onChange={set('org')} /></div>
                <div><label className={label}>Event date</label><input className={input} placeholder="Month and year is fine" value={f.date} onChange={set('date')} /></div>
                <div><label className={label}>City</label><input className={input} value={f.city} onChange={set('city')} /></div>
                <div><label className={label}>Audience size</label><input className={input} value={f.size} onChange={set('size')} /></div>
                <div><label className={label}>Format</label>
                    <select className={input} value={f.type} onChange={set('type')}>
                        {['Keynote', 'Workshop', 'Panel', 'Virtual', 'Not sure yet'].map((o) => <option key={o}>{o}</option>)}
                    </select>
                </div>
                <div className="sm:col-span-2"><label className={label}>Speaker</label>
                    <select className={input} value={f.who} onChange={set('who')}>
                        {['Not sure yet', ...SPEAKERS.map((x) => x.name)].map((o) => <option key={o}>{o}</option>)}
                    </select>
                </div>
                <div className="sm:col-span-2"><label className={label}>What should the audience walk away with?</label><textarea rows={3} className={input} value={f.notes} onChange={set('notes')} /></div>
            </div>
            <Button type="submit" variant="inverse" size="lg" fullWidth>Send inquiry</Button>
        </form>
    );
};

export const SpeakersPage = () => {
    const [playing, setPlaying] = useState(false);

    return (
        <div className="bg-background min-h-screen text-text-primary font-body">
            <Navbar />

            <main>
                <section className="relative bg-navy text-white pt-36 pb-20 overflow-hidden">
                    <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <p className="text-sm font-bold uppercase tracking-widest text-accent mb-4">Keynote Speakers</p>
                            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-bold font-heading leading-tight mb-6">
                                Book a Speaker
                            </motion.h1>
                            <p className="text-xl text-white/80 max-w-xl mb-8">
                                Keynotes, workshops and panels from operators who have built and run real organizations. Matthew and Dan Cox are TEDx speakers who built a behavioral health company to 190 employees.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <Button variant="inverse" size="lg" onClick={() => (window.location.href = '#speakers')}>
                                    Meet the speakers
                                </Button>
                            </div>
                        </div>
                        <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black">
                            {playing ? (
                                <iframe
                                    src="https://www.youtube-nocookie.com/embed/o7q4RdmEbSU?autoplay=1&rel=0"
                                    title="Matthew Cox TEDx talk"
                                    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                                    allowFullScreen
                                    className="absolute inset-0 w-full h-full"
                                />
                            ) : (
                                <button type="button" onClick={() => setPlaying(true)} aria-label="Play Matthew's TEDx talk" className="group absolute inset-0 w-full h-full">
                                    <img src="/assets/images/tedx-stage.jpg" alt="Matthew Cox on the TEDx stage" className="w-full h-full object-cover" />
                                    <span className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition-colors" />
                                    <span className="absolute inset-0 flex items-center justify-center">
                                        <span className="w-20 h-20 rounded-full bg-white/95 text-navy flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform">
                                            <Play size={32} className="ml-1" fill="currentColor" />
                                        </span>
                                    </span>
                                </button>
                            )}
                        </div>
                    </div>
                </section>

                <section className="bg-white border-b border-slate-200">
                    <div className="container mx-auto px-6 py-6 flex flex-wrap justify-center gap-x-10 gap-y-3 text-sm font-semibold text-navy">
                        {PROOF.map((p) => <span key={p}>{p}</span>)}
                    </div>
                </section>

                <section id="speakers" className="container mx-auto px-6 py-20 scroll-mt-20">
                    <div className="max-w-5xl mx-auto">
                        <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-8 text-center">Our speakers</h2>
                        <div className="space-y-8">
                            {SPEAKERS.map((s, i) => (
                                <SpeakerCard key={s.name} s={s} index={i} />
                            ))}
                        </div>
                    </div>
                </section>

                <section className="bg-white border-y border-slate-200 py-16">
                    <div className="container mx-auto px-6 max-w-5xl">
                        <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-8 text-center">What attendees said</h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            {ATTENDEE_QUOTES.map((x) => (
                                <figure key={x.a} className="rounded-2xl bg-background border border-slate-200 p-6">
                                    <blockquote className="text-navy leading-relaxed mb-4">&ldquo;{x.q}&rdquo;</blockquote>
                                    <figcaption className="text-xs font-bold uppercase tracking-widest text-text-secondary">{x.a}, workshop attendee</figcaption>
                                </figure>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="container mx-auto px-6 py-20">
                    <div className="max-w-5xl mx-auto">
                        <h2 className="text-3xl font-bold text-navy font-heading mb-10 text-center">Formats</h2>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {FORMATS.map(({ icon: Icon, title, text }) => (
                                <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6">
                                    <div className="w-10 h-10 rounded-lg bg-navy text-white flex items-center justify-center mb-4"><Icon size={20} /></div>
                                    <h3 className="font-bold text-navy mb-1">{title}</h3>
                                    <p className="text-sm text-text-secondary leading-relaxed">{text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="bg-navy text-white py-20">
                    <div className="container mx-auto px-6 max-w-5xl grid lg:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-3xl font-bold font-heading mb-8">How booking works</h2>
                            <ol className="space-y-6">
                                {STEPS.map(([t, d], i) => (
                                    <li key={t} className="flex gap-4">
                                        <span className="shrink-0 w-9 h-9 rounded-full bg-white text-navy font-bold flex items-center justify-center">{i + 1}</span>
                                        <div>
                                            <p className="font-bold">{t}</p>
                                            <p className="text-white/75 text-sm leading-relaxed">{d}</p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </div>
                        <InquiryForm />
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};
