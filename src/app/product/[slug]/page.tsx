import { cache } from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getProductBySlug, getProductsByCategory } from '@/lib/products';
import { getProductDetails, pickSimilar } from '@/lib/product-details';
import {
    SITE_URL, STORE, STORE_ID, formatINR, absoluteUrl,
    breadcrumbJsonLd, faqJsonLd, jsonLdString,
} from '@/lib/seo';
import ProductView from '../_components/ProductView';

export const revalidate = 3600;

interface Props {
    params: Promise<{ slug: string }>;
}

// Shared by generateMetadata and the page, so each render queries once.
const loadProduct = cache(getProductBySlug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const product = await loadProduct(slug);

    if (!product) {
        return { title: 'Product Not Found | Raj Electronics Secunderabad' };
    }

    const d = getProductDetails(product);
    const price = formatINR(product.price);
    const title = `${d.name} Price in Hyderabad | Raj Electronics`;
    const description = `${d.name} at ${price}${d.discount > 0 ? ` (${d.discount}% off MRP)` : ''}, indicative price, confirm with store, from Raj Electronics, RP Road, Secunderabad. ${d.inStock ? 'In stock, with' : 'Call for availability.'} Hyderabad delivery and GST invoice. Call ${STORE.phoneDisplay}.`;
    const url = `${SITE_URL}/product/${slug}`;
    const image = product.images[0] ? absoluteUrl(product.images[0]) : undefined;

    return {
        title,
        description,
        keywords: d.keywords,
        openGraph: {
            title,
            description,
            url,
            siteName: STORE.name,
            images: image ? [{ url: image, alt: d.name }] : [],
            locale: 'en_IN',
            type: 'website',
        },
        twitter: { card: 'summary_large_image', title, description, images: image ? [image] : [] },
        alternates: { canonical: url },
    };
}

export default async function ProductPage({ params }: Props) {
    const { slug } = await params;
    const product = await loadProduct(slug);

    if (!product) {
        notFound();
    }

    const details = getProductDetails(product);
    const similar = pickSimilar(product, await getProductsByCategory(product.category), 4);
    const url = `${SITE_URL}/product/${product.slug}`;

    const jsonLd = [
        {
            '@context': 'https://schema.org',
            '@type': 'Product',
            '@id': `${url}#product`,
            name: details.name,
            url,
            image: (product.images || []).map(absoluteUrl),
            description: details.summary,
            sku: product.id,
            ...(details.model && { model: details.model }),
            category: details.categoryLabel,
            brand: { '@type': 'Brand', name: product.brand },
            additionalProperty: details.specs
                .filter((s) => s.label !== 'Brand' && s.label !== 'Model')
                .map((s) => ({ '@type': 'PropertyValue', name: s.label, value: s.value })),
            offers: {
                '@type': 'Offer',
                url,
                priceCurrency: 'INR',
                price: product.price,
                itemCondition: 'https://schema.org/NewCondition',
                availability: details.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
                areaServed: STORE.areasServed.map((name) => ({ '@type': 'Place', name })),
                seller: { '@type': 'ElectronicsStore', '@id': STORE_ID, name: STORE.name },
            },
        },
        breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: details.categoryLabel, path: `/category/${details.categorySlug}` },
            { name: details.name, path: `/product/${product.slug}` },
        ]),
        faqJsonLd(details.faqs),
    ];

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
            />
            <ProductView product={product} details={details} similar={similar} />
        </>
    );
}
