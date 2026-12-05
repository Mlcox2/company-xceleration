import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { TrustBar } from '../components/TrustBar';
import { PainPoints } from '../components/PainPoints';
import { Solution } from '../components/Solution';
import { Speaking } from '../components/Speaking';
import { Book } from '../components/Book';
import { Offers } from '../components/Offers';
import { Testimonials } from '../components/Testimonials';
import { Team } from '../components/Team';
import { FinalCTA } from '../components/FinalCTA';
import { Footer } from '../components/Footer';

export const Home = () => {
	return (
		<div className="bg-background min-h-screen text-text-primary selection:bg-primary/30">
			<Navbar />
			<main>
				<Hero />
				<TrustBar />
				<PainPoints />
				<Team leadsOnly />
				<Solution />
				<Speaking />
				<Book />
				<Offers />
				<Testimonials />
				<FinalCTA />
			</main>
			<Footer />
		</div>
	);
};
