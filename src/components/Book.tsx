import { motion } from 'framer-motion';
import { Button } from './Button';
import { ArrowRight } from 'lucide-react';
import { BookMockup } from './BookMockup';

export const Book = () => {
    return (
        <section id="book" className="py-24 bg-white border-y border-slate-200 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex justify-center"
                    >
                        <div className="relative">
                            <div className="absolute -inset-6 bg-primary/10 rounded-3xl blur-3xl" />
                            <BookMockup sizeClass="[--w:240px] md:[--w:288px]" />
                        </div>
                    </motion.div>

                    <div>
                        <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6">
                            <span className="font-semibold text-sm tracking-wide uppercase">The Book</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-navy font-heading">
                            The Hidden Operating System
                        </h2>
                        <p className="text-xl text-text-secondary mb-8 leading-relaxed">
                            Your business runs on a hidden operating system, and most leaders never see it. It’s how your people behave once your plan reaches them. Matthew and Dan Cox show you and your managers how to spot the habits holding your team back, and how to change them.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Button
                                size="lg"
                                className="group"
                                onClick={() => window.location.href = 'mailto:matthew@xcel.team?subject=Notify%20me%20when%20The%20Hidden%20Operating%20System%20launches'}
                            >
                                Get Launch Updates
                                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
