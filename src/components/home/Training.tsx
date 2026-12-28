import { ArrowRight, Check } from 'lucide-react';

const TAKEAWAYS = ['A name on every piece of work', 'Practice taking over one real decision'];

export const Training = () => (
    <section id="training" className="py-16 md:py-24 bg-background scroll-mt-20">
        <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 max-w-6xl mx-auto rounded-3xl overflow-hidden bg-primary text-white shadow-xl">
                <img
                    src="/assets/images/training-room.jpg"
                    alt="Speaking to a full room at tables"
                    loading="lazy"
                    className="w-full h-full aspect-[4/3] lg:aspect-auto object-cover"
                />
                <div className="px-6 py-10 md:p-12 self-center">
                    <h2 className="text-3xl md:text-5xl font-bold font-heading mb-5">Stabilize in the Middle</h2>
                    <p className="text-xl text-white/90 leading-relaxed mb-8">
                        Two or three days that teach your managers which decisions are theirs, and how to make them.
                    </p>
                    <p className="font-bold text-lg mb-4">They leave with:</p>
                    <ul className="space-y-3 mb-8">
                        {TAKEAWAYS.map((t) => (
                            <li key={t} className="flex items-start gap-3 text-lg">
                                <span className="w-7 h-7 shrink-0 rounded-full bg-white text-primary flex items-center justify-center">
                                    <Check className="w-4 h-4" />
                                </span>
                                {t}
                            </li>
                        ))}
                    </ul>
                    <p className="text-white/90 leading-relaxed mb-8">It works for any company. Healthcare is what we know best.</p>
                    <a
                        href="/booking"
                        className="group inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white min-h-14 px-8 py-3 text-lg bg-white text-navy hover:bg-slate-100 shadow-lg"
                    >
                        Ask about the training
                        <ArrowRight className="ml-2 w-5 h-5 shrink-0 group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>
            </div>
        </div>
    </section>
);
