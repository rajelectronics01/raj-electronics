import PriceNote from '@/components/ui/PriceNote';
import Link from 'next/link';
import Image from 'next/image';
import styles from './ShopByCategory.module.css';
import AutoScroller from '@/components/ui/AutoScroller';
import { getProducts } from '@/lib/products';
import { categorySlugFor, formatINR } from '@/lib/seo';
import type { Product } from '@/types';

const CATEGORIES = [
    { name: 'Air Conditioners', slug: 'air-conditioners', desc: 'Split and inverter ACs', image: 'hero/ac-clean.png', tint: '#e8f0fd' },
    { name: 'Smart TVs', slug: 'televisions', desc: '32 to 85 inch screens', image: 'hero/tv-clean.png', tint: '#fdeceb' },
    { name: 'Air Coolers', slug: 'air-coolers', desc: 'Personal and desert coolers', image: 'category/air-cooler-v3.png', tint: '#e4f4f1' },
    { name: 'Refrigerators', slug: 'refrigerators', desc: 'Single and double door', image: 'hero/fridge-clean.png', tint: '#edecfa' },
    { name: 'Washing Machines', slug: 'washing-machines', desc: 'Semi and fully automatic', image: 'hero/washing-machine-clean.png', tint: '#e3f2fa' },
    { name: 'Water Dispensers', slug: 'water-dispensers', desc: 'Hot, cold and normal', image: 'category/water-dispenser-v3.png', tint: '#faf0e2' },
    { name: 'Chest Freezers', slug: 'chest-freezers', desc: 'For shops and restaurants', image: 'category/chest-freezer-v3.png', tint: '#e2f3f6' },
    { name: 'Home Appliances', slug: 'home-appliances', desc: 'Stabilizers and essentials', image: 'category/appliances.jpg', tint: '#fbebf3' },
];

export default async function ShopByCategory() {
    let products: Product[] = [];
    try {
        products = await getProducts();
    } catch (err) {
        // The cards still work as links without their live prices.
        console.error('ShopByCategory: could not load prices:', err);
    }

    return (
        <section className={styles.section}>
            <h2 className={styles.title}>Shop by category</h2>
            <AutoScroller label="Product categories" speed={50}>
                {CATEGORIES.map((cat) => {
                    const prices = products
                        .filter((p) => p.inStock !== false && p.price > 0 && categorySlugFor(p.category) === cat.slug)
                        .map((p) => p.price);
                    return (
                        <Link key={cat.slug} href={`/category/${cat.slug}`} className={styles.card} style={{ backgroundColor: cat.tint }}>
                            <span className={styles.photo}>
                                <Image src={`/images/${cat.image}`} alt="" fill sizes="280px" />
                            </span>
                            <span className={styles.content}>
                                <span className={styles.name}>{cat.name}</span>
                                <span className={styles.desc}>{cat.desc}</span>
                                <span className={styles.price}>
                                    {prices.length > 0 ? `From ${formatINR(Math.min(...prices))}` : 'Ask for models and prices'}
                                </span>
                            </span>
                        </Link>
                    );
                })}
            </AutoScroller>
            <div style={{ textAlign: 'center', padding: '0 16px' }}>
                <PriceNote />
            </div>
        </section>
    );
}
