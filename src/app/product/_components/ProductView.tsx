import Link from "next/link";
import styles from "../[slug]/page.module.css";
import AddToCart from "@/components/product/AddToCart";
import ProductCard from "@/components/product/ProductCard";
import { ShieldCheckIcon, TruckIcon, AwardIcon, PhoneIcon, MapPinIcon } from "@/components/icons/Icons";
import { STORE, formatINR } from "@/lib/seo";
import { COMPARE_LABELS, displayName, getSpecs, type ProductDetails } from "@/lib/product-details";
import type { Product } from "@/types";
import ProductGallery from "./ProductGallery";
import StickyBuyBar from "./StickyBuyBar";
import PriceNote from '@/components/ui/PriceNote';

interface Props {
  product: Product;
  details: ProductDetails;
  similar: Product[];
}

// A server component on purpose: every spec, answer and comparison is in the
// HTML that search engines and AI assistants read, not hidden behind a tab.
export default function ProductView({ product, details: d, similar }: Props) {
  const checkoutHref = `/checkout/${product.id}`;
  const whatsappHref = `https://wa.me/${STORE.phone.replace("+", "")}?text=${encodeURIComponent(`Hi Raj Electronics, I want to know more about the ${d.name} (${formatINR(product.price)}).`)}`;
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${STORE.name}, ${STORE.streetAddress}, ${STORE.locality} ${STORE.postalCode}`)}`;
  const keySpecs = d.specs.filter((s) => !/^(Brand|Model|Category|Series|Type|Warranty)$/.test(s.label) && s.value.length <= 32).slice(0, 4);
  const warranty = d.specs.find((s) => s.label === "Warranty")?.value;

  // Only compare on rows that at least two of the products have a value for.
  const compared = [product, ...similar.slice(0, 3)].map((p) => ({ product: p, name: displayName(p), specs: getSpecs(p) }));
  const compareRows = (COMPARE_LABELS[d.categorySlug] ?? [])
    .map((label) => ({ label, values: compared.map((c) => c.specs.find((s) => s.label === label)?.value) }))
    .filter((row) => row.values.filter(Boolean).length >= 2);

  const sections = [
    { id: "overview", label: "Overview", show: d.highlights.length > 0 || Boolean(d.description) },
    { id: "specifications", label: "Specifications", show: true },
    { id: "buying-guide", label: "Buying guide", show: true },
    { id: "compare", label: "Compare", show: compared.length > 1 },
    { id: "faq", label: "Questions", show: true },
    { id: "store", label: "Visit us", show: true },
  ].filter((s) => s.show);
  const has = (id: string) => sections.some((s) => s.id === id);

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/category/${d.categorySlug}`}>{d.categoryLabel}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{d.name}</span>
        </nav>

        <div className={styles.hero}>
          <div className={styles.galleryCol}>
            <ProductGallery images={product.images ?? []} name={d.name} discount={d.discount} />
          </div>

          <div className={styles.info}>
            <p className={styles.brandLine}>
              {product.brand}
              {d.model && <span>Model {d.model}</span>}
            </p>
            <h1 className={styles.title}>{d.name}</h1>
            <p className={styles.summary}>{d.summary}</p>

            {keySpecs.length > 0 && (
              <dl className={styles.keySpecs}>
                {keySpecs.map((s) => (
                  <div key={s.label}>
                    <dt>{s.label}</dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div className={styles.priceCard}>
              <div className={styles.priceRow}>
                <span className={styles.currentPrice}>{formatINR(product.price)}</span>
                {d.discount > 0 && (
                  <>
                    <span className={styles.mrp}>MRP <s>{formatINR(product.originalPrice!)}</s></span>
                    <span className={styles.saving}>Save {formatINR(product.originalPrice! - product.price)}</span>
                  </>
                )}
              </div>
              <p className={styles.priceNote}>
                Inclusive of all taxes.{" "}
                <strong className={d.inStock ? styles.inStock : styles.outOfStock}>
                  {d.inStock ? "In stock" : "Out of stock, call us for the next arrival"}
                </strong>
              </p>
              <PriceNote />

              {d.inStock && (
                <div className={styles.actionRow}>
                  <Link href={checkoutHref} className={styles.buyNowBtn}>Buy now</Link>
                  <AddToCart product={product} className={styles.addToCartBtn} />
                </div>
              )}
              <div className={styles.contactRow}>
                <a href={`tel:${STORE.phone}`}><PhoneIcon width={16} height={16} /> {STORE.phoneDisplay}</a>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
                <Link href="/bulk-orders">Buying several? Get a bulk price</Link>
              </div>
            </div>

            <ul className={styles.assurances}>
              <li>
                <TruckIcon width={20} height={20} />
                <span><strong>Hyderabad delivery</strong>{d.categorySlug === "air-conditioners" ? "Installation arranged too" : "Secunderabad and all major areas"}</span>
              </li>
              <li>
                <ShieldCheckIcon width={20} height={20} />
                <span><strong>Brand warranty</strong>{warranty && warranty.length <= 36 ? warranty : "GST invoice with every order"}</span>
              </li>
              <li>
                <AwardIcon width={20} height={20} />
                <span><strong>{d.authorized ? `Authorized ${product.brand} dealer` : "Trusted local store"}</strong>On RP Road since {STORE.foundingYear}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <nav className={styles.sectionNav} aria-label="On this page">
        <div className={styles.container}>
          {sections.map((s) => <a key={s.id} href={`#${s.id}`}>{s.label}</a>)}
        </div>
      </nav>

      <div className={styles.container}>
        {has("overview") && (
          <section id="overview" className={styles.section}>
            <h2>What you get with this {product.brand}</h2>
            {d.description && <p className={styles.lead}>{d.description}</p>}
            <div className={d.bestFor.length > 0 ? styles.overview : undefined}>
              <dl className={styles.highlights}>
                {d.highlights.map((h) => (
                  <div key={h.title}>
                    <dt>{h.title}</dt>
                    {h.text && <dd>{h.text}</dd>}
                  </div>
                ))}
              </dl>
              {d.bestFor.length > 0 && (
                <aside className={styles.bestFor}>
                  <h3>Best for</h3>
                  <ul>{d.bestFor.map((b) => <li key={b}>{b}</li>)}</ul>
                </aside>
              )}
            </div>
          </section>
        )}

        <section id="specifications" className={styles.section}>
          <h2>Specifications</h2>
          <table className={styles.specTable}>
            <caption className="sr-only">{d.name} specifications</caption>
            <tbody>
              {d.specs.map((s) => (
                <tr key={s.label}>
                  <th scope="row">{s.label}</th>
                  <td>{s.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={styles.footnote}>
            Brands sometimes update a model without changing its name. For any figure that matters to you, call {STORE.phoneDisplay} and we will read it from the box.
          </p>
        </section>

        <section id="buying-guide" className={styles.section}>
          <h2>{d.guide.title}</h2>
          <p className={styles.lead}>{d.guide.intro}</p>
          <dl className={styles.guide}>
            {d.guide.points.map((p) => (
              <div key={p.title}>
                <dt>{p.title}</dt>
                <dd>{p.text}</dd>
              </div>
            ))}
          </dl>
          {d.guide.link && <Link href={d.guide.link.href} className={styles.textLink}>{d.guide.link.label}</Link>}
        </section>

        {has("compare") && (
          <section id="compare" className={styles.section}>
            <h2>Compare with similar {d.categoryLabel.toLowerCase()}</h2>
            <div className={styles.tableScroll} tabIndex={0} role="region" aria-label="Product comparison">
              <table className={styles.compareTable}>
                <thead>
                  <tr>
                    <td />
                    {compared.map((c, i) => (
                      <th key={c.product.id} scope="col">
                        {i === 0
                          ? <><span className={styles.thisOne}>This product</span>{c.name}</>
                          : <Link href={`/product/${c.product.slug}`}>{c.name}</Link>}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Price</th>
                    {compared.map((c) => <td key={c.product.id}><strong>{formatINR(c.product.price)}</strong></td>)}
                  </tr>
                  {compareRows.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      {row.values.map((v, i) => <td key={compared[i].product.id}>{v ?? "Ask us"}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <section id="faq" className={styles.section}>
          <h2>Questions about the {d.name}</h2>
          <div className={styles.faq}>
            {d.faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="store" className={`${styles.section} ${styles.store}`}>
          <div>
            <h2>See it at our Secunderabad showroom</h2>
            <p>
              {STORE.name} is on Rashtrapati Road (RP Road) in Bhoiguda, Secunderabad. Come in to compare {d.categoryLabel === "Televisions" ? "TVs" : d.categoryLabel.toLowerCase()} side by side, or order here and we will deliver.
            </p>
            <p className={styles.areas}>We deliver to {STORE.areasServed.slice(8).join(", ")} and the rest of Hyderabad and Secunderabad.</p>
          </div>
          <address className={styles.address}>
            <span><MapPinIcon width={18} height={18} /> {STORE.streetAddress}, {STORE.locality}, {STORE.region} {STORE.postalCode}</span>
            <span>Open every day, 10:30 AM to 9:30 PM</span>
            <a href={`tel:${STORE.phone}`}>{STORE.phoneDisplay}</a>
            <a href={mapHref} target="_blank" rel="noopener noreferrer">Get directions</a>
          </address>
        </section>

        {similar.length > 0 && (
          <section className={styles.section}>
            <div className={styles.relatedHead}>
              <h2>More {d.categoryLabel.toLowerCase()} near this price</h2>
              <Link href={`/category/${d.categorySlug}`} className={styles.textLink}>View all</Link>
            </div>
            <PriceNote />
            <div className={styles.related}>
              {similar.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>

      {d.inStock && <StickyBuyBar name={d.name} price={formatINR(product.price)} href={checkoutHref} />}
    </div>
  );
}
