import { motion } from 'framer-motion';
import { Mountain, Check } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '../components/Button';

const GET = ['Your annual plan, built with your team', 'Your seats and roles, clear and agreed', 'Your meeting rhythm, set up and running'];

export const RetreatsPage = () => (
    <div className="bg-background min-h-screen text-text-primary font-body">
        <Navbar />
        <main className="pt-32">
            <section className="container mx-auto px-6 mb-16 text-center">
                <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-bold text-navy mb-6 font-heading">Leadership Retreats</motion.h1>
                <p className="text-xl text-text-secondary max-w-2xl mx-auto">Get your leadership team out of the building and finish the work that never gets done in the office.</p>
            </section>
            <section className="container mx-auto px-6 mb-24">
                <div className="max-w-5xl mx-auto grid md:grid-cols-2 rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-sm">
                    <img src="/assets/images/offer-retreat.jpg" alt="The Lakehouse Retreat" className="w-full h-full min-h-[280px] object-cover" />
                    <div className="p-8 md:p-10">
                        <div className="flex items-center gap-2 text-primary uppercase tracking-wider text-sm font-bold mb-3"><Mountain size={16} /> Utah</div>
                        <h2 className="text-3xl font-bold text-navy font-heading mb-3">The Lakehouse Retreat</h2>
                        <p className="text-text-secondary leading-relaxed mb-6">Three days at a Utah lakehouse with your leadership team, led by Matthew and Dan Cox. You leave with a working plan, not a binder that sits on a shelf.</p>
                        <ul className="space-y-3 mb-8">
                            {GET.map((g) => (
                                <li key={g} className="flex gap-3 text-sm text-text-secondary"><Check className="w-5 h-5 text-accent shrink-0" />{g}</li>
                            ))}
                        </ul>
                        <Button size="lg" onClick={() => (window.location.href = '/booking')}>Talk to us about a retreat</Button>
                    </div>
                </div>
            </section>
        </main>
        <Footer />
    </div>
);
