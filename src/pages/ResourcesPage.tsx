import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Seo } from '../components/Seo';
import { Button } from '../components/Button';
import { ArrowRight, ClipboardCheck, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

type Tile = { title: string; line: string; image: string; pos: string; cta: string; href?: string; external?: boolean };

const TILES: Tile[] = [
    { title: 'Webinar', line: 'Build a Business That Runs Without You. December 10, 11 a.m. to noon Pacific, on Zoom.', image: '/assets/images/speaker-matthew.jpg', pos: 'object-[50%_30%]', cta: 'Register now' },
    { title: 'Facebook', line: 'Follow Company Xceleration and join the conversation.', image: '/assets/images/brothers.jpg', pos: 'object-center', cta: 'Join us' },
    { title: 'Podcast', line: 'The Simply Messy Podcast, on YouTube.', image: '/assets/images/speaker-dan.jpg', pos: 'object-[50%_30%]', cta: 'Listen', href: 'https://youtube.com/@simplymessypodcast', external: true },
    { title: 'Blog', line: 'Short, practical posts on leading people through change.', image: '/assets/images/tedx-stage.jpg', pos: 'object-center', cta: 'Read more' },
];

const TileCard = ({ t, i }: { t: Tile; i: number }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.06 * i }}
        className="relative overflow-hidden rounded-2xl min-h-[300px] md:min-h-[340px] flex flex-col items-center justify-center text-center p-8 text-white"
    >
        <img src={t.image} alt="" className={`absolute inset-0 w-full h-full object-cover ${t.pos}`} />
        <div className="absolute inset-0 bg-navy/75" />
        <div className="relative">
            <h2 className="text-3xl md:text-4xl font-heading font-bold tracking-[0.2em] uppercase mb-3">{t.title}</h2>
            <p className="text-white/85 text-sm md:text-base max-w-xs mx-auto mb-6 leading-relaxed">{t.line}</p>
            {t.href ? (
                <Button variant="inverse" onClick={() => (t.external ? window.open(t.href, '_blank', 'noopener') : (window.location.href = t.href!))}>
                    {t.cta}
                </Button>
            ) : (
                <span className="inline-block rounded-lg border border-white/40 px-5 py-2.5 text-sm font-semibold text-white/80">{t.cta}: link coming soon</span>
            )}
        </div>
    </motion.div>
);

export const ResourcesPage = () => {
    return (
        <div className="bg-background min-h-screen text-text-primary font-body">
            <Seo path="/resources" title="Free Resources | Company Xceleration" description="Free leadership resources: the Simply Messy podcast, a webinar on building a business that runs without you, and a leadership self-audit." />
            <Navbar />

            <main className="pt-32">
                <section className="container mx-auto px-6 mb-14 text-center">
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-bold text-navy mb-6 font-heading">
                        Free Resources
                    </motion.h1>
                    <p className="text-xl text-text-secondary max-w-2xl mx-auto">
                        Ways to learn from us before you ever book a call.
                    </p>
                </section>

                <section className="container mx-auto px-6 mb-16">
                    <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
                        {TILES.map((t, i) => <TileCard key={t.title} t={t} i={i} />)}
                    </div>
                </section>

                <section className="container mx-auto px-6 mb-24">
                    <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
                        <a href="/assessment" className="group rounded-2xl bg-white border border-slate-200 p-8 shadow-sm hover:border-primary/30 transition-colors">
                            <div className="w-11 h-11 rounded-xl bg-navy text-white flex items-center justify-center mb-5"><ClipboardCheck size={22} /></div>
                            <h3 className="text-2xl font-bold text-navy mb-2">Leadership and Systems Self-Audit</h3>
                            <p className="text-text-secondary leading-relaxed mb-5">Find out where your leadership and systems are strong and where they leak. Free, and it takes a few minutes.</p>
                            <span className="inline-flex items-center font-semibold text-primary">Take the self-audit <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
                        </a>
                        <a href="/book" className="group rounded-2xl bg-white border border-slate-200 p-8 shadow-sm hover:border-primary/30 transition-colors">
                            <div className="w-11 h-11 rounded-xl bg-navy text-white flex items-center justify-center mb-5"><BookOpen size={22} /></div>
                            <h3 className="text-2xl font-bold text-navy mb-2">The Hidden Operating System</h3>
                            <p className="text-text-secondary leading-relaxed mb-5">Our book on the human behavior that quietly runs every organization. Register early for your copy.</p>
                            <span className="inline-flex items-center font-semibold text-primary">Register early <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
                        </a>
                    </div>
                </section>

                <section className="container mx-auto px-6 mb-24 text-center">
                    <p className="text-text-secondary mb-6">Looking for coaching or custom training for your team?</p>
                    <a href="/booking" className="text-primary hover:text-primary-dark transition-colors font-medium inline-flex items-center">
                        Book a consultation <ArrowRight className="ml-2 w-4 h-4" />
                    </a>
                </section>
            </main>

            <Footer />
        </div>
    );
};
