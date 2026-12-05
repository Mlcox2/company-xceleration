import { motion } from 'framer-motion';
import { BookMockup } from './BookMockup';

const STEPS = [
    { n: '01', t: "When a company books us in a city, we visit local schools while we're there, at no charge." },
    { n: '02', t: 'We talk with kids about learning differently and thinking outside the box.' },
    { n: '03', t: "We give away copies of Matthew's first book, The Courage to Learn Differently." },
];

export const CourageTour = () => (
    <section id="courage-tour" className="py-24 bg-white border-y border-slate-200">
        <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <p className="text-xs font-bold tracking-[0.2em] uppercase text-accent-dark mb-4">Giving back</p>
                    <h2 className="text-3xl md:text-5xl font-bold font-heading text-navy mb-8 leading-tight">
                        The Courage Tour. <span className="text-primary">We speak to the kids, too.</span>
                    </h2>
                    <ol className="divide-y divide-slate-200 border-y border-slate-200 mb-8">
                        {STEPS.map((s) => (
                            <li key={s.n} className="flex gap-5 py-5">
                                <span className="font-heading font-bold text-accent text-lg w-8 shrink-0">{s.n}</span>
                                <span className="text-lg text-text-secondary leading-relaxed">{s.t}</span>
                            </li>
                        ))}
                    </ol>
                    <div className="flex items-center gap-6 mb-8">
                        <BookMockup
                            cover="/assets/images/courage-cover.jpg"
                            spine="/assets/images/courage-spine.jpg"
                            alt="The Courage to Learn Differently by Matthew Cox and Erica WalkingStick"
                            ratio={1.295}
                            sizeClass="[--w:84px] md:[--w:96px]"
                            className="shrink-0 mr-2" shadow={false}
                        />
                        <p className="text-base text-text-secondary leading-relaxed">
                            Matthew wrote <em>The Courage to Learn Differently</em> with Erica WalkingStick. The copies we give to students come from it.
                        </p>
                    </div>
                    <p className="text-lg text-text-secondary leading-relaxed">
                        A sponsor can cover the cost of the books and put their name on the visit. It costs little and the school remembers it.
                    </p>
                </motion.div>

                <motion.figure
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="rounded-3xl overflow-hidden shadow-xl border border-slate-200"
                >
                    <img
                        src="/assets/images/speaker-matthew.jpg"
                        alt="Matthew Cox on the TEDx St. George stage"
                        loading="lazy"
                        className="w-full aspect-[4/3] object-cover"
                    />
                </motion.figure>
            </div>
        </div>
    </section>
);
