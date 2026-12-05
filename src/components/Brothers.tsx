import { motion } from 'framer-motion';

export const Brothers = () => (
    <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center max-w-6xl mx-auto rounded-3xl bg-primary/5 border border-primary/10 px-6 py-10 md:px-14 md:py-16">
                <motion.figure
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200 max-w-[280px] sm:max-w-xs mx-auto w-full"
                >
                    <img
                        src="/assets/images/brothers-pizza.jpg"
                        alt="Matthew and Dan Cox at a Chicago pizza place with Uncle Chotch"
                        loading="lazy"
                        className="w-full aspect-[1/1] object-cover object-[50%_35%]"
                    />
                    <figcaption className="px-5 py-4 bg-white text-text-secondary text-sm leading-snug">
                        <span className="font-semibold text-navy">Matthew &amp; Dan Cox.</span> On a business trip to Chicago, stopping for pizza and making a new friend in Uncle Chotch.
                    </figcaption>
                </motion.figure>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                >
                    <p className="text-xs font-bold tracking-[0.2em] uppercase text-primary mb-4">Who you'll work with</p>
                    <h2 className="text-3xl md:text-5xl font-bold font-heading text-navy mb-6">
                        Two brothers. Two strengths. One team in your corner.
                    </h2>
                    <p className="text-xl text-text-secondary leading-relaxed mb-6">
                        We have built, scaled and sold real companies, and we are the ones in the room with your leadership team.
                        No handoff to a junior consultant.
                    </p>
                    <p className="text-lg text-text-secondary leading-relaxed">
                        Two operators, one standard: a system only counts if it still holds on a Monday morning.
                    </p>
                </motion.div>
            </div>
        </div>
    </section>
);
