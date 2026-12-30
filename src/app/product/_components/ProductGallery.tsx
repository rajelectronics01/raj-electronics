"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "../[slug]/page.module.css";

export default function ProductGallery({ images, name, discount }: { images: string[]; name: string; discount: number }) {
  const [active, setActive] = useState(0);

  if (images.length === 0) {
    return <div className={styles.mainImageCard}><p className={styles.noImage}>Photo coming soon. Call us to see this product.</p></div>;
  }

  return (
    <div>
      <div className={styles.mainImageCard}>
        {discount > 0 && <span className={styles.discountTag}>{discount}% off</span>}
        <Image
          src={images[active]}
          alt={images.length > 1 ? `${name}, photo ${active + 1} of ${images.length}` : name}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 520px"
          className={styles.mainImage}
        />
      </div>
      {images.length > 1 && (
        <div className={styles.thumbnails}>
          {images.map((img, i) => (
            <button
              key={img}
              type="button"
              className={`${styles.thumb} ${i === active ? styles.thumbActive : ""}`}
              onClick={() => setActive(i)}
              aria-label={`Show photo ${i + 1} of ${name}`}
              aria-pressed={i === active}
            >
              <Image src={img} alt="" width={64} height={64} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
