import { motion } from 'framer-motion';
import { ArrowRight, Mic, GraduationCap } from 'lucide-react';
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
            <div className="grid sm:grid-cols-2 gap-6 max-w-6xl mx-auto mb-14">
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
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-stretch max-w-6xl mx-auto">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col"
                >
                    <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center mb-6">
                        <Mic size={24} />
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6">
                        Book the brothers for your stage.
                    </h2>
                    <p className="text-xl text-white/80 mb-6 leading-relaxed">
                        Matthew and Dan Cox speak on what happens to people when a system rolls out. Dan took the idea to the TEDx stage. Keynotes and workshops for leadership teams, associations and healthcare conferences.
                    </p>
                    <ul className="space-y-3 mb-8">
                        {TOPICS.map((t) => (
                            <li key={t} className="flex items-start gap-3 text-lg text-white/90">
                                <span className="mt-2 w-2 h-2 rounded-full bg-accent shrink-0" />
                                {t}
                            </li>
                        ))}
                    </ul>
                    <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                        <Button size="lg" className="group" onClick={() => (window.location.href = '/speakers')}>
                            Book Us To Speak
                            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 }}
                    className="rounded-2xl bg-white/5 border border-white/15 p-8 md:p-10 flex flex-col"
                >
                    <div className="w-12 h-12 rounded-lg bg-accent/20 text-accent flex items-center justify-center mb-6">
                        <GraduationCap size={24} />
                    </div>
                    <p className="text-xs font-bold tracking-[0.2em] uppercase text-accent mb-3">Giving back</p>
                    <h3 className="text-2xl md:text-3xl font-bold font-heading mb-4">The Courage Tour</h3>
                    <p className="text-lg text-white/80 leading-relaxed mb-4">
                        When a company books us in a city, we also visit local schools while we're there, at no charge. We talk with kids about learning differently and thinking outside the box, and we give away copies of Matthew's first book, The Courage to Learn Differently.
                    </p>
                    <p className="text-lg text-white/80 leading-relaxed">
                        A sponsor can cover the cost of the books and put their name on the visit. It costs little and the school remembers it.
                    </p>
                </motion.div>

            </div>
            </div>
        </div>
    </section>
);
