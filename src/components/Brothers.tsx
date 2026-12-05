import { motion } from 'framer-motion';

export const Brothers = () => (
    <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
                <motion.figure
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200"
                >
                    <img
                        src="/assets/images/brothers.jpg"
                        alt="Matthew and Dan Cox"
                        loading="lazy"
                        className="w-full aspect-[3/2] object-cover"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 px-5 py-4 bg-gradient-to-t from-black/70 to-transparent text-white font-semibold">
                        Matthew &amp; Dan Cox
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
