import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './Button';
import { ArrowRight, Play, X } from 'lucide-react';

export const Hero = () => {
    const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

    const openVideo = () => setIsVideoModalOpen(true);
    const closeVideo = () => setIsVideoModalOpen(false);

    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background">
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

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative hidden lg:block group cursor-pointer"
                    onClick={openVideo}
                >
                    <div className="absolute -inset-4 bg-primary/20 rounded-2xl blur-3xl group-hover:bg-primary/30 transition-colors" />
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                        <img
                            src="/assets/images/tedx-stage.jpg"
                            alt="Dan Cox at the TEDx St. George stage"
                            className="w-full aspect-video object-cover transform group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                            <div className="w-20 h-20 bg-primary/90 rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm group-hover:scale-110 transition-transform">
                                <Play className="w-8 h-8 text-white ml-1" fill="currentColor" />
                            </div>
                        </div>
                        <div className="absolute bottom-0 inset-x-0 px-5 py-3 bg-gradient-to-t from-black/70 to-transparent text-white text-sm font-semibold">
                            Dan Cox at TEDx St. George
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Video Modal */}
            <AnimatePresence>
                {isVideoModalOpen && (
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
                                src="https://www.youtube-nocookie.com/embed/VB2zKRbt3Bk?autoplay=1&rel=0"
                                title="Dan Cox at TEDx St. George: Elevating Expertise"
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
