import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Headphones } from 'lucide-react';

const VIDEOS = [
    { id: 'communication', title: 'Communication', sub: 'Matthew Cox', ratio: 'aspect-[4/3]', className: 'sm:flex-1' },
    { id: 'silence', title: "Silence Doesn't Mean Agreement", sub: 'Dan Cox', ratio: 'aspect-[9/16]', className: 'sm:w-64 sm:shrink-0' },
];

const VideoCard = ({ id, title, sub, ratio, className, delay }: { id: string; title: string; sub: string; ratio: string; className: string; delay: number }) => {
    const [playing, setPlaying] = useState(false);
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay }}
            className={`rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm ${className}`}
        >
            <div className={`relative ${ratio} bg-black`}>
                {playing ? (
                    <video
                        src={`/assets/media/${id}.mp4`}
                        poster={`/assets/media/${id}.jpg`}
                        controls
                        autoPlay
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                ) : (
                    <button
                        type="button"
                        onClick={() => setPlaying(true)}
                        aria-label={`Play: ${title}`}
                        className="absolute inset-0 w-full h-full group"
                    >
                        <img src={`/assets/media/${id}.jpg`} alt="" loading="lazy" className="w-full h-full object-cover" />
                        <span className="absolute inset-0 bg-black/25 group-hover:bg-black/40 transition-colors" />
                        <span className="absolute inset-0 flex items-center justify-center">
                            <span className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                <Play className="w-7 h-7 text-white ml-1" fill="currentColor" />
                            </span>
                        </span>
                    </button>
                )}
            </div>
            <div className="p-5">
                <h3 className="font-bold text-navy text-lg leading-snug">{title}</h3>
                <p className="text-text-secondary text-sm mt-1">{sub}</p>
            </div>
        </motion.div>
    );
};

export const Watch = () => (
    <section id="watch" className="py-24 bg-white border-y border-slate-200">
        <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center mb-14">
                <h2 className="text-3xl md:text-5xl font-bold font-heading text-navy mb-6">Leadership in about a minute</h2>
                <p className="text-xl text-text-secondary">Short, plain talks on what keeps a team honest and a system working.</p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-start gap-6 max-w-4xl mx-auto">
                {VIDEOS.map((v, i) => (
                    <VideoCard key={v.id} {...v} delay={i * 0.1} />
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="max-w-4xl mx-auto mt-10 rounded-2xl bg-navy text-white p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-5"
            >
                <div className="flex items-center gap-4 md:w-2/5">
                    <span className="w-12 h-12 shrink-0 rounded-lg bg-white/10 flex items-center justify-center">
                        <Headphones size={22} />
                    </span>
                    <div>
                        <p className="text-xs font-bold tracking-[0.2em] uppercase text-accent mb-1">Listen</p>
                        <p className="font-bold leading-snug">The Invisible Force of Accountability in Business</p>
                    </div>
                </div>
                <audio controls preload="none" src="/assets/media/accountability.mp3" className="w-full md:w-3/5" />
            </motion.div>
        </div>
    </section>
);
