
export const TrustBar = () => {
    // We duplicate the logos to create a seamless infinite scroll
    const logos: { src?: string; name?: string }[] = [
        { src: "/assets/logos/logo-1.png" },
        { name: "Serving clients in psychiatric hospital settings" },
        { src: "/assets/logos/logo-2.png" },
        { name: "OptimaCare360" },
        { src: "/assets/logos/logo-3.png" },
        { name: "Tori Behavioral Health" },
        { src: "/assets/logos/logo-4.jpg" },
        { name: "Brightside Sober Living" },
        { name: "Pathfinder Signs & Marketing" },
        { name: "Trauma Treatment & Counseling" },
        { name: "Joyful Home Care" },
        { name: "Hunger Center" },
        { name: "Satori Behavioral Health" },
        { name: "HTS" },
    ];

    const carouselLogos = [...logos, ...logos, ...logos];

    return (
        <section className="bg-background pt-12 md:pt-16 pb-14 md:pb-16 relative z-20">
            <div className="container mx-auto px-6">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-md py-10 overflow-hidden">
            <div className="container mx-auto px-6 mb-8 text-center">
                <p className="text-base md:text-lg font-bold text-navy uppercase tracking-widest">
                    Trusted by Leading Organizations
                </p>
                <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#D4A72C]" />
            </div>

            <div className="relative overflow-hidden w-full">
                {/* Gradient Masks */}
                <div className="absolute top-0 left-0 w-20 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
                <div className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

                {/* Track */}
                <div className="flex w-max animate-scroll hover:[animation-play-state:paused] items-center">
                    {carouselLogos.map((item, idx) => (
                        <div key={idx} className="mx-8 md:mx-12 flex items-center justify-center">
                            {item.src ? (
                                <img
                                    src={item.src}
                                    alt="Client Logo"
                                    className="w-32 md:w-40 h-16 object-contain grayscale contrast-125 opacity-70 hover:opacity-100 transition-all duration-300 mix-blend-multiply"
                                />
                            ) : (
                                <span className="h-16 flex items-center whitespace-nowrap font-heading font-bold text-lg md:text-xl tracking-tight text-slate-500">
                                    {item.name}
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            </div>
            </div>
            </div>
        </section>
    );
};
