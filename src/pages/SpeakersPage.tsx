import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { TEAM_MEMBERS } from '../data/teamMembers';
import { Button } from '../components/Button';
import { Play } from 'lucide-react';
import { motion } from 'framer-motion';

const bookingLink = (name?: string) => {
    const subject = name ? `Speaker Booking Request: ${name}` : 'Speaker Booking Request';
    return `mailto:matthew@xcel.team?subject=${encodeURIComponent(subject)}`;
};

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

                <section className="bg-navy text-white py-16">
                    <div className="container mx-auto px-6 text-center max-w-2xl">
                        <h2 className="text-3xl font-bold font-heading mb-4">Check availability for your event</h2>
                        <p className="text-white/80 mb-8">Send us the date, the audience and the city. We'll reply with availability and fees.</p>
                        <Button variant="inverse" size="lg" onClick={() => (window.location.href = bookingLink())}>Request a Speaker</Button>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};
