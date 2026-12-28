import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { BookMockup } from '../BookMockup';

// Short homepage version. The Speakers page keeps the full ../CourageTour with all the parent quotes.
export const HomeCourageTour = () => {
    const [playing, setPlaying] = useState(false);
    return (
        <section id="courage-tour" className="py-24 bg-white border-y border-slate-200">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                        <p className="text-xs font-bold tracking-[0.2em] uppercase text-accent-dark mb-4">Giving back</p>
                        <h2 className="text-3xl md:text-5xl font-bold font-heading text-navy mb-8 leading-tight">
                            The Courage Tour. <span className="text-primary">We speak to the kids, too.</span>
                        </h2>
                        <div className="sm:flex items-start gap-8">
                            <BookMockup
                                cover="/assets/images/courage-cover.jpg"
                                spine="/assets/images/courage-spine.jpg"
                                alt="The Courage to Learn Differently by Matthew Cox and Erica WalkingStick"
                                ratio={1.295}
                                sizeClass="[--w:96px]"
                                className="shrink-0 mb-6 sm:mb-0 ml-1"
                                shadow={false}
                            />
                            <p className="text-lg text-text-secondary leading-relaxed">
                                When you book us in your city, we visit local schools while we’re there, at no charge. We talk with kids about learning differently and give them copies of <em>The Courage to Learn Differently</em>, which Matthew wrote with Erica WalkingStick. Your company can sponsor the books and put its name on the visit.
                            </p>
                        </div>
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
                            <button type="button" onClick={() => setPlaying(true)} aria-label="Play Matthew Cox's TEDx talk" className="group relative block w-full aspect-video">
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
                    <p className="text-3xl md:text-5xl font-heading font-bold text-navy leading-tight">&ldquo;I feel that I am not alone.&rdquo;</p>
                    <p className="mt-4 text-sm font-bold uppercase tracking-widest text-accent-dark">Stella D., parent</p>
                </div>
            </div>
        </section>
    );
};
