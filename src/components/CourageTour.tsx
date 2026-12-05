import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { BookMockup } from './BookMockup';

const STEPS = [
    { n: '01', t: "When a company books us in a city, we visit local schools while we're there, at no charge." },
    { n: '02', t: 'We talk with kids about learning differently and thinking outside the box.' },
    { n: '03', t: "We give away copies of Matthew's first book, The Courage to Learn Differently." },
];


const FEATURED = { q: 'I feel that I am not alone.', a: 'Stella D.' };

const QUOTES = [
    { q: 'I learn a lot from this class. I hope you have another class soon.', a: 'Manuel V.' },
    { q: "Thank you for your wonderful presentation. Help me a lot about how to work with my feelings and my son's feelings. I believe my dreams and my son's dreams can be true.", a: 'Jenny A.' },
    { q: 'Excellent presentation. I hope we can get you to present in San Marino.', a: 'Valerie K.' },
    { q: 'Thank you. Benefitted from having my husband attend with me. Hearing about his experience and the information about parent\'s rights I did not know.', a: 'Diane R.' },
    { q: "Great job Matt and Kelly. I really like the changes you've made, and how the famous people with disabilities were scattered throughout, rather than the closing. I'm still a fan!", a: 'Robyn W.' },
    { q: 'More please! Thank you very much.', a: 'Grant R.' },
    { q: "I feel my eyes have been opened more about embracing what my child's needs are and how I can assist and understand more fully. Thank you! P.S. I especially enjoyed the parent collaboration component.", a: 'Debra K.' },
    { q: "It was right on. Thank you for bringing the children's point of view into focus for those who do not naturally see it.", a: 'Jason H.' },
    { q: 'Thank you. I learned that I am doing many things right, but still have years of work, love and hope ahead. Looking forward to the next one.', a: 'Sandy H.' },
    { q: 'It was a really nice meeting, it help me a lot to understand my son disability. It gave me hope for my son education.', a: 'Karina C.' },
    { q: 'It was very helpful and I feel that I am not alone.', a: 'Stella D.' },
    { q: 'Nice presentation! Very therapeutic! Good ideas!', a: 'Ian M.' },
];

export const CourageTour = () => {
    const [playing, setPlaying] = useState(false);
    return (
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
                            className="shrink-0 mr-2"
                            shadow={false}
                        />
                        <p className="text-base text-text-secondary leading-relaxed">
                            Matthew wrote <em>The Courage to Learn Differently</em> with Erica WalkingStick. The copies we give to students come from it.
                        </p>
                    </div>
                    <p className="text-lg text-text-secondary leading-relaxed">
                        A sponsor can cover the cost of the books and put their name on the visit. It costs little and the school remembers it.
                    </p>
                    <p className="mt-4 text-base text-text-secondary leading-relaxed">
                        We also help fund Christmas for local families when we can. It's just something we like to do.
                    </p>
                </motion.div>

                <motion.figure
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="rounded-3xl overflow-hidden shadow-xl border border-slate-200"
                >
                    {playing ? (
                        <iframe
                            src="https://www.youtube-nocookie.com/embed/o7q4RdmEbSU?autoplay=1&rel=0"
                            title="Matthew Cox TEDx talk"
                            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                            allowFullScreen
                            className="w-full aspect-video bg-black"
                        />
                    ) : (
                        <button
                            type="button"
                            onClick={() => setPlaying(true)}
                            aria-label="Play Matthew Cox's TEDx talk"
                            className="group relative block w-full aspect-video"
                        >
                            <img
                                src="/assets/images/speaker-matthew.jpg"
                                alt="Matthew Cox on the TEDx St. George stage"
                                loading="lazy"
                                className="w-full h-full object-cover object-[50%_28%]"
                            />
                            <span className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors" />
                            <span className="absolute inset-0 flex items-center justify-center">
                                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/95 text-primary shadow-xl group-hover:scale-105 transition-transform">
                                    <Play size={34} fill="currentColor" className="ml-1" />
                                </span>
                            </span>
                        </button>
                    )}
                </motion.figure>
            </div>

            <div className="max-w-4xl mx-auto mt-20 text-center">
                <p className="text-3xl md:text-5xl font-heading font-bold text-navy leading-tight">&ldquo;{FEATURED.q}&rdquo;</p>
                <p className="mt-4 text-sm font-bold uppercase tracking-widest text-accent-dark">{FEATURED.a}, parent</p>
            </div>

            <div className="max-w-6xl mx-auto mt-12 rounded-3xl bg-primary/5 border border-primary/10 px-6 py-12 md:px-12 md:py-14">
                <p className="text-xs font-bold tracking-[0.2em] uppercase text-accent-dark mb-3 text-center">From our workshops</p>
                <h3 className="text-2xl md:text-4xl font-bold font-heading text-navy text-center mb-10">What parents said after we presented.</h3>
                <div className="columns-1 md:columns-2 lg:columns-3 gap-5">
                    {QUOTES.map((x) => (
                        <figure key={x.a} className="break-inside-avoid bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-5">
                            <blockquote className="text-text-secondary leading-relaxed">&ldquo;{x.q}&rdquo;</blockquote>
                            <figcaption className="mt-4 text-sm font-bold text-navy">{x.a}</figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </div>
    </section>
);
};
