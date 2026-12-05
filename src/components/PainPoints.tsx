import { motion } from 'framer-motion';
import { AlertCircle, Clock, Zap, Target } from 'lucide-react';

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
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 font-heading text-white">The plan looks great in the boardroom. Then it hits the floor.</h2>
                    <p className="text-xl text-slate-300">It’s not a work ethic problem. It’s what happens to people when a system rolls out.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {pains.map((pain, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="p-8 rounded-2xl bg-navy-card border border-slate-700 hover:border-accent/50 transition-colors group"
                        >
                            <div className="w-14 h-14 rounded-xl bg-[#1d2b4d] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-slate-600">
                                <pain.icon className="w-7 h-7 text-accent" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white">{pain.title}</h3>
                            <p className="text-slate-300 leading-relaxed">{pain.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
