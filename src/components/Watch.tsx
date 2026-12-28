import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Headphones, ChevronLeft, ChevronRight } from 'lucide-react';

type Clip = { key: string; title: string; kicker: string; kind: 'file' | 'drive' | 'youtube'; src: string; flip?: boolean };

const CLIPS: Clip[] = [
    { key: 'communication', title: 'Communication is the key to culture and transparency in a business', kicker: 'Leadership lesson', kind: 'file', src: '/assets/media/communication.mp4' },
    { key: 'silence', title: "Silence Doesn't Mean Agreement", kicker: 'Leadership lesson', kind: 'file', src: '/assets/media/silence.mp4', flip: true },
    { key: 'trust', title: 'Lead with Trust: Creating Safe Spaces for Honest Dialogue', kicker: 'Leadership lesson', kind: 'drive', src: '1B5NtC_u3NZs-3YDeAwrLJmOvTCYOAP-7' },
    { key: 'feedback', title: 'Asking for Feedback: A Sign of a Strong Leader', kicker: 'Leadership lesson', kind: 'drive', src: '1b4IPmwx5jFMfpRqbN4weFnxWPFaGzDxh', flip: true },
    { key: 'adaptability', title: 'Mature Adaptability: Thriving During Times of Change', kicker: 'Leadership lesson', kind: 'youtube', src: 'Og4m0aiNn8w' },
    { key: 'founder', title: 'Founder Mindset: Why Structure Is an Act of Compassion', kicker: 'Leadership lesson', kind: 'file', src: '/assets/media/founder-mindset.mp4' },
];

const PREVIEW_MS = 4000;

const ClipCard = ({ clip, playing, onPlay }: { clip: Clip; playing: boolean; onPlay: () => void }) => {
    const [preview, setPreview] = useState(false);
    const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const canPreview = clip.kind !== 'drive';
    const stopPreview = () => {
        clearTimeout(timer.current);
        setPreview(false);
    };
    const startPreview = () => {
        if (!canPreview || playing) return;
        setPreview(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setPreview(false), PREVIEW_MS);
    };
    useEffect(() => () => clearTimeout(timer.current), []);
    useEffect(() => {
        if (playing) stopPreview();
    }, [playing]);
    return (
        <div onMouseEnter={startPreview} onMouseLeave={stopPreview} className="snap-center shrink-0 w-64 sm:w-72 rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm">
            <div className="relative aspect-[9/16] bg-navy">
                {playing ? (
                    clip.kind === 'file' ? (
                        <video src={clip.src} controls autoPlay playsInline className="absolute inset-0 w-full h-full object-contain bg-black" />
                    ) : (
                        <iframe
                            src={clip.kind === 'youtube' ? `https://www.youtube-nocookie.com/embed/${clip.src}?autoplay=1&rel=0` : `https://drive.google.com/file/d/${clip.src}/preview`}
                            title={clip.title}
                            allow="autoplay; encrypted-media; fullscreen"
                            allowFullScreen
                            className="absolute inset-0 w-full h-full"
                        />
                    )
                ) : (
                    <button type="button" onClick={onPlay} aria-label={`Play: ${clip.title}`} className={`absolute inset-0 w-full h-full group text-left ${clip.flip ? 'bg-gradient-to-tl' : 'bg-gradient-to-br'} from-navy via-navy to-primary p-6 flex flex-col`}>
                        <span className="text-xs font-bold tracking-[0.2em] uppercase text-accent">{clip.kicker}</span>
                        <span className="mt-4 text-2xl sm:text-3xl font-bold font-heading text-white leading-tight">{clip.title.split(':')[0]}</span>
                        {clip.title.includes(':') && <span className="mt-2 text-sm text-white/75 leading-snug">{clip.title.split(':').slice(1).join(':').trim()}</span>}
                        {preview && (
                            <span className="absolute inset-0 bg-black">
                                {clip.kind === 'file' ? (
                                    <video src={clip.src} autoPlay muted loop playsInline className="w-full h-full object-cover" />
                                ) : (
                                    <iframe
                                        src={`https://www.youtube-nocookie.com/embed/${clip.src}?autoplay=1&mute=1&controls=0&loop=1&playlist=${clip.src}&rel=0&playsinline=1`}
                                        title=""
                                        allow="autoplay; encrypted-media"
                                        className="w-full h-full pointer-events-none"
                                    />
                                )}
                            </span>
                        )}
                        <span className="relative mt-auto self-center w-16 h-16 rounded-full bg-white/95 text-navy flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                            <Play className="w-7 h-7 ml-1" fill="currentColor" />
                        </span>
                        <span className="mt-4 self-center text-xs font-semibold tracking-widest uppercase text-white/60">Company Xceleration</span>
                    </button>
                )}
            </div>
        </div>
    );
};

const Carousel = () => {
    const ref = useRef<HTMLDivElement>(null);
    const [activeKey, setActiveKey] = useState<string | null>(null);
    const move = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * 300, behavior: 'smooth' });
    const arrow = 'absolute top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white/95 text-navy border border-slate-200 shadow-lg flex items-center justify-center hover:bg-primary hover:text-white transition-colors';
    return (
        <div className="relative max-w-5xl mx-auto">
            <button type="button" aria-label="Previous video" onClick={() => move(-1)} className={`${arrow} left-1 md:-left-5`}>
                <ChevronLeft size={22} />
            </button>
            <button type="button" aria-label="Next video" onClick={() => move(1)} className={`${arrow} right-1 md:-right-5`}>
                <ChevronRight size={22} />
            </button>
            <div ref={ref} className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {CLIPS.map((c) => (
                    <ClipCard key={c.key} clip={c} playing={activeKey === c.key} onPlay={() => setActiveKey(c.key)} />
                ))}
            </div>
        </div>
    );
};

export const Watch = () => (
    <section id="watch" className="py-24 bg-background">
        <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center mb-14">
                <h2 className="text-3xl md:text-5xl font-bold font-heading text-navy mb-6">Short talks for you and your managers</h2>
                <p className="text-xl text-text-secondary">Plain talk about trust, feedback and change. Watch one before your next team meeting.</p>
            </div>

            <Carousel />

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
