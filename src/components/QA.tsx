type Item = { question: string; answer: string };

export const QA = ({ title, items }: { title: string; items: Item[] }) => (
    <section className="container mx-auto px-6 py-16">
        <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold font-heading text-navy mb-8">{title}</h2>
            <div className="space-y-6">
                {items.map((i) => (
                    <div key={i.question} className="border-b border-slate-200 pb-6">
                        <h3 className="text-lg font-bold text-navy mb-2">{i.question}</h3>
                        <p className="text-text-secondary leading-relaxed">{i.answer}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
);
