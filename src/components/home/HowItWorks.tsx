import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, LayoutDashboard, Mountain, Phone, Settings, Users } from 'lucide-react';
import { Button } from '../Button';

const STEPS = [
    {
        icon: Phone,
        title: 'Step 1. Tell us what keeps coming back to you.',
        desc: 'It’s a free 30-minute call. We’ll ask which decisions land on your desk and whose they should be. If we’re not the right help, we’ll tell you.',
    },
    {
        icon: Users,
        title: 'Step 2. Train your managers.',
        desc: 'The managers who carry your plan go through Stabilize in the Middle, and they use it on the job the same day.',
    },
    {
        icon: LayoutDashboard,
        title: 'Step 3. Keep it from sliding back.',
        desc: 'Our team stays with you and your managers after the training: weekly meetings, quarterly priorities, and a simple scorecard. Use Bloom Growth OS, EOS, Scaling Up, or the system you already have.',
    },
];

const MORE = [
    { icon: Briefcase, title: 'An experienced executive, part time', desc: 'A COO or CEO who has done the job, without the full-time hire.' },
    { icon: Settings, title: 'AI and automation', desc: 'Once it’s clear who decides, your routine follow-up, scheduling and billing handoffs can run on their own. A person still approves anything that goes out in your name.' },
    { icon: Mountain, title: 'A leadership retreat', desc: 'Three days at a Utah lakehouse. You leave with your annual plan built.' },
];

const CallButton = () => (
    <Button size="lg" className="group" onClick={() => (window.location.href = '/booking')}>
        Book a free 30-minute call
        <ArrowRight className="ml-2 w-5 h-5 shrink-0 group-hover:translate-x-1 transition-transform" />
    </Button>
);

export const HowItWorks = () => (
    <section id="process" className="py-24 bg-background scroll-mt-16">
        <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
                <div>
                    <h2 className="text-3xl md:text-5xl font-bold font-heading mb-8 text-navy">Start with your managers.</h2>
                    <img
                        src="/assets/images/offer-implementation.jpg"
                        alt="Working through the plan on a flip chart"
                        loading="lazy"
                        className="w-full rounded-2xl shadow-lg border border-slate-200 aspect-[2/1] object-cover lg:mb-8"
                    />
                    <div className="hidden lg:block"><CallButton /></div>
                </div>

                <div className="space-y-6">
                    {STEPS.map((step, idx) => (
                        <motion.div
                            key={step.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="sm:flex items-start gap-6 p-6 rounded-xl bg-white border border-slate-200 hover:border-primary/30 transition-colors shadow-sm"
                        >
                            <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 mb-4 sm:mb-0">
                                <step.icon size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2 text-navy">{step.title}</h3>
                                <p className="text-text-secondary leading-relaxed">{step.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="lg:hidden -mt-4"><CallButton /></div>
            </div>

            <div className="max-w-6xl mx-auto mt-20">
                <h3 className="text-2xl md:text-3xl font-bold font-heading text-navy text-center mb-8">When you need more</h3>
                <div className="grid md:grid-cols-3 gap-6">
                    {MORE.map((m) => (
                        <div key={m.title} className="rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-primary/50 transition-colors p-7">
                            <div className="w-12 h-12 rounded-lg bg-accent/15 text-accent-dark flex items-center justify-center mb-5">
                                <m.icon size={24} />
                            </div>
                            <h4 className="text-xl font-bold mb-3 text-navy">{m.title}</h4>
                            <p className="text-text-secondary leading-relaxed">{m.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </section>
);
