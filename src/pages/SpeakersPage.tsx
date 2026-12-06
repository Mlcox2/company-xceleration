import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { TEAM_MEMBERS } from '../data/teamMembers';
import { Button } from '../components/Button';
import { Mail, Play, Mic, Users, Presentation, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

const bookingLink = (name?: string) => {
    const subject = name ? `Speaker Booking Request: ${name}` : 'Speaker Booking Request';
    return `mailto:matthew@xcel.team?subject=${encodeURIComponent(subject)}`;
};

const byName = (n: string) => TEAM_MEMBERS.find((m) => m.name === n)!;
const BROTHERS = [
    { member: byName('Matthew Cox, MPA, HonD'), photo: '/assets/images/speaker-matthew.jpg', focus: 'object-[50%_30%]' },
    { member: byName('Dan Cox'), photo: '/assets/images/speaker-dan.jpg', focus: 'object-[50%_30%]' },
];
const KIM = byName('Kim Riggs');

const FORMATS = [
    { icon: Mic, title: 'Keynote', text: 'The story of two brothers who built a behavioral health company to 190 employees, and what it taught them about running people and systems.' },
    { icon: Presentation, title: 'Workshop', text: 'A working session for your leaders. They leave with something they can use on Monday.' },
    { icon: Users, title: 'Panel', text: 'Operators who have done the work, on stage with your other speakers.' },
];

export const SpeakersPage = () => {
    const [playing, setPlaying] = useState(false);

    return (
        <div className="bg-background min-h-screen text-text-primary font-body">
            <Navbar />

            <main className="pt-32">
                <section className="container mx-auto px-6 mb-16 text-center">
                    <p className="text-sm font-bold uppercase tracking-widest text-primary mb-4">Speakers</p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-bold text-navy mb-6 font-heading"
                    >
                        Book Matthew and Dan Cox
                    </motion.h1>
                    <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-8">
                        Two brothers. TEDx speakers. They built a behavioral health company to 190 employees and sold it, and they tell the real story, not the polished one.
                    </p>
                    <Button size="lg" onClick={() => (window.location.href = bookingLink())}>
                        <Mail className="w-5 h-5 mr-2" />
                        Inquire For Booking
                    </Button>
                </section>

                <section className="container mx-auto px-6 mb-24">
                    <div className="max-w-4xl mx-auto">
                        <div className="relative aspect-video rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-navy">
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
                                    <span className="absolute inset-0 bg-navy/30 group-hover:bg-navy/20 transition-colors" />
                                    <span className="absolute inset-0 flex items-center justify-center">
                                        <span className="w-20 h-20 rounded-full bg-white/95 text-navy flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform">
                                            <Play size={32} className="ml-1" fill="currentColor" />
                                        </span>
                                    </span>
                                </button>
                            )}
                        </div>
                        <p className="text-center text-sm text-text-secondary mt-4">Watch Matthew's TEDx talk</p>
                    </div>
                </section>

                <section className="container mx-auto px-6 mb-24">
                    <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {BROTHERS.map(({ member, photo, focus }, index) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col shadow-sm"
                            >
                                <div className="aspect-[3/2] mb-6 rounded-xl overflow-hidden border border-slate-200">
                                    <img src={photo} alt={member.name} className={`w-full h-full object-cover ${focus}`} />
                                </div>
                                <h2 className="text-2xl font-bold text-navy font-heading mb-1">{member.name}</h2>
                                <p className="text-primary font-medium text-sm mb-4">{member.role}</p>
                                <p className="text-text-secondary text-sm leading-relaxed mb-6 line-clamp-5 flex-grow">{member.bio}</p>
                                <Button variant="outline" fullWidth onClick={() => (window.location.href = bookingLink(member.name))}>
                                    Book {member.name.split(' ')[0]}
                                </Button>
                            </motion.div>
                        ))}
                    </div>
                    <p className="text-center text-text-secondary mt-8 max-w-2xl mx-auto">Most events book them together. Each brings a different strength, and the audience gets both.</p>
                </section>

                <section className="bg-white border-y border-slate-200 py-20 mb-24">
                    <div className="container mx-auto px-6">
                        <div className="text-center max-w-2xl mx-auto mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold text-navy font-heading mb-4">Ways to book us</h2>
                        </div>
                        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                            {FORMATS.map(({ icon: Icon, title, text }) => (
                                <div key={title} className="rounded-2xl border border-slate-200 bg-background p-7">
                                    <div className="w-11 h-11 rounded-xl bg-navy text-white flex items-center justify-center mb-5"><Icon size={22} /></div>
                                    <h3 className="text-xl font-bold text-navy mb-2">{title}</h3>
                                    <p className="text-text-secondary text-sm leading-relaxed">{text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="container mx-auto px-6 mb-24">
                    <div className="max-w-4xl mx-auto rounded-3xl bg-navy text-white p-10 md:p-14 flex flex-col md:flex-row gap-8 items-start">
                        <div className="w-12 h-12 shrink-0 rounded-xl bg-white/10 flex items-center justify-center"><GraduationCap size={26} /></div>
                        <div>
                            <h2 className="text-2xl md:text-3xl font-bold font-heading mb-3">Book us, and a local school gets a visit too</h2>
                            <p className="text-white/80 leading-relaxed mb-6">
                                When a company books us in a city, we also speak at local schools for free and give students copies of Matthew's book, <em>The Courage to Learn Differently</em>. Your company can cover the cost of the books and put its name on the visit.
                            </p>
                            <Button variant="inverse" onClick={() => (window.location.href = '/#courage-tour')}>See the Courage Tour</Button>
                        </div>
                    </div>
                </section>

                <section className="container mx-auto px-6 mb-24">
                    <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row gap-6 items-center shadow-sm">
                        <img src={KIM.image} alt={KIM.name} className="w-28 h-28 rounded-xl object-cover grayscale shrink-0" />
                        <div className="text-center sm:text-left">
                            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Also available</p>
                            <h3 className="text-xl font-bold text-navy">{KIM.name}</h3>
                            <p className="text-primary text-sm font-medium mb-2">{KIM.role}</p>
                            <p className="text-text-secondary text-sm leading-relaxed line-clamp-3 mb-3">{KIM.bio}</p>
                            <button type="button" onClick={() => (window.location.href = bookingLink(KIM.name))} className="text-sm font-bold text-navy underline underline-offset-4">Book Kim</button>
                        </div>
                    </div>
                </section>

                <section className="container mx-auto px-6 mb-24 text-center">
                    <h2 className="text-3xl font-bold text-navy mb-4">Ready to talk about your event?</h2>
                    <p className="text-text-secondary mb-8 max-w-xl mx-auto">Tell us the date, the audience and the room. We'll tell you if we're the right fit.</p>
                    <Button size="lg" onClick={() => (window.location.href = bookingLink())}>Contact Booking Team</Button>
                </section>
            </main>

            <Footer />
        </div>
    );
};
