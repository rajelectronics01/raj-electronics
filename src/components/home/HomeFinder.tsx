import { getProducts } from '@/lib/products';
import { displayName, getSpecs } from '@/lib/product-details';
import { categorySlugFor } from '@/lib/seo';
import HomeFinderClient, { type FinderKind, type FinderProduct } from './HomeFinderClient';

// Which spec tells us the size of a product in each category.
const SIZE_SPEC: Record<string, { kind: FinderKind; label: string }> = {
    'air-conditioners': { kind: 'ac', label: 'Capacity' },
    'televisions': { kind: 'tv', label: 'Screen size' },
    'air-coolers': { kind: 'cooler', label: 'Recommended room' },
    'washing-machines': { kind: 'washer', label: 'Capacity' },
};

export default async function HomeFinder() {
    let items: FinderProduct[] = [];
    try {
        items = (await getProducts()).flatMap((p) => {
            const rule = SIZE_SPEC[categorySlugFor(p.category)];
            const size = rule && parseFloat(getSpecs(p).find((s) => s.label === rule.label)?.value.replace(/^[^\d]*/, '') ?? '');
            if (!rule || !size || p.inStock === false) return [];
            return [{ kind: rule.kind, size, slug: p.slug, name: displayName(p), price: p.price, image: p.images?.[0] }];
        });
    } catch (err) {
        // The advice does not need the catalogue, only the suggestions do.
        console.error('HomeFinder: could not load products:', err);
    }
    return <HomeFinderClient products={items.sort((a, b) => a.price - b.price)} />;
}
