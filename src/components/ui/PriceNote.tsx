import { PRICE_NOTE } from '@/lib/seo';

// Shown wherever a price appears. Inherits the surrounding text colour so it
// reads on both light and dark backgrounds.
export default function PriceNote({ className }: { className?: string }) {
    return (
        <p className={className} style={{ fontSize: '0.75rem', lineHeight: 1.4, opacity: 0.75, margin: '6px 0' }}>
            {PRICE_NOTE}
        </p>
    );
}
