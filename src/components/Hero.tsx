import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './Button';
import { ArrowRight, Play, X } from 'lucide-react';

const HERO_VIDEOS = [
    { id: 'VB2zKRbt3Bk', poster: '/assets/images/tedx-stage.jpg', alt: 'Dan Cox at the TEDx St. George stage', caption: 'Dan Cox at TEDx St. George', sub: '', title: 'Dan Cox at TEDx St. George: Elevating Expertise' },
    { id: '3w3L6m6tDF8', poster: 'https://i.ytimg.com/vi/3w3L6m6tDF8/hqdefault.jpg', alt: "Matthew Cox interview with Kevin Harrington", caption: "Matthew's interview with Kevin Harrington", sub: 'Original Shark Tank investor and infomercial pioneer', title: "Matthew's interview with Kevin Harrington" },
];

export const Hero = () => {
    const [activeVideo, setActiveVideo] = useState<(typeof HERO_VIDEOS)[number] | null>(null);

    const closeVideo = () => setActiveVideo(null);

    return (
        <section className="relative min-h-screen flex items-center pt-28 overflow-hidden bg-background">
            <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6">
                        <span className="font-semibold text-sm tracking-wide uppercase">Operational Freedom & Scale</span>
                    </div>

                    <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6 text-navy font-heading">
                        Your Business Runs on a <span className="text-primary">Hidden Operating System</span>. Most Leaders Never See It.
                    </h1>

                    <p className="text-xl text-text-secondary mb-8 leading-relaxed max-w-lg font-body">
                        Led by operators who’ve built, scaled and sold real companies, Company Xceleration helps leaders make any operating system hold, from the boardroom to the floor. Free 30-minute consult. No pressure. Just clarity.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <Button size="lg" className="group" onClick={() => window.location.href = '/assessment'}>
                            Take Free Assessment
                            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Button>
                        <Button variant="secondary" size="lg" onClick={() => window.location.href = '/booking'}>
                            Book A Free Discovery Call
                        </Button>
                    </div>

                    <figure className="mt-10 max-w-md border-l-4 border-accent pl-4">
                        <blockquote className="text-text-secondary italic">
                            &ldquo;We went from meeting around 15-20% of our total quarterly goals to over 80%.&rdquo;
                        </blockquote>
                        <figcaption className="text-sm font-semibold text-navy mt-1">Annika R, NAMI Southern Nevada</figcaption>
                    </figure>
                </motion.div>

                <div className="flex flex-col gap-8">
                    {HERO_VIDEOS.map((v, i) => (
                        <motion.div
                            key={v.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 + i * 0.15 }}
                            className="relative group cursor-pointer"
                            onClick={() => setActiveVideo(v)}
                        >
                            <div className="absolute -inset-4 bg-primary/20 rounded-2xl blur-3xl group-hover:bg-primary/30 transition-colors" />
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                                <img
                                    src={v.poster}
                                    alt={v.alt}
                                    className="w-full aspect-video object-cover transform group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                                    <div className="w-20 h-20 bg-primary/90 rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm group-hover:scale-110 transition-transform">
                                        <Play className="w-8 h-8 text-white ml-1" fill="currentColor" />
                                    </div>
                                </div>
                                <div className="absolute bottom-0 inset-x-0 px-5 py-3 bg-gradient-to-t from-black/70 to-transparent text-white text-sm font-semibold">
                                    {v.caption}
                                    {v.sub && <span className="block text-xs font-normal text-white/80 mt-0.5">{v.sub}</span>}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Video Modal */}
            <AnimatePresence>
                {activeVideo && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4"
                        onClick={closeVideo}
                    >
                        <button
                            onClick={closeVideo}
                            className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
                        >
                            <X size={32} />
                        </button>
                        <div
                            className="w-full max-w-5xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl border border-white/10"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <iframe
                                key={activeVideo.id}
                                src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                                title={activeVideo.title}
                                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                                allowFullScreen
                                className="w-full h-full"
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};
