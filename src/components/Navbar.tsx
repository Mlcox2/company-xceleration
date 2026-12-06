import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from './Button';

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const resourceLinks = [
        { name: 'Courses', href: '/courses' },
        { name: 'Masterminds', href: '/masterminds' },
        { name: 'Coaching', href: '/elevate' },
        { name: 'Retreats', href: '/retreats' },
        { name: 'Free Resources', href: '/resources' },
        { name: 'Affiliates', href: '/affiliates' },
        { name: 'Blog', href: '/blog' },
    ];

    const navLinks: { name: string; href: string; children?: { name: string; href: string }[] }[] = [
        { name: 'How We Help', href: '/#process' },
        { name: 'Team', href: '/team' },
        { name: 'Speakers', href: '/speakers' },
        { name: 'Resources', href: '/resources', children: resourceLinks },
        { name: 'Testimonials', href: '/testimonials' },
        { name: 'Elevate', href: '/elevate' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-navy/95 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.25)] py-3' : 'bg-navy shadow-lg py-4'}`}>
            <div className="container mx-auto px-6 flex items-center justify-between">
                <a href="/" className="flex items-center gap-2">
                    <img src="/assets/images/logo.png" alt="Company Xceleration" className="h-12 md:h-14 w-auto" />
                </a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) =>
                        link.children ? (
                            <div key={link.name} className="relative group">
                                <a href={link.href} className="text-white/80 hover:text-white font-medium transition-colors inline-flex items-center gap-1">
                                    {link.name}
                                    <ChevronDown size={16} className="transition-transform group-hover:rotate-180" />
                                </a>
                                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-4 hidden group-hover:block group-focus-within:block">
                                    <div className="min-w-[200px] rounded-xl bg-white shadow-xl border border-slate-200 py-2">
                                        {link.children.map((c) => (
                                            <a key={c.name} href={c.href} className="block px-5 py-2.5 text-sm font-semibold text-navy hover:bg-slate-100">
                                                {c.name}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <a key={link.name} href={link.href} className="text-white/80 hover:text-white font-medium transition-colors">
                                {link.name}
                            </a>
                        )
                    )}
                    <div className="flex items-center gap-4">
                        <Button size="sm" onClick={() => window.location.href = '/booking'}>Book Discovery Call</Button>
                        <Button size="sm" variant="inverse" onClick={() => window.location.href = '/faq'}>FAQ</Button>
                    </div>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-navy border-t border-white/10"
                    >
                        <div className="flex flex-col p-6 space-y-4">
                            {navLinks.map((link) => (
                                <div key={link.name}>
                                    <a href={link.href} className="text-white/80 hover:text-white font-medium py-2 block" onClick={() => setIsMobileMenuOpen(false)}>
                                        {link.name}
                                    </a>
                                    {link.children && (
                                        <div className="pl-4 border-l border-white/15 ml-1 mt-1 space-y-1">
                                            {link.children.map((c) => (
                                                <a key={c.name} href={c.href} className="text-white/60 hover:text-white text-sm py-1.5 block" onClick={() => setIsMobileMenuOpen(false)}>
                                                    {c.name}
                                                </a>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                            <Button fullWidth onClick={() => window.location.href = '/booking'}>Book Discovery Call</Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
