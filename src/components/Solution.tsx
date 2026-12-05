
import { motion } from 'framer-motion';
import { Button } from './Button';
import { Target, Users, Layout, ArrowRight } from 'lucide-react';

export const Solution = () => {
    const steps = [
        {
            title: "Clarify the Plan",
            desc: "We tighten vision and quarterly priorities with your leadership team, inside the system you already run or the one that fits you best. Bloom Growth OS, EOS, Scaling Up or your own, the plan has to be clear before anything else can hold.",
            icon: Target
        },
        {
            title: "Align the People",
            desc: "Leaders, managers and frontline teams hear the same plan in words they can use. Managers carry it to the floor and feel the pressure first, so they get the tools and the support first.",
            icon: Users
        },
        {
            title: "Install What Holds",
            desc: "A weekly rhythm and honest accountability that keep running when we're not in the room. We stay until they do.",
            icon: Layout
        }
    ];

    const quotes = [
        {
            label: "Where we started",
            text: "“Nights spent sitting in our truck in the parking lot, engine off, staring at the steering wheel in the dark.”"
        },
        {
            label: "What changed",
            text: "“The week we finally stopped skipping the meetings was the exact week the company caught itself before we had to intervene.”"
        }
    ];

    return (
        <section id="process" className="py-24 bg-background border-y border-slate-200">
            <div className="container mx-auto px-6">

                {/* Our Process Section */}
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-navy font-heading">
                            We ran it, scaled it and sold it. Now we help your system hold.
                        </h2>
                        <p className="text-xl text-text-secondary mb-4">
                            Run Bloom Growth OS, EOS, Scaling Up or a system of your own. They all hand leadership a plan. What decides whether it works is how your people absorb the change, and that part is usually left to chance.
                        </p>
                        <p className="text-lg text-text-secondary mb-8">
                            Between us we've run teams, state programs and private facilities, and we've exited. We grew a healthcare company to nearly two hundred people, then sold it. We built this for healthcare operators and growing companies, generally 10 to 250 employees and $2M to $50M in revenue.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button size="lg" className="group" onClick={() => window.location.href = '/assessment'}>
                                Take Free Assessment
                                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                            <Button variant="outline" size="lg" onClick={() => window.location.href = '/booking'}>
                                Book A Free Discovery Call
                            </Button>
                        </div>
                    </div>

                    <div className="space-y-6">
                        {steps.map((step, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.2 }}
                                className="flex items-start gap-6 p-6 rounded-xl bg-white border border-slate-200 hover:border-primary/30 transition-colors shadow-sm"
                            >
                                <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                                    <step.icon size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-2 text-navy">{step.title}</h3>
                                    <p className="text-text-secondary leading-relaxed">{step.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* From the book */}
                <div className="mt-20">
                    <p className="text-center text-sm font-semibold tracking-wide uppercase text-primary mb-8">
                        From the book The Hidden Operating System
                    </p>
                    <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                        {quotes.map((q, idx) => (
                            <motion.figure
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.15 }}
                                className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm"
                            >
                                <figcaption className="text-xs font-bold tracking-[0.2em] uppercase text-accent-dark mb-4">{q.label}</figcaption>
                                <blockquote className="text-xl md:text-2xl font-heading text-navy leading-snug">{q.text}</blockquote>
                            </motion.figure>
                        ))}
                    </div>
                    <div className="text-center mt-8">
                        <a href="/book" className="inline-flex items-center font-semibold text-primary hover:text-primary-dark group">
                            Read more about the book
                            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </div>
                </div>

            </div>
        </section>
    );
};
