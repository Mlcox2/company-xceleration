export const Outcome = () => (
    <section className="py-24 bg-white border-y border-slate-200">
        <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center max-w-6xl mx-auto">
                <div>
                    <h2 className="text-3xl md:text-5xl font-bold font-heading text-navy mb-6">
                        Your managers make the calls. <span className="text-primary">You get your time back.</span>
                    </h2>
                    <p className="text-xl text-text-secondary leading-relaxed">
                        Your managers know which decisions are theirs. When they do come to you, they bring one problem, three solutions and a next step. You hear about the few things that need an owner, and the rest gets handled.
                    </p>
                </div>
                <img
                    src="/assets/images/offer-retreat.jpg"
                    alt="A small leadership group working through a session"
                    loading="lazy"
                    className="w-full rounded-2xl shadow-xl border border-slate-200 aspect-[2/1] object-cover"
                />
            </div>
        </div>
    </section>
);
