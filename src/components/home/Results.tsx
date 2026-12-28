import { ArrowRight, Quote } from 'lucide-react';

const RESULTS = [
    {
        quote: 'Leadership engagement increased substantially and resulted in 100% retention. This allowed us to focus on service line expansion and market diversification, yielding a 30% increase in revenue in just 4 months.',
        author: 'Kyle D',
        role: 'CEO, Oceans Behavioral Hospital Permian Basin',
        note: 'Kyle is also on our team.',
    },
    {
        quote: 'Right seat, right fit helped us see things in a new perspective. We have developed a stronger team founded on trust and resiliency; and are achieving more!',
        author: 'Francisca S.',
        role: 'Sr. Manager of Facilities',
        note: '',
    },
];

export const Results = () => (
    <section className="py-24 bg-white border-y border-slate-200">
        <div className="container mx-auto px-6">
            <h2 className="text-3xl md:text-5xl font-bold font-heading text-navy text-center mb-14">What changed for other leaders</h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
                {RESULTS.map((r) => (
                    <figure key={r.author} className="relative bg-background border border-slate-200 shadow-sm p-8 md:p-10 rounded-2xl flex flex-col">
                        <Quote className="text-accent w-9 h-9 mb-5" />
                        <blockquote className="text-xl text-text-secondary leading-relaxed font-light italic mb-8">&ldquo;{r.quote}&rdquo;</blockquote>
                        <figcaption className="mt-auto">
                            <div className="font-bold text-navy text-lg">{r.author}</div>
                            <div className="text-primary">{r.role}</div>
                            {r.note && <div className="text-sm text-text-secondary mt-1">{r.note}</div>}
                        </figcaption>
                    </figure>
                ))}
            </div>
            <div className="text-center mt-10">
                <a href="/testimonials" className="inline-flex items-center font-semibold text-primary hover:text-primary-dark group py-2">
                    Read more client stories
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
            </div>
        </div>
    </section>
);
