import { useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Seo } from '../components/Seo';

export const Booking = () => {
    useEffect(() => {
        const script = document.createElement('script');
        script.src = 'https://assets.calendly.com/assets/external/widget.js';
        script.async = true;
        document.body.appendChild(script);

        return () => {
            // Clean up to avoid duplicates if re-mounting
            if (document.body.contains(script)) {
                document.body.removeChild(script);
            }
        };
    }, []);

    return (
        <div className="bg-background min-h-screen text-text-primary selection:bg-primary/30">
            <Seo path="/booking" title="Book a Free Discovery Call | Company Xceleration" description="Book a free 30-minute discovery call with Company Xceleration to find where your business is stuck and what to fix first." />
            <Navbar />
            <main className="pt-32 pb-20 container mx-auto px-6">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl font-bold text-navy text-center mb-8 font-heading">Schedule Your Discovery Call</h1>
                    <div
                        className="calendly-inline-widget w-full rounded-lg overflow-hidden"
                        data-url="https://calendly.com/matthew-xcel/30min"
                        style={{ minWidth: '320px', height: '700px' }}
                    />
                </div>
            </main>
            <Footer />
        </div>
    );
};
