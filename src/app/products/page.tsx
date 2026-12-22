import type { Metadata } from "next";
import Link from "next/link";

import OrderTerms from "@/components/wholesale/OrderTerms";
import PhotoBand from "@/components/wholesale/PhotoBand";
import ProductCard from "@/components/wholesale/ProductCard";
import QuoteBand from "@/components/wholesale/QuoteBand";
import WholesaleHero from "@/components/wholesale/WholesaleHero";
import styles from "@/components/wholesale/Wholesale.module.css";
import { absoluteUrl, SOCIAL_IMAGE } from "@/config/site";

import { productCategories } from "./products-data";

const description =
    "Wholesale lunch boxes, croissants, holiday cookies, pastries, desserts, bread and house-roasted coffee from the WhatCoffee bakery factory in Santa Clara.";

export const metadata: Metadata = {
    title: "Wholesale Products",
    description,
    alternates: {
        canonical: absoluteUrl("/products"),
    },
    openGraph: {
        url: absoluteUrl("/products"),
        title: "Wholesale Products | WhatCoffee",
        description,
        images: [SOCIAL_IMAGE],
    },
};

export default function ProductsPage() {
    return (
        <div className={styles.page}>
            <WholesaleHero
                eyebrow="Wholesale products"
                title="Baked fresh for hotels, offices and cafés."
                text="Everything here is made in our Santa Clara factory and delivered daily. Pricing depends on volume, so ask us for a quote and our current catalog."
                image="/images/wholesale/hero-products-tray.jpg"
                imagePosition="center 50%"
            >
                <div className={styles.actions}>
                    <Link href="/contact#quote" className={styles.btn}>
                        Request pricing
                    </Link>
                </div>
            </WholesaleHero>

            <section className={styles.section} aria-labelledby="products-heading">
                <div className={styles.container}>
                    <div className={styles.sectionHead}>
                        <div>
                            <p className={styles.eyebrow}>What we make</p>
                            <h2 id="products-heading" className={styles.heading}>
                                Our wholesale range.
                            </h2>
                        </div>
                        <p className={styles.lead}>
                            Custom flavors, sizes and packaging are available for standing orders
                            and events.
                        </p>
                    </div>
                    <div className={styles.productGrid}>
                        {productCategories.map((category) => (
                            <ProductCard key={category.id} category={category} showItems />
                        ))}
                        <div className={styles.customCard}>
                            <p className={styles.eyebrow}>Something else?</p>
                            <h3>Need a custom item or a different size?</h3>
                            <p>
                                Tell us what your menu needs. We make custom flavors, mini sizes and
                                event quantities to order.
                            </p>
                            <div className={styles.actions}>
                                <Link href="/contact#quote" className={styles.btnLight}>
                                    Ask our sales team
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <PhotoBand
                eyebrow="Made by our team"
                title="Every product starts in our own kitchen."
                photos={[
                    {
                        src: "/images/wholesale/f-danish-rack.jpg",
                        alt: "Trays of danish ready to bake",
                        caption: "Danish",
                    },
                    {
                        src: "/images/wholesale/f-pain-choc.jpg",
                        alt: "Pain au chocolat shaped by hand",
                        caption: "Pain au chocolat",
                    },
                    {
                        src: "/images/wholesale/f-macarons-sprinkle.jpg",
                        alt: "A tray of sprinkle macarons",
                        caption: "Macarons",
                    },
                    {
                        src: "/images/wholesale/f-roll.jpg",
                        alt: "A cinnamon roll before baking",
                        caption: "Rolls",
                    },
                ]}
            />
            <OrderTerms />
            <QuoteBand />
        </div>
    );
}
