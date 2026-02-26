import { Helmet } from 'react-helmet-async';
import { useEffect, useState } from 'react';

interface SEOProps {
    title?: string;
    description?: string;
    keywords?: string;
    canonical?: string;
    ogImage?: string;
    pageType?: 'home' | 'blogList';
}

export function SEO({ title, description, keywords, canonical, ogImage, pageType }: SEOProps) {
    const [siteSettings, setSiteSettings] = useState<any>(null);

    useEffect(() => {
        fetch('http://localhost:3001/api/settings')
            .then(res => res.json())
            .then(data => setSiteSettings(data))
            .catch(err => {
                console.error("SEO Settings Fetch Error:", err);
                setSiteSettings({});
            });
    }, []);

    if (siteSettings === null) return null;

    const baseUrl: string = siteSettings.baseUrl || '';

    // pageType'a göre admin'den gelen özel başlık/açıklama/keywords
    const pageTitleFromSettings =
        pageType === 'blogList'
            ? siteSettings.blogPageTitle || siteSettings.siteTitle
            : siteSettings.siteTitle;

    const pageDescFromSettings =
        pageType === 'blogList'
            ? siteSettings.blogPageDescription || siteSettings.metaDescription
            : siteSettings.metaDescription;

    const pageKeywordsFromSettings =
        pageType === 'blogList'
            ? siteSettings.blogPageKeywords || siteSettings.keywords
            : siteSettings.keywords;

    const metaTitle = title || pageTitleFromSettings || 'NEXUS | Premium Casino Rehberi';
    const metaDesc = description || pageDescFromSettings || '';
    const metaKeywords = keywords || pageKeywordsFromSettings || '';
    const metaOGImage = ogImage || siteSettings.ogImage || siteSettings.logoUrl || '';
    const faviconUrl = siteSettings.faviconUrl || '';

    const resolvedCanonical =
        canonical ||
        (baseUrl && typeof window !== 'undefined'
            ? `${baseUrl}${window.location.pathname}${window.location.search}`
            : undefined);

    return (
        <Helmet>
            <title>{metaTitle}</title>
            {faviconUrl && <link rel="icon" href={`http://localhost:3001${faviconUrl}`} />}
            <meta name="description" content={metaDesc} />
            <meta name="keywords" content={metaKeywords} />
            {resolvedCanonical && <link rel="canonical" href={resolvedCanonical} />}

            {/* Open Graph / Facebook */}
            <meta property="og:type" content="website" />
            <meta property="og:title" content={metaTitle} />
            <meta property="og:description" content={metaDesc} />
            {metaOGImage && <meta property="og:image" content={metaOGImage.startsWith('http') ? metaOGImage : `http://localhost:3000${metaOGImage}`} />}

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={metaTitle} />
            <meta name="twitter:description" content={metaDesc} />
            {metaOGImage && <meta name="twitter:image" content={metaOGImage.startsWith('http') ? metaOGImage : `http://localhost:3000${metaOGImage}`} />}
        </Helmet>
    );
}
