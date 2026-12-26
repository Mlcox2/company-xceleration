import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Seo, faqJsonLd } from '../components/Seo';
import { QA } from '../components/QA';
import { SPEAKER_QA } from '../data/seoFaqs';
import { CourageTour } from '../components/CourageTour';
import { TEAM_MEMBERS } from '../data/teamMembers';
import { Button } from '../components/Button';
import { Play, Phone, Mail, Check, Download } from 'lucide-react';
import { motion } from 'framer-motion';


const byName = (n: string) => TEAM_MEMBERS.find((m) => m.name === n)!;

const TALKS: { id: string; who: string; title: string; poster: string; pos: string; src?: string; label?: string }[] = [
    { id: 'reel', who: 'Matthew and Dan Cox', label: 'Speaker reel', title: 'Watch the 90 second reel', poster: '/assets/images/speaker-reel-poster.jpg', pos: 'object-center', src: '/assets/video/speaker-reel.mp4' },
    { id: 'o7q4RdmEbSU', who: 'Matthew Cox', title: 'Beyond Labels: Navigating Learning Disabilities with Courage', poster: '/assets/images/tedx-stage.jpg', pos: 'object-center' },
    { id: 'VB2zKRbt3Bk', who: 'Dan Cox', title: 'Elevating Expertise: How Skill Synergy Shapes Success', poster: '/assets/images/speaker-dan.jpg', pos: 'object-[50%_30%]' },
    { id: '3w3L6m6tDF8', who: 'Matthew Cox', label: 'Interview with Kevin Harrington', title: "Kevin Harrington interviews Matthew Cox, original Shark Tank investor and infomercial pioneer", poster: 'https://i.ytimg.com/vi/3w3L6m6tDF8/hqdefault.jpg', pos: 'object-center' },
];

const BROCHURE = '/assets/docs/matthew-and-dan-cox-speaking-brochure.pdf';

const PROOF = [
    ['TEDx speakers', 'Both brothers have given TEDx St. George talks.'],
    ['System specialists', 'They help owners stop being the bottleneck.'],
    ['Authors', 'The Hidden Operating System, and The Courage to Learn Differently.'],
    ['Built a 190-employee company', 'A few outpatient clinics and one inpatient facility, sold in 2021.'],
];

const REQUESTED = [
    { n: '01', t: 'Building in the Hardest Market in America', f: 'For behavioral health and healthcare leaders', d: 'What scaling to about 190 people in the 51st ranked state taught us about compliance, culture, and speed.' },
    { n: '02', t: '190 Employees, 51st Place', f: 'For business owners, EO and Vistage groups', d: 'Two brothers, no playbook, and the leadership system that kept a fast-growing company aligned.' },
    { n: '03', t: 'The Hidden Operating System (Workshop)', f: 'For leadership teams', d: 'Your team maps the human behavior that quietly runs your organization and leaves with a plan to run on Monday.' },
];

const QUOTES = [
    { q: 'We were able to implement many things that were advised to us as a team, such as trainings and meeting styles.', a: 'Client, technology company' },
    { q: 'Our workflow processes have been improved. The company has a better depiction of its challenges.', a: 'Client, technology company' },
    { q: 'These exceptional leaders have walked the walk, and they passionately share their next-generation techniques for leading change effectively.', a: 'Dr. Martha Batorski, CEO of BSA Financial Services' },
];

const INCLUDED = [
    'A planning call and questionnaire so the content fits your audience',
    'Photos, book signings and meet-and-greets with attendees',
    'Radio, podcast, TV and print interviews to promote your event',
];

const AVAILABLE = ['Keynotes', 'Conferences', 'Breakout sessions', 'Workshops', 'Leadership development', 'Leadership retreats', 'On-site meetings', 'Staff training'];

const STEPS = [
    ['Tell us about the event', 'Date, city, audience and what you want them to walk away with.'],
    ['We reply with availability and fees', 'You get a clear answer on who is free and what it costs. Fees depend on format, date and travel.'],
    ['One agreement, one invoice', 'Company Xceleration handles the contract, the logistics and the invoice.'],
];

type Speaker = { name: string; short: string; role: string; photo: string; focus: string; topics: string[]; bio: string; talk?: string };

const SPEAKERS: Speaker[] = [
    {
        name: 'Matthew Cox, MPA, HonD',
        short: 'Matthew',
        role: 'TEDx Speaker | Author | System Specialist, Company Xceleration',
        photo: '/assets/images/speaker-matthew.jpg',
        focus: 'object-[50%_35%]',
        topics: ['Building in the hardest market in America', '190 employees, 51st place', 'Learning differently'],
        bio: 'Matthew is a TEDx speaker, the author of The Courage to Learn Differently, and holds a Master of Public Administration. With his brother Dan he built a behavioral health company of a few outpatient clinics and one inpatient facility, about 190 people in the hardest market in the country, and exited in 2021. Through Company Xceleration, Matthew and Dan help owners stabilize the middle, the layer where scale usually breaks.',
        talk: 'o7q4RdmEbSU',
    },
    {
        name: 'Dan Cox',
        short: 'Dan',
        role: 'TEDx Speaker | System Specialist, Company Xceleration | Motivational Interviewing Trainer',
        photo: '/assets/images/speaker-dan.jpg',
        focus: 'object-[50%_30%]',
        topics: ['Elevating expertise', 'Leading in human services', 'Operational success'],
        bio: 'Dan is a TEDx speaker who started in law enforcement. As a probation and parole agent he helped remodel how Utah handles probation and parole, moving from "hook and book" to helping people get help earlier. Today he leads adolescent treatment facilities and is a certified motivational interviewing trainer.',
        talk: 'VB2zKRbt3Bk',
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

const SpeakerCard = ({ s, index, onWatch, onBook }: { s: Speaker; index: number; onWatch: (id: string) => void; onBook: (name: string) => void }) => (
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
            <h3 className="text-3xl font-bold text-navy font-heading mb-1">{s.name}</h3>
            <p className="text-primary font-semibold text-sm mb-5">{s.role}</p>
            <p className="text-xs font-bold uppercase tracking-widest text-text-secondary mb-2">Speaks on</p>
            <div className="flex flex-wrap gap-2 mb-5">
                {s.topics.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full bg-slate-100 text-navy text-sm font-medium">{t}</span>
                ))}
            </div>
            <p className="text-text-secondary text-sm leading-relaxed mb-6">{s.bio}</p>
            <p className="text-xs font-bold uppercase tracking-widest text-text-secondary mb-2">Available for</p>
            <div className="flex flex-wrap gap-2 mb-6">
                {AVAILABLE.map((a) => (
                    <span key={a} className="px-3 py-1 rounded-full border border-slate-200 text-navy text-xs font-semibold">{a}</span>
                ))}
            </div>
            <div className="mt-auto flex flex-wrap gap-3">
                <Button onClick={() => onBook(s.name)}>Book {s.short}</Button>
                {s.talk && (
                    <Button variant="outline" onClick={() => onWatch(s.talk!)}>
                        <Play className="w-4 h-4 mr-2" />
                        Watch the TEDx talk
                    </Button>
                )}
            </div>
        </div>
    </motion.article>
);

const InquiryForm = ({ who, setWho }: { who: string; setWho: (v: string) => void }) => {
    const [sent, setSent] = useState(false);
    const [f, setF] = useState({ name: '', email: '', org: '', date: '', city: '', size: '', type: 'Keynote', notes: '' });
    const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const body = [
            `Name: ${f.name}`, `Email: ${f.email}`, `Organization: ${f.org}`,
            `Event date: ${f.date}`, `City: ${f.city}`, `Audience size: ${f.size}`,
            `Format: ${f.type}`, `Speaker: ${who}`, '', f.notes,
        ].join('\n');
        setSent(true);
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
                    <select className={input} value={who} onChange={(e) => setWho(e.target.value)}>
                        {['Not sure yet', ...SPEAKERS.map((x) => x.name)].map((o) => <option key={o}>{o}</option>)}
                    </select>
                </div>
                <div className="sm:col-span-2"><label className={label}>What should the audience walk away with?</label><textarea rows={3} className={input} value={f.notes} onChange={set('notes')} /></div>
            </div>
            <Button type="submit" variant="inverse" size="lg" fullWidth>Send inquiry</Button>
            {sent && (
                <p className="text-sm text-white/80 leading-relaxed">
                    Your email app should have opened with your details filled in. If nothing opened, email <a className="underline" href="mailto:matthew@xcel.team">matthew@xcel.team</a> or call <a className="underline" href="tel:7028170212">702-817-0212</a>.
                </p>
            )}
        </form>
    );
};

export const SpeakersPage = () => {
    const [active, setActive] = useState(0);
    const [playing, setPlaying] = useState(false);
    const [who, setWho] = useState('Not sure yet');
    const talk = TALKS[active];
    const book = (name: string) => { setWho(name); document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    const watch = (id: string) => {
        const i = TALKS.findIndex((t) => t.id === id);
        if (i >= 0) { setActive(i); setPlaying(true); document.getElementById('reel')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    };

    return (
        <div className="bg-background min-h-screen text-text-primary font-body">
            <Seo
                path="/speakers"
                title="Book a Keynote Speaker | Matthew and Dan Cox, TEDx Speakers"
                description="Book TEDx speakers Matthew Cox, Dan Cox, Kim Riggs or Dr. Michael Hatch for keynotes, workshops and conferences on building organizations that hold together."
                jsonLd={[faqJsonLd(SPEAKER_QA), {
                    '@context': 'https://schema.org',
                    '@type': 'Person',
                    name: 'Matthew Cox',
                    jobTitle: 'Founder, Company Xceleration; TEDx speaker',
                    url: 'https://www.xcel.team/speakers',
                    sameAs: ['https://www.linkedin.com/in/matthewlelandcox'],
                    worksFor: { '@type': 'Organization', name: 'Company Xceleration', url: 'https://www.xcel.team' },
                }, {
                    '@context': 'https://schema.org',
                    '@type': 'Person',
                    name: 'Dan Cox',
                    jobTitle: 'Co-founder, Company Xceleration; TEDx speaker',
                    url: 'https://www.xcel.team/speakers',
                    worksFor: { '@type': 'Organization', name: 'Company Xceleration', url: 'https://www.xcel.team' },
                }]}
            />
            <Navbar />

            <main>
                <section className="bg-navy text-white pt-36 pb-16">
                    <div className="container mx-auto px-6 max-w-6xl">
                        <div className="text-center max-w-3xl mx-auto mb-12">
                            <p className="text-sm font-bold uppercase tracking-widest text-accent mb-4">Attention meeting and event planners</p>
                            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-bold font-heading leading-tight mb-6">
                                Speakers who build organizations that hold together
                            </motion.h1>
                            <p className="text-xl text-white/80">
                                Matthew and Dan Cox are TEDx speakers, authors, and the system guys in healthcare. They stabilize the middle so organizations hold together as they scale.
                            </p>
                        </div>

                        <div id="reel" className="max-w-4xl mx-auto">
                            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black">
                                {playing ? (
                                    talk.src ? (
                                        <video key={talk.id} src={talk.src} poster={talk.poster} controls autoPlay playsInline className="absolute inset-0 w-full h-full bg-black" />
                                    ) : (
                                        <iframe
                                            key={talk.id}
                                            src={`https://www.youtube-nocookie.com/embed/${talk.id}?autoplay=1&rel=0`}
                                            title={`${talk.who}: ${talk.title}`}
                                            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                                            allowFullScreen
                                            className="absolute inset-0 w-full h-full"
                                        />
                                    )
                                ) : (
                                    <button type="button" onClick={() => setPlaying(true)} aria-label={`Play: ${talk.title}`} className="group absolute inset-0 w-full h-full">
                                        <img src={talk.poster} alt={`${talk.who}: ${talk.title}`} className={`w-full h-full object-cover ${talk.pos}`} />
                                        <span className="absolute inset-0 bg-black/30 group-hover:bg-black/15 transition-colors" />
                                        <span className="absolute inset-0 flex items-center justify-center">
                                            <span className="w-20 h-20 rounded-full bg-white/95 text-navy flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform">
                                                <Play size={32} className="ml-1" fill="currentColor" />
                                            </span>
                                        </span>
                                    </button>
                                )}
                            </div>
                            <div className="grid sm:grid-cols-2 gap-3 mt-4">
                                {TALKS.map((t, i) => (
                                    <button
                                        key={t.id}
                                        type="button"
                                        onClick={() => { setActive(i); setPlaying(false); }}
                                        className={`text-left rounded-xl border p-4 transition-colors ${i === active ? 'bg-white text-navy border-white' : 'bg-white/5 border-white/20 hover:bg-white/10'}`}
                                    >
                                        <p className="text-xs font-bold uppercase tracking-widest opacity-70 mb-1">{t.label ?? `${t.who} | TEDx St. George`}</p>
                                        <p className="font-semibold leading-snug">{t.title}</p>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="text-center mt-10">
                            <p className="text-xs font-bold uppercase tracking-widest text-white/60 mb-3">Available for</p>
                            <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto mb-8">
                                {AVAILABLE.map((a) => <span key={a} className="px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm font-semibold">{a}</span>)}
                            </div>
                            <div className="flex flex-wrap justify-center gap-4">
                                <Button variant="inverse" size="lg" onClick={() => (window.location.href = '#book')}>Check availability</Button>
                                <a
                                    href={BROCHURE}
                                    download
                                    className="inline-flex items-center justify-center h-14 px-8 text-lg rounded-lg font-medium bg-white text-navy border-2 border-white hover:bg-white/90 transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
                                >
                                    <Download className="w-5 h-5 mr-2" />
                                    Download the speaking brochure
                                </a>
                            </div>
                            <p className="text-white/60 text-sm mt-3">Matthew and Dan accept a limited number of bookings per year.</p>
                        </div>
                    </div>
                </section>

                <section className="bg-white border-b border-slate-200">
                    <div className="container mx-auto px-6 py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl">
                        {PROOF.map(([t, d], i) => (
                            <div key={t} className="flex gap-4">
                                <span className="text-3xl font-heading font-bold text-accent leading-none">0{i + 1}</span>
                                <div>
                                    <p className="font-bold text-navy leading-snug">{t}</p>
                                    <p className="text-sm text-text-secondary mt-1">{d}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="container mx-auto px-6 py-20">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold text-navy font-heading mb-3 text-center">Most requested topics</h2>
                        <p className="text-text-secondary text-center mb-10">Matthew and Dan tailor each talk to your audience in a planning call.</p>
                        <div className="grid md:grid-cols-3 gap-6">
                            {REQUESTED.map((r) => (
                                <div key={r.n} className="rounded-2xl bg-white border border-slate-200 p-7 shadow-sm">
                                    <p className="text-4xl font-heading font-bold text-accent mb-3">{r.n}</p>
                                    <h3 className="text-xl font-bold text-navy leading-snug mb-1">{r.t}</h3>
                                    <p className="text-primary text-sm font-semibold mb-3">{r.f}</p>
                                    <p className="text-text-secondary text-sm leading-relaxed">{r.d}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="speakers" className="container mx-auto px-6 pb-20 scroll-mt-20">
                    <div className="max-w-5xl mx-auto">
                        <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-8 text-center">Our speakers</h2>
                        <div className="space-y-8">
                            {SPEAKERS.map((s, i) => (
                                <SpeakerCard key={s.name} s={s} index={i} onWatch={watch} onBook={book} />
                            ))}
                        </div>
                    </div>
                </section>

                <section className="bg-white border-y border-slate-200 py-16">
                    <div className="container mx-auto px-6 max-w-5xl">
                        <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-8 text-center">What others are saying</h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            {QUOTES.map((x) => (
                                <figure key={x.q} className="rounded-2xl bg-background border border-slate-200 p-6 flex flex-col">
                                    <blockquote className="text-navy leading-relaxed mb-4 flex-grow">&ldquo;{x.q}&rdquo;</blockquote>
                                    <figcaption className="text-xs font-bold uppercase tracking-widest text-text-secondary">{x.a}</figcaption>
                                </figure>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="container mx-auto px-6 py-20">
                    <div className="max-w-3xl mx-auto rounded-3xl bg-navy text-white p-10">
                        <h2 className="text-2xl font-bold font-heading mb-2">Every booking also includes</h2>
                        <p className="text-white/70 text-sm mb-5">These extras cost you nothing.</p>
                        <ul className="space-y-4">
                            {INCLUDED.map((x) => (
                                <li key={x} className="flex gap-3 text-white/90 text-sm leading-relaxed">
                                    <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                                    {x}
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <CourageTour />
                <QA title="Booking a speaker: common questions" items={SPEAKER_QA} />

                <section id="book" className="bg-navy text-white py-20 scroll-mt-20">
                    <div className="container mx-auto px-6 max-w-5xl grid lg:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-3xl font-bold font-heading mb-3">Check availability</h2>
                            <p className="text-white/75 mb-8">Our goal is to be the easiest speakers you have ever worked with, and to make you look great.</p>
                            <ol className="space-y-6 mb-10">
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
                            <div className="space-y-2 text-sm">
                                <a href="tel:7028170212" className="flex items-center gap-3 text-white/90 hover:text-white"><Phone size={18} /> 702-817-0212</a>
                                <a href="mailto:matthew@xcel.team" className="flex items-center gap-3 text-white/90 hover:text-white"><Mail size={18} /> matthew@xcel.team</a>
                                <a href={BROCHURE} download className="flex items-center gap-3 text-white/90 hover:text-white"><Download size={18} /> Speaking brochure (PDF)</a>
                            </div>
                        </div>
                        <InquiryForm who={who} setWho={setWho} />
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};
