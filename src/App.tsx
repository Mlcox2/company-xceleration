
import { useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { trackPageView } from './lib/hubspot';
import { AnimatePresence } from 'framer-motion';
import { Home } from './pages/Home';
import { Elevate } from './pages/Elevate';
import { Booking } from './pages/Booking';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { TeamPage } from './pages/TeamPage';
import { SpeakersPage } from './pages/SpeakersPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ComingSoonPage } from './pages/ComingSoonPage';
import { RetreatsPage } from './pages/RetreatsPage';
import { FAQPage } from './pages/FAQPage';
import { BookPage } from './pages/BookPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { FeedbackPage } from './pages/FeedbackPage';
import { Assessment } from './pages/Assessment';
import { AssessmentResult } from './pages/AssessmentResult';
import { assessmentResults } from './data/assessmentContent';

function HubSpotRouteTracker() {
    const location = useLocation();
    const firstLoad = useRef(true);
    useEffect(() => {
        if (firstLoad.current) {
            firstLoad.current = false;
            return;
        }
        trackPageView(location.pathname + location.search);
    }, [location.pathname, location.search]);
    return null;
}

export function AppRoutes() {
    return (
            <AnimatePresence mode="wait">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/elevate" element={<Elevate />} />
                    <Route path="/1-page" element={<Elevate />} /> {/* Alias for the original URL just in case */}
                    <Route path="/booking" element={<Booking />} />
                    <Route path="/testimonials" element={<TestimonialsPage />} />
                    <Route path="/team" element={<TeamPage />} />
                    <Route path="/speakers" element={<SpeakersPage />} />
                    <Route path="/resources" element={<ResourcesPage />} />
                    <Route path="/retreats" element={<RetreatsPage />} />
                    <Route path="/courses" element={<ComingSoonPage title="Courses" blurb="Practical courses for leaders and teams. Join the list and we'll tell you the moment the first one opens." cta="Notify me" />} />
                    <Route path="/masterminds" element={<ComingSoonPage title="Masterminds" blurb="Small groups of leaders working on real problems together. Join the list to hear first." cta="Notify me" />} />
                    <Route path="/affiliates" element={<ComingSoonPage title="Affiliates" blurb="Partner with Company Xceleration and share what works. Join the list and we'll send you the details." cta="Tell me more" />} />
                    <Route path="/blog" element={<ComingSoonPage title="Blog" blurb="Short, practical posts on leading people through change. Join the list and we'll email you when the first one lands." cta="Notify me" />} />
                    <Route path="/faq" element={<FAQPage />} />
                    <Route path="/book" element={<BookPage />} />
                    <Route path="/privacy" element={<PrivacyPage />} />
                    <Route path="/feedback" element={<FeedbackPage />} />

                    {/* Assessment Routes */}
                    <Route path="/assessment" element={<Assessment />} />
                    <Route path="/assessment/result" element={<AssessmentResult />} />

                    {/* Dynamic Assessment Result Routes */}
                    {Object.values(assessmentResults).flatMap(categoryData =>
                        Object.values(categoryData).map((result: any) => (
                            <Route
                                key={result.url}
                                path={result.url}
                                element={<AssessmentResult />}
                            />
                        ))
                    )}
                </Routes>
            </AnimatePresence>
    )
}

function App() {
    return (
        <Router>
            <HubSpotRouteTracker />
            <AppRoutes />
        </Router>
    )
}

export default App;
