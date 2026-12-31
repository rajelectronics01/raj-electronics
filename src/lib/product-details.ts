// Turns a database product into everything its page shows: clean name, summary,
// specs, buying guide, FAQs and keywords.
//
// Curated copy comes from data/product-content.ts. A product with no entry there
// (for example one just added in the admin panel) gets the same sections built
// from its own listing, so no product page is ever half empty.

import { PRODUCT_CONTENT } from '@/data/product-content';
import { STORE, Faq, categorySlugFor, formatINR, plainText, PRICE_NOTE } from '@/lib/seo';
import type { Product } from '@/types';

export interface ProductDetails {
    name: string;
    model?: string;
    summary: string;
    /** Extra copy typed into the admin description box, if any. */
    description: string;
    bestFor: string[];
    highlights: { title: string; text: string }[];
    specs: { label: string; value: string }[];
    guide: Guide;
    faqs: Faq[];
    keywords: string[];
    categorySlug: string;
    categoryLabel: string;
    discount: number;
    inStock: boolean;
    authorized: boolean;
}

interface Guide {
    title: string;
    intro: string;
    points: { title: string; text: string }[];
    link?: { href: string; label: string };
}

type Specs = ProductDetails['specs'];

const CATEGORY_LABELS: Record<string, { plural: string; singular: string }> = {
    'air-conditioners': { plural: 'Air Conditioners', singular: 'AC' },
    'televisions': { plural: 'Televisions', singular: 'TV' },
    'refrigerators': { plural: 'Refrigerators', singular: 'refrigerator' },
    'washing-machines': { plural: 'Washing Machines', singular: 'washing machine' },
    'air-coolers': { plural: 'Air Coolers', singular: 'air cooler' },
    'water-dispensers': { plural: 'Water Dispensers', singular: 'water dispenser' },
    'chest-freezers': { plural: 'Chest Freezers', singular: 'chest freezer' },
    'home-appliances': { plural: 'Home Appliances', singular: 'appliance' },
};

const GUIDES: Record<string, Guide> = {
    'air-conditioners': {
        title: 'Choosing the right AC for a Hyderabad home',
        intro: 'Size matters more than any feature. An AC that is too small runs flat out all day and still leaves the room warm.',
        points: [
            { title: 'Match the tonnage to the room', text: '1 ton suits up to about 120 sq ft, 1.5 ton 120–180 sq ft, and 2 ton 180–250 sq ft. Go one size up for a top floor or strong afternoon sun.' },
            { title: 'Think about running hours', text: 'Above 6–8 hours a day, a 5 star model usually earns back its higher price. For lighter use, 3 star is good value.' },
            { title: 'Check your voltage', text: 'If your supply goes outside the AC’s stabilizer-free range, budget for a stabilizer.' },
            { title: 'Plan the outdoor unit', text: 'Keep it shaded, with open space around it, and as close to the indoor unit as you can. Extra copper pipe is normally charged separately.' },
        ],
        link: { href: '/blog/which-ton-ac-for-my-room', label: 'See the full AC size chart' },
    },
    'air-coolers': {
        title: 'Getting the best from an air cooler in Hyderabad',
        intro: 'Coolers work by evaporating water, so they are at their best in the dry heat of March to June.',
        points: [
            { title: 'Give it fresh air', text: 'Place the cooler at a window or door and leave another opening for air to leave. In a closed room it only adds humidity.' },
            { title: 'Pick the tank by hours of use', text: 'Up to 45 litres suits a bedroom. 65 litres and above suits living rooms and all-night use.' },
            { title: 'Deal with hard water', text: 'Drain the tank weekly and wipe off scale. Honeycomb pads usually last a few seasons if kept clean.' },
            { title: 'Know its limits', text: 'In the humid monsoon months, turn off the pump and use it as a fan, or choose an AC.' },
        ],
    },
    'televisions': {
        title: 'Choosing the right TV for your room',
        intro: 'Measure how far you sit from the screen before you compare features.',
        points: [
            { title: 'Size by distance', text: 'For 4K, sit about 1 to 1.5 times the screen size away. That is roughly 5–7 feet for 55 inches and 5.5–8 feet for 65 inches.' },
            { title: 'Pick the smart system', text: 'Google TV has the widest choice of apps. Tizen and Coolita are simpler, with the main streaming apps.' },
            { title: 'Count your devices', text: 'A set-top box, soundbar and console need three HDMI ports.' },
            { title: 'Protect it', text: 'If your area has voltage swings, add a TV stabilizer.' },
        ],
    },
    'refrigerators': {
        title: 'Choosing the right refrigerator',
        intro: 'Start with family size, then decide between direct cool and frost-free.',
        points: [
            { title: 'Capacity', text: '180–250 litres suits 1–2 people, 250–350 litres a family of 3–4, and 350 litres or more suits 5 and above.' },
            { title: 'Direct cool or frost-free', text: 'Direct cool costs less and uses less power, but needs defrosting. Frost-free takes care of that itself.' },
            { title: 'Measure first', text: 'Check the kitchen space and the doorways, and leave a gap behind and beside the fridge for air.' },
            { title: 'Compressor', text: 'An inverter compressor is quieter and usually more efficient than a fixed-speed one.' },
        ],
    },
    'washing-machines': {
        title: 'Choosing the right washing machine',
        intro: 'Family size, water supply and budget decide most of it.',
        points: [
            { title: 'Capacity', text: '6–7 kg suits 2–3 people, 7–8 kg a family of 4–5, and 8 kg or more suits bigger families or blankets.' },
            { title: 'Semi or fully automatic', text: 'Semi-automatic costs less and works when water is irregular. Fully automatic needs a steady tap but does everything itself.' },
            { title: 'Hard water', text: 'Borewell water leaves scale. Descale every month or two and look for a hard-water program.' },
            { title: 'Space and drainage', text: 'Check for a level floor, a drain and a power point near the machine.' },
        ],
    },
    'water-dispensers': {
        title: 'Before you buy a water dispenser',
        intro: 'A little planning makes a dispenser far more useful in a busy office or home.',
        points: [
            { title: 'Hot and cold needs', text: 'If your team makes tea or coffee, a hot tap saves running a kettle all day.' },
            { title: 'Placement', text: 'Keep it near a power point, out of direct sun, with space behind for air.' },
            { title: 'Hygiene', text: 'Wipe the taps often and clean the inner tank regularly.' },
        ],
    },
    'chest-freezers': {
        title: 'Before you buy a chest freezer',
        intro: 'Size it for your busiest day, not an average one.',
        points: [
            { title: 'Capacity', text: 'Work out your peak stock in litres and allow some spare room for air to move.' },
            { title: 'Mode', text: 'A convertible model can work as a freezer or a cooler as your stock changes.' },
            { title: 'Placement', text: 'Leave space around it and keep it away from ovens and direct sun.' },
        ],
    },
    'home-appliances': {
        title: 'Before you buy',
        intro: 'A few quick checks help you get the right product first time.',
        points: [
            { title: 'Check compatibility', text: 'Make sure the rating matches the appliance you will use it with. Our staff can confirm it from your model number.' },
            { title: 'Ask for a GST invoice', text: 'It is your proof of purchase for any warranty claim.' },
            { title: 'Register the warranty', text: 'If the brand asks for registration, do it soon after delivery.' },
        ],
    },
};

/* ── Fallback parsing for products without curated content ───────────────── */

// Leftovers from scraping other shops' pages, and SEO phrases pasted as features.
const JUNK = /croma|vijay sales|flipkart|amazon\.|online at best price|check product details|reviews & more|free shipping|unbeatable deals|shop now|price secunderabad|^(buy|best price) |📝|please refer|^(note|also|etc\.?)$/i;

function cleanFeatures(features: unknown): string[] {
    const list = Array.isArray(features) ? features : [];
    const seen = new Set<string>();
    return list
        // "Ports: 3 HDMI | 2 USB" is one spec; any other "a | b" is a list of features.
        .flatMap((f) => String(f).split('\n'))
        .flatMap((line) => splitPair(line.trim()) ? line.replace(/\s*\|\s*/g, ', ') : line.split(/\s*\|\s*/))
        .map((f) => plainText(f, 180).replace(/^[✅•\-–\s]+/, ''))
        .filter((f) => {
            const key = f.toLowerCase();
            // An unmatched bracket means a comma-split fragment of a longer title.
            const brokenBracket = f.split('(').length !== f.split(')').length;
            if (f.length < 4 || brokenBracket || JUNK.test(f) || seen.has(key)) return false;
            seen.add(key);
            return true;
        });
}

/** "Blue Star", "Bluestar" and "blue-star" should all match. */
const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

const splitPair = (feature: string) => feature.match(/^([A-Za-z][\w /&()+-]{1,28}?)\s*[:–]\s+(.+)$/);

function specsFromListing(name: string, features: string[]): Specs {
    const specs: Specs = [];
    const add = (label: string, value?: string) => {
        if (value && !specs.some((s) => s.label.toLowerCase() === label.toLowerCase())) specs.push({ label, value });
    };
    const find = (re: RegExp) => name.match(re)?.[1];
    const ton = find(/(\d(?:\.\d)?)\s*ton\b/i);
    const litres = find(/(\d{1,4})\s*(?:l|ltr|litres?|liters?)\b/i);
    const kg = find(/(\d{1,2}(?:\.\d)?)\s*kg\b/i);
    const inch = find(/(\d{2,3})\s*(?:-?\s*inch|")/i) ?? find(/\d{2,3}\s*cm\s*\((\d{2,3})\)/i);
    const star = find(/(\d)\s*star\b/i);
    add('Capacity', ton ? `${ton} ton` : litres ? `${litres} L` : kg ? `${kg} kg` : undefined);
    add('Screen size', inch && `${inch} inch`);
    add('Star rating', star && `${star} Star`);
    for (const f of features) {
        const pair = splitPair(f);
        if (pair && pair[2].length <= 90 && !/features|included|details/i.test(pair[1])) {
            add(/warranty/i.test(pair[1]) ? 'Warranty' : pair[1].trim(), pair[2].trim());
        }
    }
    return specs.slice(0, 18);
}

/** Cut an over-long marketplace title back to the part a person would say. */
const shortName = (raw: string) => {
    const name = plainText(raw, 300)
        .replace(/(\d{2,3}\s*cm)\s*\((\d{2,3})(?:\s*inch(?:es)?)?\)/i, '$1, $2 inch')
        .split(/\s[|–]\s|\s?\(|;/)[0]
        .replace(/\s+(with|for|and|in)(\s+\d+)?$/i, '')
        .replace(/[\s,–-]+$/, '');
    return plainText(name, 90);
};

/* ── FAQs built from the product's own data ──────────────────────────────── */

const spec = (specs: Specs, label: string) => specs.find((s) => s.label === label)?.value;

function categoryFaqs(slug: string, name: string, specs: Specs): Faq[] {
    const faqs: Faq[] = [];

    if (slug === 'air-conditioners') {
        const ton = parseFloat(spec(specs, 'Capacity') ?? '');
        const range = ton === 1 ? 'up to about 120 sq ft' : ton === 1.5 ? 'about 120–180 sq ft' : ton === 2 ? 'about 180–250 sq ft' : '';
        const listed = spec(specs, 'Recommended room');
        if (range || listed) {
            faqs.push({
                q: `What room size is the ${name} suitable for?`,
                a: `${listed ? `It is listed for rooms of ${listed.replace(/^Up/, 'up')}.` : `A ${ton} ton AC suits rooms of ${range}.`} In Hyderabad, go one size up if the room is on the top floor or gets direct afternoon sun.`,
            });
        }
        if (spec(specs, 'Star rating') && !spec(specs, 'Star rating')!.includes('2025')) {
            faqs.push({
                q: 'Has the star rating of this AC changed under the 2026 BEE rules?',
                a: 'BEE introduced a stricter star table for ACs on 1 January 2026, so the same model can carry a lower star rating on a newer label. Check the label on the unit, or ask us for its ISEER, which lets you compare efficiency across years.',
            });
        }
    }

    if (slug === 'air-coolers') {
        const room = spec(specs, 'Recommended room');
        if (room && /\d/.test(room)) {
            faqs.push({
                q: `What room size can the ${name} cool?`,
                a: `It is listed for rooms ${room.replace(/^Up/, 'up')}. Keep a window or door open so fresh, dry air can flow through, because coolers do not work well in a closed room.`,
            });
        }
        const watts = parseInt(spec(specs, 'Power') ?? '', 10);
        if (watts > 0) {
            faqs.push({
                q: `How much electricity does the ${name} use?`,
                a: `It is rated at ${watts} W, so 8 hours of use takes about ${((watts * 8) / 1000).toFixed(1)} units (kWh). Multiply that by the per-unit rate on your electricity bill to get the daily cost.`,
            });
        }
        faqs.push({
            q: 'Will this air cooler work in Hyderabad’s monsoon?',
            a: 'It will be less effective. Coolers need dry air, so they work best in Hyderabad from March to June. In humid weather, run it with the pump off as a fan, or use an AC.',
        });
    }

    if (slug === 'televisions') {
        const inches = parseInt(spec(specs, 'Screen size') ?? '', 10);
        if (inches > 0) {
            const is4k = /4k/i.test(spec(specs, 'Resolution') ?? name);
            const [min, max] = is4k ? [1, 1.5] : [1.5, 2.5];
            const feet = (k: number) => String(Math.round((inches * k) / 6) / 2);
            faqs.push({
                q: `How far should I sit from a ${inches} inch TV?`,
                a: `For this ${inches} inch ${is4k ? '4K ' : ''}TV, about ${feet(min)} to ${feet(max)} feet is comfortable. Sit closer for movies and further back for news and everyday viewing.`,
            });
        }
        const ports = spec(specs, 'Ports');
        if (ports) {
            faqs.push({ q: `How many HDMI and USB ports does the ${name} have?`, a: `Its listed connections are: ${ports}.` });
        }
        faqs.push({
            q: 'Can I see this TV working before I buy?',
            a: `Visit our showroom at ${STORE.streetAddress}, ${STORE.locality} to compare TVs on live display. Call ${STORE.phoneDisplay} first so we can confirm this model is on show.`,
        });
    }

    if (slug === 'refrigerators') {
        faqs.push({
            q: 'Does this refrigerator need a stabilizer?',
            a: 'It depends on your supply and the model’s voltage range, which is printed on its label. If your lights dim or flicker often, a stabilizer rated for refrigerators is a sensible precaution.',
        });
    }

    if (slug === 'washing-machines') {
        const kg = parseFloat(spec(specs, 'Capacity') ?? '');
        if (kg > 0) {
            const people = kg < 7 ? '2–3 people' : kg <= 8 ? 'a family of 4–5' : 'a family of 5 or more';
            faqs.push({
                q: `How many people is a ${kg} kg washing machine enough for?`,
                a: `${kg} kg is about right for ${people}. The capacity is the weight of dry clothes, and leaving a little space in the tub gives a better wash.`,
            });
        }
        if (/semi/i.test(spec(specs, 'Type') ?? name)) {
            faqs.push({
                q: 'What is the difference between semi-automatic and fully automatic?',
                a: 'In a semi-automatic machine you move clothes from the wash tub to the spin tub yourself. It costs less and works with irregular water supply. A fully automatic machine washes, rinses and spins in one tub without help.',
            });
        }
    }

    return faqs;
}

function buildFaqs(product: Product, d: Pick<ProductDetails, 'name' | 'specs' | 'categorySlug' | 'discount' | 'inStock' | 'authorized'>, curated: Faq[]): Faq[] {
    const { singular, plural } = CATEGORY_LABELS[d.categorySlug];
    const saving = d.discount > 0 ? `, which is ${d.discount}% below the MRP of ${formatINR(product.originalPrice!)}` : '';
    const warranty = spec(d.specs, 'Warranty');
    const address = `${STORE.streetAddress}, ${STORE.locality} ${STORE.postalCode}`;

    const faqs: Faq[] = [
        {
            q: `What is the price of the ${d.name} in Hyderabad?`,
            a: `The ${d.name} is ${formatINR(product.price)} at Raj Electronics, Secunderabad${saving}. The price includes GST. ${PRICE_NOTE} Call ${STORE.phoneDisplay}.`,
        },
        ...curated,
        ...categoryFaqs(d.categorySlug, d.name, d.specs),
        {
            q: `What warranty does the ${d.name} have?`,
            a: warranty
                ? `The listed warranty is: ${warranty}. The brand handles warranty service, so keep your GST invoice as proof of purchase.`
                : `It comes with the manufacturer’s warranty. The period can differ by model and part, so call ${STORE.phoneDisplay} and we will confirm the terms on the warranty card before you pay. Keep your GST invoice as proof of purchase.`,
        },
        {
            q: `Where can I buy the ${d.name} in Secunderabad?`,
            a: `${d.inStock ? 'You can buy it' : 'It is out of stock online right now, but you can ask about it'} at Raj Electronics, ${address}, on RP Road. We are open every day from 10:30 AM to 9:30 PM${d.authorized ? ` and are an authorized ${product.brand} dealer` : ''}.`,
        },
        {
            q: `Do you deliver this ${singular} in Hyderabad${d.categorySlug === 'air-conditioners' ? ' and install it' : ''}?`,
            a: `Yes. We deliver across Hyderabad and Secunderabad, including ${STORE.areasServed.slice(8, 13).join(', ')} and ${STORE.areasServed[17]}.${d.categorySlug === 'air-conditioners' ? ' We also arrange AC installation.' : ''} Call ${STORE.phoneDisplay} with your area for the delivery date.`,
        },
        {
            q: `Can I order ${plural === 'Home Appliances' ? 'this' : plural.toLowerCase()} in bulk with a GST invoice?`,
            a: `Yes. We supply offices, schools, hospitals and housing societies across Telangana with bulk pricing and GST invoices. Call ${STORE.phoneDisplay} with the quantity you need.`,
        },
    ];
    const seen = new Set<string>();
    return faqs.filter((f) => !seen.has(f.q) && seen.add(f.q));
}

/* ── Keywords ────────────────────────────────────────────────────────────── */

function buildKeywords(product: Product, name: string, model: string | undefined, slug: string, curated: string[]): string[] {
    const { singular } = CATEGORY_LABELS[slug];
    const brand = product.brand;
    // Admin keywords made from full marketplace titles are unusable; keep only real phrases.
    const saved = (product.seoKeywords ?? '').split(',').map((k) => k.trim()).filter((k) => k && k.length <= 80 && !/[|()]/.test(k));
    const all = [
        name, model && `${brand} ${model.replace(new RegExp(`^${brand}\\s*`, 'i'), '')}`,
        ...curated,
        `${name} price in Hyderabad`, `${name} price in Secunderabad`,
        ...curated.slice(0, 3).flatMap((k) => [`${k} Hyderabad`, `${k} Secunderabad`]),
        `${brand} ${singular} price in Hyderabad`, `buy ${brand} ${singular} in Secunderabad`,
        `${brand} dealer in Secunderabad`, `${singular} shop near me RP Road`, `bulk ${singular} supplier Hyderabad`,
        ...saved,
    ].filter((k): k is string => Boolean(k));
    const seen = new Set<string>();
    return all.filter((k) => !seen.has(k.toLowerCase()) && seen.add(k.toLowerCase()));
}

/* ── Public API ──────────────────────────────────────────────────────────── */

export function getDiscount(product: Pick<Product, 'price' | 'originalPrice'>) {
    return product.originalPrice && product.originalPrice > product.price
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;
}

/** Clean, human-length name for any product. */
export function displayName(product: Pick<Product, 'id' | 'name' | 'brand'>) {
    const curated = PRODUCT_CONTENT[product.id]?.name;
    if (curated) return curated;
    const name = shortName(product.name);
    return squash(name).includes(squash(product.brand)) ? name : `${product.brand} ${name}`;
}

export function getSpecs(product: Product): Specs {
    const curated = PRODUCT_CONTENT[product.id];
    const head: Specs = [{ label: 'Brand', value: product.brand }];
    if (curated) {
        if (curated.model) head.push({ label: 'Model', value: curated.model });
        return [...head, ...curated.specs.map(([label, value]) => ({ label, value }))];
    }
    const own = specsFromListing(product.name, cleanFeatures(product.features));
    return [...head, { label: 'Category', value: product.category }, ...own.filter((s) => !/^(brand|category)$/i.test(s.label))];
}

export function getProductDetails(product: Product): ProductDetails {
    const curated = PRODUCT_CONTENT[product.id];
    const matched = categorySlugFor(product.category);
    const categorySlug = CATEGORY_LABELS[matched] ? matched : 'home-appliances';
    const label = CATEGORY_LABELS[categorySlug];
    const name = displayName(product);
    const specs = getSpecs(product);
    const authorized = STORE.brands.some((b) => squash(b) === squash(product.brand));
    const base = { name, specs, categorySlug, discount: getDiscount(product), inStock: product.inStock !== false, authorized };

    const features = curated ? [] : cleanFeatures(product.features);
    const keyFacts = specs.filter((s) => !/^(brand|category|model)$/i.test(s.label)).slice(0, 3).map((s) => `${s.label.toLowerCase()}: ${s.value}`);

    return {
        ...base,
        model: curated?.model,
        summary: curated?.summary
            ?? `The ${name} is available at Raj Electronics, RP Road, Secunderabad${keyFacts.length ? `. Key details are ${keyFacts.join(', ')}` : ''}. See it at our showroom or order online for delivery across Hyderabad.`,
        description: plainText(product.description, 1500),
        bestFor: curated?.bestFor ?? [],
        highlights: curated
            ? curated.highlights.map(([title, text]) => ({ title, text }))
            : features.filter((f) => !specs.some((s) => f.startsWith(s.label))).slice(0, 8).map((f) => {
                const pair = splitPair(f);
                return pair ? { title: pair[1], text: pair[2] } : { title: f, text: '' };
            }),
        guide: GUIDES[categorySlug],
        faqs: buildFaqs(product, base, curated?.faqs ?? []),
        keywords: buildKeywords(product, name, curated?.model, categorySlug, curated?.keywords ?? []),
        categoryLabel: label.plural,
    };
}

/** Same-category products, nearest in price first, so the comparison is useful. */
export function pickSimilar(product: Product, candidates: Product[], limit: number): Product[] {
    const slug = categorySlugFor(product.category);
    return candidates
        .filter((p) => p.id !== product.id && p.inStock !== false && categorySlugFor(p.category) === slug)
        .sort((a, b) => Math.abs(a.price - product.price) - Math.abs(b.price - product.price))
        .slice(0, limit);
}

export const COMPARE_LABELS: Record<string, string[]> = {
    'air-conditioners': ['Capacity', 'Star rating', 'Convertible modes', 'Recommended room'],
    'air-coolers': ['Tank capacity', 'Air delivery', 'Recommended room', 'Power'],
    'televisions': ['Screen size', 'Resolution', 'Panel', 'Operating system', 'Sound'],
    'refrigerators': ['Capacity', 'Type', 'Star rating'],
    'washing-machines': ['Capacity', 'Type', 'Star rating'],
    'water-dispensers': ['Type', 'Water'],
    'chest-freezers': ['Capacity', 'Type'],
    'home-appliances': ['Type', 'Suitable TV size', 'Warranty'],
};
