import { useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { TrustBar } from '../components/TrustBar';
import { Watch } from '../components/Watch';
import { Speaking } from '../components/Speaking';
import { Book } from '../components/Book';
import { Team } from '../components/Team';
import { HomeProblem } from '../components/home/HomeProblem';
import { Training } from '../components/home/Training';
import { Outcome } from '../components/home/Outcome';
import { HowItWorks } from '../components/home/HowItWorks';
import { Results } from '../components/home/Results';
import { HomeCourageTour } from '../components/home/HomeCourageTour';
import { FinalCTA } from '../components/FinalCTA';
import { Footer } from '../components/Footer';
import { Seo } from '../components/Seo';

// Off the homepage but kept in ../components: Brothers, Solution (book excerpts), Offers and Testimonials.
export const Home = () => {
	// Links like /#process from another page: scroll once the page has rendered.
	useEffect(() => {
		const id = window.location.hash.slice(1);
		if (id) document.getElementById(id)?.scrollIntoView();
	}, []);

	return (
		<div className="bg-background min-h-screen text-text-primary selection:bg-primary/30">
			<Seo path="/" title="Company Xceleration | Build a Business That Runs" description="Leadership and operating systems consulting from brothers Matthew and Dan Cox. Build a business that runs without you. Free 30-minute discovery call." />
			<Navbar />
			<main>
				<Hero />
				<TrustBar />
				<HomeProblem />
				<Training />
				<Outcome />
				<HowItWorks />
				<Results />
				<Team leadsOnly />
				<Book />
				<Watch />
				<Speaking />
				<HomeCourageTour />
				<FinalCTA />
			</main>
			<Footer />
		</div>
	);
};
