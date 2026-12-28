import { motion } from 'framer-motion';
import { ArrowRight, Mic } from 'lucide-react';
import { Button } from './Button';

const TOPICS = [
    'Why great systems stall on people',
    'Leading from the middle',
    'Making any operating system hold',
];

export const Speaking = () => (
    <section id="speaking" className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-6">
            <div className="bg-navy text-white rounded-3xl px-6 md:px-12 py-14 md:py-20">
            <div className="grid sm:grid-cols-2 gap-6 max-w-6xl mx-auto mb-12">
                {[
                    { src: '/assets/images/speaker-matthew.jpg', name: 'Matthew Cox', alt: 'Matthew Cox on the TEDx St. George stage' },
                    { src: '/assets/images/speaker-dan.jpg', name: 'Dan Cox', alt: 'Dan Cox speaking on the TEDx St. George stage' },
                ].map((p, i) => (
                    <motion.figure
                        key={p.name}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="relative rounded-2xl overflow-hidden border border-white/10 group"
                    >
                        <img src={p.src} alt={p.alt} loading="lazy" className="w-full aspect-[3/2] object-cover group-hover:scale-105 transition-transform duration-700" />
                        <figcaption className="absolute inset-x-0 bottom-0 px-5 py-4 bg-gradient-to-t from-black/80 to-transparent">
                            <span className="block font-bold text-lg">{p.name}</span>
                            <span className="block text-sm text-white/70">TEDx St. George</span>
                        </figcaption>
                    </motion.figure>
                ))}
            </div>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="max-w-3xl mx-auto text-center"
            >
                <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center mb-6 mx-auto">
                    <Mic size={24} />
                </div>
                <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6">
                    Book the brothers for your stage.
                </h2>
                <p className="text-xl text-white/80 mb-6 leading-relaxed">
                    Your audience will hear what happens to people when a new system rolls out, and what a leader can do about it. Matthew and Dan give keynotes and workshops for leadership teams, associations and healthcare conferences.
                </p>
                <p className="text-sm font-bold tracking-[0.15em] uppercase text-accent mb-8">
                    {TOPICS.join('  /  ')}
                </p>
                <Button size="lg" className="group" onClick={() => (window.location.href = '/speakers')}>
                    Book us to speak
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
            </motion.div>
            </div>
        </div>
    </section>
);
