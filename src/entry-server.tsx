import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { assessmentResults } from './data/assessmentContent';

export const routes = [
    '/', '/elevate', '/booking', '/testimonials', '/team', '/speakers', '/resources', '/retreats',
    '/courses', '/masterminds', '/affiliates', '/blog', '/faq', '/book', '/privacy', '/feedback',
    '/assessment', '/assessment/result',
];

export const allRoutes = () => {
    const extra = Object.values(assessmentResults).flatMap((c: any) => Object.values(c).map((r: any) => r.url as string));
    return Array.from(new Set([...routes, ...extra]));
};

export function render(url: string) {
    const g = globalThis as any;
    g.__SEO__ = null;
    const html = renderToString(
        <StaticRouter location={url}>
            <AppRoutes />
        </StaticRouter>,
    );
    return { html, seo: g.__SEO__ as null | { title: string; description: string; path: string; image: string; noindex?: boolean; jsonLd: string } };
}
