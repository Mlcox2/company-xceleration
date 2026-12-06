import { motion } from 'framer-motion';
import { Mountain, Check, CalendarDays, MapPin, Utensils, Users, ShieldCheck } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Seo, faqJsonLd } from '../components/Seo';
import { QA } from '../components/QA';
import { RETREAT_QA } from '../data/seoFaqs';
import { Button } from '../components/Button';

const GET = [
    'A leadership audit that shows where your team really stands',
    'Your annual plan, built with your team in the room',
    'Your seats and roles, clear and agreed',
    'Your meeting rhythm, set up and running',
];

const DETAILS = [
    { icon: CalendarDays, title: 'Three days', text: 'A weekend of daily sessions with your leadership team. Dates are being set. Book a call and you will hear first.' },
    { icon: MapPin, title: 'Sand Hollow Lake, Utah', text: 'A lakehouse in Southern Utah hosts each day of training. You arrange your own lodging nearby.' },
    { icon: Utensils, title: 'Fed while you work', text: 'One meal and snacks each day, so the team stays in the room.' },
    { icon: Users, title: 'Small on purpose', text: 'Four teams at most, 16 seats in all. Prefer to bring everyone? Take the whole retreat as a private buyout.' },
];

const STEPS = [
    ['Audit', 'We start with the human side of how your team actually runs.'],
    ['Work through it', 'Experiential sessions that move people past talk and into decisions.'],
    ['Build', 'You leave with your plan, your seats and your meeting rhythm built.'],
];

export const RetreatsPage = () => (
    <div className="bg-background min-h-screen text-text-primary font-body">
        <Seo
            path="/retreats"
            title="Utah Leadership Retreat | Three Days at Sand Hollow Lake"
            description="A three-day leadership retreat for teams at a lakehouse near Sand Hollow Lake, Utah. Four teams, 16 seats, hosted by Matthew and Dan Cox. Leave with a plan, not a binder."
            jsonLd={faqJsonLd(RETREAT_QA)}
        />
        <Navbar />
        <main>
            <section className="relative bg-navy text-white pt-36 pb-20 overflow-hidden">
                <img src="/assets/images/offer-retreat.jpg" alt="" className="absolute inset-0 w-full h-full object-cover opacity-25" />
                <div className="relative container mx-auto px-6 max-w-4xl text-center">
                    <p className="flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-widest text-accent mb-4"><Mountain size={16} /> The Lakehouse Retreat</p>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-bold font-heading leading-tight mb-6">
                        Leave with a plan, not a binder
                    </motion.h1>
                    <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
                        Three days at a Utah lakehouse with your leadership team, led by Matthew and Dan Cox.
                    </p>
                    <Button variant="inverse" size="lg" onClick={() => (window.location.href = '/booking')}>Book a call about the retreat</Button>
                </div>
            </section>

            <section className="container mx-auto px-6 py-20">
                <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
                    <div>
                        <h2 className="text-3xl font-bold text-navy font-heading mb-4">What your team walks out with</h2>
                        <p className="text-text-secondary leading-relaxed mb-6">
                            The retreat goes deep on leadership audits and <em>The Hidden Operating System</em>, the human behavior that quietly runs every organization, with plenty of hands-on work.
                        </p>
                        <ul className="space-y-4">
                            {GET.map((g) => (
                                <li key={g} className="flex gap-3 text-text-secondary"><Check className="w-5 h-5 text-accent shrink-0 mt-1" />{g}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="space-y-4">
                        {STEPS.map(([t, d], i) => (
                            <div key={t} className="flex gap-4 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
                                <span className="shrink-0 w-10 h-10 rounded-full bg-navy text-white font-bold flex items-center justify-center">{i + 1}</span>
                                <div>
                                    <p className="font-bold text-navy">{t}</p>
                                    <p className="text-sm text-text-secondary leading-relaxed">{d}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-white border-y border-slate-200 py-20">
                <div className="container mx-auto px-6 max-w-6xl">
                    <h2 className="text-3xl font-bold text-navy font-heading mb-10 text-center">The details</h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {DETAILS.map(({ icon: Icon, title, text }) => (
                            <div key={title} className="rounded-2xl bg-background border border-slate-200 p-6">
                                <div className="w-10 h-10 rounded-lg bg-navy text-white flex items-center justify-center mb-4"><Icon size={20} /></div>
                                <h3 className="font-bold text-navy mb-1">{title}</h3>
                                <p className="text-sm text-text-secondary leading-relaxed">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="container mx-auto px-6 py-20">
                <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 items-center">
                    <div className="rounded-3xl bg-navy text-white p-10">
                        <ShieldCheck className="w-10 h-10 text-accent mb-4" />
                        <h2 className="text-2xl font-bold font-heading mb-3">Our guarantee</h2>
                        <p className="text-white/85 leading-relaxed">If your team leaves without a working plan, your next quarter of coaching is free.</p>
                    </div>
                    <div>
                        <img src="/assets/images/brothers.jpg" alt="Matthew and Dan Cox" className="w-full h-64 object-cover rounded-3xl mb-5" />
                        <h3 className="text-xl font-bold text-navy mb-1">Hosted by Matthew and Dan Cox</h3>
                        <p className="text-text-secondary text-sm leading-relaxed">Two brothers who built a behavioral health company to 190 employees. They run the retreat themselves.</p>
                    </div>
                </div>
            </section>

            <QA title="Retreat questions" items={RETREAT_QA} />

            <section className="bg-navy text-white py-16 text-center">
                <div className="container mx-auto px-6 max-w-2xl">
                    <h2 className="text-3xl font-bold font-heading mb-4">Want a seat for your team?</h2>
                    <p className="text-white/80 mb-8">Book a free discovery call. We'll talk through your team, the dates and the right number of seats.</p>
                    <Button variant="inverse" size="lg" onClick={() => (window.location.href = '/booking')}>Book a Discovery Call</Button>
                </div>
            </section>
        </main>
        <Footer />
    </div>
);
