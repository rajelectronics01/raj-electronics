"use client";

import { useState, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { formatINR } from '@/lib/seo';
import styles from './HomeFinder.module.css';

export type FinderKind = 'ac' | 'tv' | 'cooler' | 'washer';

export interface FinderProduct {
    kind: FinderKind;
    size: number;
    slug: string;
    name: string;
    price: number;
    image?: string;
}

interface Advice {
    answer: string;
    why: string;
    fits: (size: number) => boolean;
}

const TV_SIZES = [32, 43, 55, 65, 75, 85];

const TOOLS: Record<FinderKind, {
    tab: string; question: string; unit: string; min: number; max: number; step: number; start: number;
    category: string; photo: string; tint: string; accent: string; advise: (value: number, sunny: boolean) => Advice;
}> = {
    ac: {
        tab: 'AC', question: 'How big is your room?', unit: 'sq ft', min: 80, max: 250, step: 10, start: 150, category: 'air-conditioners', photo: '/images/hero/ac-clean.png', tint: '#dfeafd', accent: '#1d4ed8',
        advise: (area, sunny) => {
            const sizes = [1, 1.5, 2];
            const base = area <= 120 ? 0 : area <= 180 ? 1 : 2;
            const ton = sizes[Math.min(base + (sunny ? 1 : 0), 2)];
            return {
                answer: `${ton} ton AC`,
                why: sunny && base === 2
                    ? 'A room this large with strong sun may need more than one AC. Call us and we will size it with you.'
                    : sunny ? 'One size up, because top floors and afternoon sun add a lot of heat.' : 'The usual size for a room like this in Hyderabad.',
                fits: (size) => size === ton,
            };
        },
    },
    tv: {
        tab: 'TV', question: 'How far will you sit?', unit: 'feet', min: 4, max: 11, step: 0.5, start: 6, category: 'televisions', photo: '/images/hero/tv-clean.png', tint: '#ebe6fc', accent: '#6d28d9',
        advise: (feet) => {
            const ideal = (feet * 12) / 1.25;
            const inches = TV_SIZES.reduce((best, s) => (Math.abs(s - ideal) < Math.abs(best - ideal) ? s : best));
            return { answer: `${inches} inch TV`, why: 'Big enough to feel immersive, without having to turn your head.', fits: (size) => size === inches };
        },
    },
    cooler: {
        tab: 'Air cooler', question: 'How big is your room?', unit: 'sq ft', min: 100, max: 650, step: 10, start: 300, category: 'air-coolers', photo: '/images/category/air-cooler-v3.png', tint: '#d8f1ec', accent: '#0f766e',
        advise: (area) => ({
            answer: area <= 130 ? 'Personal cooler' : `Desert cooler for ${area}+ sq ft`,
            why: 'Keep a window open while it runs. Coolers need fresh, dry air.',
            fits: (size) => (area <= 130 ? size >= area && size <= 200 : size >= area),
        }),
    },
    washer: {
        tab: 'Washing machine', question: 'How many people at home?', unit: 'people', min: 1, max: 8, step: 1, start: 4, category: 'washing-machines', photo: '/images/hero/washing-machine-clean.png', tint: '#fde6ec', accent: '#be185d',
        advise: (people) => {
            const [answer, low, high] = people <= 3 ? ['6 to 7.5 kg', 6, 7.5] as const : people <= 5 ? ['7 to 8 kg', 7, 8] as const : ['8 kg or more', 8, 99] as const;
            return { answer: `${answer} washing machine`, why: 'Go bigger if you wash blankets and curtains at home.', fits: (size) => size >= low && size <= high };
        },
    },
};

const KINDS = Object.keys(TOOLS) as FinderKind[];

export default function HomeFinderClient({ products }: { products: FinderProduct[] }) {
    const [kind, setKind] = useState<FinderKind>('ac');
    const [values, setValues] = useState(() => Object.fromEntries(KINDS.map((k) => [k, TOOLS[k].start])) as Record<FinderKind, number>);
    const [sunny, setSunny] = useState(false);

    const tool = TOOLS[kind];
    const value = values[kind];
    const advice = tool.advise(value, sunny);
    const matches = products.filter((p) => p.kind === kind && advice.fits(p.size)).slice(0, 3);
    const fill = ((value - tool.min) / (tool.max - tool.min)) * 100;

    return (
        <section className={styles.section} style={{ '--tint': tool.tint, '--accent-now': tool.accent } as CSSProperties}>
            <div className={styles.container}>
                <h2>What fits your home?</h2>
                <p className={styles.intro}>Pick an appliance, move the slider, and see the right size with models we have in stock.</p>

                <div className={styles.choices} role="group" aria-label="Appliance">
                    {KINDS.map((k) => (
                        <button key={k} type="button" aria-pressed={k === kind} onClick={() => setKind(k)}>
                            <span className={styles.choicePhoto}><Image src={TOOLS[k].photo} alt="" fill sizes="56px" /></span>
                            {TOOLS[k].tab}
                        </button>
                    ))}
                </div>

                <div className={styles.stage}>
                    <div className={styles.scene}>
                        {/* All four stay mounted so switching fades instead of flashing. */}
                        {KINDS.map((k) => (
                            <Image key={k} src={TOOLS[k].photo} alt="" fill sizes="(max-width: 900px) 100vw, 580px" className={k === kind ? styles.shown : styles.hidden} />
                        ))}
                    </div>

                    <div className={styles.panel}>
                        <label htmlFor="finder-range">{tool.question}</label>
                        <output htmlFor="finder-range"><b>{value}</b> {tool.unit === 'people' && value === 1 ? 'person' : tool.unit}</output>
                        <input
                            id="finder-range"
                            type="range"
                            min={tool.min}
                            max={tool.max}
                            step={tool.step}
                            value={value}
                            aria-valuetext={`${value} ${tool.unit}`}
                            style={{ background: `linear-gradient(to right, var(--accent-now) ${fill}%, var(--tint) ${fill}%)` }}
                            onChange={(e) => setValues({ ...values, [kind]: Number(e.target.value) })}
                        />
                        <div className={styles.ends} aria-hidden="true"><span>{tool.min}</span><span>{tool.max} {tool.unit}</span></div>
                        {kind === 'ac' && (
                            <label className={styles.check}>
                                <input type="checkbox" checked={sunny} onChange={(e) => setSunny(e.target.checked)} />
                                Top floor or strong afternoon sun
                            </label>
                        )}

                        <div className={styles.advice} aria-live="polite">
                            <span>You need</span>
                            <strong key={advice.answer}>{advice.answer}</strong>
                            <p>{advice.why}</p>
                        </div>
                    </div>
                </div>

                <div className={styles.results}>
                    {matches.map((p) => (
                        <Link key={p.slug} href={`/product/${p.slug}`} className={styles.match}>
                            <span className={styles.thumb}>{p.image && <Image src={p.image} alt="" fill sizes="110px" />}</span>
                            <span>
                                <span className={styles.matchName}>{p.name}</span>
                                <span className={styles.matchPrice}>{formatINR(p.price)}</span>
                            </span>
                        </Link>
                    ))}
                    {matches.length === 0 && (
                        <p className={styles.empty}>
                            This size is not listed online today. Call <a href="tel:+919290748866">+91 92907 48866</a> and we will check the showroom.
                        </p>
                    )}
                </div>
                <Link href={`/category/${tool.category}`} className={styles.all}>See every {tool.tab === 'AC' || tool.tab === 'TV' ? tool.tab : tool.tab.toLowerCase()}</Link>
            </div>
        </section>
    );
}
