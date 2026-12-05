import { motion } from 'framer-motion';
import { Settings, Users, Mountain, ArrowRight } from 'lucide-react';

export const Offers = () => {
    // Add an `image` path (e.g. '/assets/images/offer-retreat.jpg') to any offer to swap its header for a photo.
    const offers: { icon: typeof Settings; title: string; desc: string; href: string; cta: string; image?: string }[] = [
        {
            icon: Settings,
            title: 'Operating System Implementation',
            desc: 'A 12-month engagement to install the full operating system with your leadership team: meeting rhythm, quarterly priorities, scorecards and real accountability. Bloom Growth OS, EOS, Scaling Up, or the system you already run.',
            href: '/booking',
            cta: 'Learn More',
            image: '/assets/images/offer-implementation.jpg',
        },
        {
            icon: Users,
            title: 'Leadership Team Coaching',
            desc: 'Ongoing coaching for founders and their managers, grounded in 20 years of building, scaling and exiting real companies. The system only works when the humans running it change how they lead.',
            href: '/booking',
            cta: 'Learn More',
            image: '/assets/images/offer-coaching.jpg',
        },
        {
            icon: Mountain,
            title: 'The Lakehouse Retreat',
            desc: 'Three days at a Utah lakehouse with your leadership team. You leave with your annual plan, your seats and your meeting rhythm built, not a binder that sits on a shelf.',
            href: '/booking',
            cta: 'Learn More',
            image: '/assets/images/offer-retreat.jpg',
        },
    ];

    return (
        <section id="offers" className="py-24 bg-background border-y border-slate-200">
            <div className="container mx-auto px-6">
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 font-heading text-navy">Three ways to work with us</h2>
                    <p className="text-xl text-text-secondary">Start where your business is. Every path begins with a free discovery call.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {offers.map((offer, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-primary/50 transition-colors group flex flex-col overflow-hidden"
                        >
                            {offer.image ? (
                                <img src={offer.image} alt={offer.title} loading="lazy" className="w-full h-48 object-cover object-top" />
                            ) : (
                                <div className="h-48 bg-gradient-to-br from-navy via-[#1d2b4d] to-primary/80 flex items-center justify-center relative overflow-hidden">
                                    <offer.icon className="w-20 h-20 text-white/90 group-hover:scale-110 transition-transform duration-500" strokeWidth={1.25} />
                                    <span className="absolute -bottom-6 -right-2 text-9xl font-bold font-heading text-white/5 select-none">0{idx + 1}</span>
                                </div>
                            )}
                            <div className="p-8 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold mb-3 text-navy">{offer.title}</h3>
                                <p className="text-text-secondary leading-relaxed mb-6 flex-grow">{offer.desc}</p>
                                <a
                                    href={offer.href}
                                    className="inline-flex items-center text-primary hover:text-primary-dark transition-colors font-semibold"
                                >
                                    {offer.cta} <ArrowRight className="ml-2 w-4 h-4 text-accent" />
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
