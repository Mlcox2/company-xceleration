import { motion } from 'framer-motion';
import { AlertCircle, Clock, Zap, Target } from 'lucide-react';

const LAYERS = [
    { label: 'Leaders see the plan', note: 'Clear, confident, aligned', width: 'w-full', tone: 'bg-accent' },
    { label: 'Managers carry it', note: 'Translating it on the fly', width: 'w-3/4', tone: 'bg-accent/70' },
    { label: 'The floor feels it', note: 'Guessing, then going back to habit', width: 'w-2/5', tone: 'bg-accent/40' },
];

export const PainPoints = () => {
    const pains = [
        {
            icon: Clock,
            title: "Leadership is clear. Everyone else is guessing.",
            desc: "The plan makes sense in the meeting and gets lost before Monday morning."
        },
        {
            icon: AlertCircle,
            title: "Managers are caught in the crossfire.",
            desc: "Pressure comes down from above and confusion comes up from below, and they absorb all of it."
        },
        {
            icon: Zap,
            title: "Everyone nods, and nothing changes.",
            desc: "Agreement in the room, the old habits two weeks later."
        },
        {
            icon: Target,
            title: "Scaling feels heavier than it should.",
            desc: "Growth exposes every gap in your people and your systems at once."
        }
    ];

    return (
        <section className="py-24 bg-navy relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="max-w-3xl mx-auto text-center mb-14">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 font-heading text-white">The plan looks great in the boardroom. Then it hits the floor.</h2>
                    <p className="text-xl text-slate-300">It’s not a work ethic problem. It’s what happens to people when a system rolls out.</p>
                </div>

                <div className="grid lg:grid-cols-5 gap-8 lg:gap-10 max-w-6xl mx-auto items-stretch">
                    {/* Where the message loses signal */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-2 rounded-2xl bg-gradient-to-b from-[#1d2b4d] to-navy-card border border-slate-600 p-8 flex flex-col justify-center"
                    >
                        <p className="text-xs font-bold tracking-[0.2em] uppercase text-accent mb-6">Where the plan loses signal</p>
                        <div className="space-y-6">
                            {LAYERS.map((l, i) => (
                                <div key={l.label}>
                                    <div className="flex items-baseline justify-between mb-2">
                                        <span className="font-bold text-white">{l.label}</span>
                                    </div>
                                    <motion.div
                                        initial={{ scaleX: 0 }}
                                        whileInView={{ scaleX: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.7, delay: 0.2 + i * 0.2 }}
                                        style={{ transformOrigin: 'left' }}
                                        className={`h-3 rounded-full ${l.width} ${l.tone}`}
                                    />
                                    <p className="text-sm text-slate-300 mt-2">{l.note}</p>
                                </div>
                            ))}
                        </div>
                        <p className="text-sm text-slate-400 mt-8 italic">An illustration of how it feels, not a measurement.</p>
                    </motion.div>

                    {/* The four problems */}
                    <div className="lg:col-span-3 grid sm:grid-cols-2 gap-6">
                        {pains.map((pain, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="relative p-6 rounded-2xl bg-navy-card border border-slate-700 hover:border-accent/50 transition-colors group overflow-hidden"
                            >
                                <span className="absolute -top-2 right-4 text-7xl font-bold font-heading text-white/5 select-none">0{idx + 1}</span>
                                <div className="w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 border border-accent/30">
                                    <pain.icon className="w-6 h-6 text-accent" />
                                </div>
                                <h3 className="text-lg font-bold mb-2 text-white">{pain.title}</h3>
                                <p className="text-slate-300 leading-relaxed">{pain.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
