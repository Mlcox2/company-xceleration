import { useEffect } from 'react';

const SITE = 'https://www.xcel.team';
const DEFAULT_IMAGE = `${SITE}/assets/images/brothers.jpg`;

type SeoProps = {
    title: string;
    description: string;
    path: string;
    image?: string;
    noindex?: boolean;
    jsonLd?: object | object[];
};

const setMeta = (attr: 'name' | 'property', key: string, value: string) => {
    let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
    if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
    }
    el.setAttribute('content', value);
};

export const Seo = ({ title, description, path, image = DEFAULT_IMAGE, noindex, jsonLd }: SeoProps) => {
    const url = `${SITE}${path}`;
    const ld = jsonLd ? JSON.stringify(jsonLd) : '';

    if (typeof document === 'undefined') {
        (globalThis as any).__SEO__ = { title, description, path, image, noindex, jsonLd: ld };
    }

    useEffect(() => {
        document.title = title;
        setMeta('name', 'description', description);
        setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
        setMeta('property', 'og:type', 'website');
        setMeta('property', 'og:site_name', 'Company Xceleration');
        setMeta('property', 'og:title', title);
        setMeta('property', 'og:description', description);
        setMeta('property', 'og:url', url);
        setMeta('property', 'og:image', image);
        setMeta('name', 'twitter:card', 'summary_large_image');
        setMeta('name', 'twitter:title', title);
        setMeta('name', 'twitter:description', description);
        setMeta('name', 'twitter:image', image);

        let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
        if (!link) {
            link = document.createElement('link');
            link.rel = 'canonical';
            document.head.appendChild(link);
        }
        link.href = url;

        let script: HTMLScriptElement | null = null;
        if (ld) {
            script = document.createElement('script');
            script.type = 'application/ld+json';
            script.setAttribute('data-seo', 'page');
            script.text = ld;
            document.head.appendChild(script);
        }
        return () => {
            if (script) script.remove();
        };
    }, [title, description, url, image, noindex, ld]);

    return null;
};

export const faqJsonLd = (items: { question: string; answer: string }[]) => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
        '@type': 'Question',
        name: i.question,
        acceptedAnswer: { '@type': 'Answer', text: i.answer.replace(/\n+/g, ' ').replace(/•/g, '').trim() },
    })),
});
