import { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Seo } from '../components/Seo';
import { Button } from '../components/Button';
import { TEAM_MEMBERS, LEAD_SYSTEM_SPECIALISTS, type TeamMember } from '../data/teamMembers';
import { Linkedin, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const leads = TEAM_MEMBERS.filter((m) => LEAD_SYSTEM_SPECIALISTS.includes(m.name as typeof LEAD_SYSTEM_SPECIALISTS[number]));
const partners = TEAM_MEMBERS.filter((m) => !LEAD_SYSTEM_SPECIALISTS.includes(m.name as typeof LEAD_SYSTEM_SPECIALISTS[number]));

const initials = (n: string) => n.split(',')[0].replace(/^Dr\.\s*/,'').split(' ').map(w => w[0]).slice(0,2).join('');

const PersonCard = ({ member, onOpen, index }: { member: TeamMember; onOpen: (m: TeamMember) => void; index: number }) => (
    <motion.button
        type="button"
        onClick={() => onOpen(member)}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 * index }}
        className="group w-full h-full text-left bg-white border border-slate-200 shadow-sm rounded-2xl p-5 hover:shadow-lg hover:-translate-y-1 transition-all"
    >
        <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-slate-200 mb-5 bg-slate-100">
            {member.image ? (
                <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
            ) : (
                <div className="w-full h-full bg-navy flex items-center justify-center text-white/90 font-heading text-5xl font-bold">{initials(member.name)}</div>
            )}
        </div>
        <h3 className="text-xl font-bold text-navy font-heading leading-snug">{member.name}</h3>
        <p className="text-primary font-medium text-sm mt-1 mb-3">{member.role}</p>
        <p className="text-sm text-text-secondary leading-relaxed line-clamp-3">{member.bio}</p>
        <span className="inline-block mt-4 text-sm font-bold text-navy group-hover:text-primary transition-colors">Read full bio</span>
    </motion.button>
);

const BioModal = ({ member, onClose }: { member: TeamMember; onClose: () => void }) => {
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
        document.addEventListener('keydown', onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = prev;
        };
    }, [onClose]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-navy/80 backdrop-blur-sm p-4"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label={member.name}
        >
            <div
                className="relative bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-10"
                onClick={(e) => e.stopPropagation()}
            >
                <button type="button" onClick={onClose} aria-label="Close" className="absolute top-4 right-4 p-2 rounded-full text-slate-500 hover:bg-slate-100">
                    <X size={22} />
                </button>
                <div className="flex flex-col sm:flex-row gap-6 md:gap-8">
                    <div className="sm:w-1/3 shrink-0">
                        {member.image ? (
                            <img src={member.image} alt={member.name} className="w-full max-w-[220px] sm:max-w-none mx-auto aspect-[4/5] object-cover rounded-xl border border-slate-200" />
                        ) : (
                            <div className="w-full max-w-[220px] sm:max-w-none mx-auto aspect-[4/5] rounded-xl bg-navy flex items-center justify-center text-white/90 font-heading text-6xl font-bold">{initials(member.name)}</div>
                        )}
                    </div>
                    <div className="sm:w-2/3">
                        <h2 className="text-2xl md:text-3xl font-bold text-navy font-heading pr-8">{member.name}</h2>
                        <p className="text-primary font-medium uppercase tracking-wider text-sm mt-2 mb-5">{member.role}</p>
                        <div className="text-text-secondary leading-relaxed whitespace-pre-wrap">{member.bio}</div>
                        {member.linkedin && (
                            <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-6 text-sm font-bold text-navy hover:text-primary">
                                <Linkedin size={18} /> LinkedIn
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export const TeamPage = () => {
    const [open, setOpen] = useState<TeamMember | null>(null);

    return (
        <div className="bg-background min-h-screen text-text-primary font-body">
            <Seo path="/team" title="Our Team | Company Xceleration" description="Meet the operators, coaches and specialists at Company Xceleration, led by brothers Matthew and Dan Cox." />
            <Navbar />

            <main className="pt-32">
                <section className="container mx-auto px-6 pb-16 text-center">
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs font-bold tracking-[0.2em] uppercase text-accent-dark mb-4">
                        The team
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-bold text-navy mb-6 font-heading"
                    >
                        The people who will work with you.
                    </motion.h1>
                    <p className="text-xl text-text-secondary max-w-2xl mx-auto">
                        We aren't just coaches. We are operators who have built, scaled, and exited companies.
                    </p>
                </section>

                <section className="container mx-auto px-6 pb-20">
                    <h2 className="text-2xl md:text-3xl font-bold text-navy font-heading text-center mb-10">Lead System Specialists</h2>
                    <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto">
                        {leads.map((m, i) => (
                            <div key={m.name} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
                                <PersonCard member={m} onOpen={setOpen} index={i} />
                            </div>
                        ))}
                    </div>
                </section>

                <section className="bg-white border-y border-slate-200 py-20">
                    <div className="container mx-auto px-6">
                        <h2 className="text-2xl md:text-3xl font-bold text-navy font-heading text-center mb-3">Scaling Partners</h2>
                        <p className="text-text-secondary text-center max-w-xl mx-auto mb-10">Specialists we work alongside the lead team.</p>
                        <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto">
                            {partners.map((m, i) => (
                                <div key={m.name} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
                                    <PersonCard member={m} onOpen={setOpen} index={i} />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="container mx-auto px-6 py-20">
                    <div className="max-w-4xl mx-auto bg-navy text-white rounded-3xl px-6 py-14 md:px-14 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">Not sure who you need?</h2>
                        <p className="text-white/80 text-lg max-w-xl mx-auto mb-8">Start with a conversation. We'll tell you straight whether we're the right fit.</p>
                        <Button size="lg" variant="inverse" onClick={() => (window.location.href = '/booking')}>Book a Discovery Call</Button>
                    </div>
                </section>
            </main>

            <AnimatePresence>{open && <BioModal member={open} onClose={() => setOpen(null)} />}</AnimatePresence>
            <Footer />
        </div>
    );
};
