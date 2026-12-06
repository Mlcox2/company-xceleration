import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { TrustBar } from '../components/TrustBar';
import { PainPoints } from '../components/PainPoints';
import { Solution } from '../components/Solution';
import { Brothers } from '../components/Brothers';
import { CourageTour } from '../components/CourageTour';
import { Watch } from '../components/Watch';
import { Speaking } from '../components/Speaking';
import { Book } from '../components/Book';
import { Offers } from '../components/Offers';
import { Testimonials } from '../components/Testimonials';
import { Team } from '../components/Team';
import { FinalCTA } from '../components/FinalCTA';
import { Footer } from '../components/Footer';
import { Seo } from '../components/Seo';

export const Home = () => {
	return (
		<div className="bg-background min-h-screen text-text-primary selection:bg-primary/30">
			<Seo path="/" title="Company Xceleration | Build a Business That Runs" description="Leadership and operating systems consulting from brothers Matthew and Dan Cox. Build a business that runs without depending on you. Free 30-minute discovery call." />
			<Navbar />
			<main>
				<Hero />
				<TrustBar />
				<PainPoints />
					<Brothers />
				<Team leadsOnly />
				<Solution />
				<Speaking />
				<CourageTour />
					<Watch />
				<Book />
				<Offers />
				<Testimonials />
				<FinalCTA />
			</main>
			<Footer />
		</div>
	);
};
