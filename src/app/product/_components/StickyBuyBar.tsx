"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "../[slug]/page.module.css";

// Desktop only: on phones the site-wide MobileCTA already owns the bottom edge.
export default function StickyBuyBar({ name, price, href }: { name: string; price: string; href: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;
  return (
    <div className={styles.stickyBar}>
      <div className={`${styles.container} ${styles.stickyInner}`}>
        <span className={styles.stickyTitle}>{name}</span>
        <span className={styles.stickyPrice}>{price}</span>
        <Link href={href} className={styles.buyNowBtn}>Buy now</Link>
      </div>
    </div>
  );
}
