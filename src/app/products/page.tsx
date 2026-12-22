import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import PageHeader from "@/components/PageHeader";
import OrderTerms from "@/components/wholesale/OrderTerms";
import QuoteBand from "@/components/wholesale/QuoteBand";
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
        <div>
            <PageHeader
                title="Baked fresh for hotels, offices and cafés."
                subtitle="Wholesale products"
                image="/images/wholesale/pastries-cover.jpg"
                imagePosition="center 55%"
            >
                <p>
                    Everything below is made in our Santa Clara factory and delivered daily. Pricing
                    depends on volume, so ask us for a quote and our current catalog.
                </p>
                <div className={styles.actions}>
                    <Link href="/contact#quote" className={styles.primaryButton}>
                        Request pricing
                    </Link>
                </div>
            </PageHeader>

            <section className={styles.section} aria-labelledby="products-heading">
                <p className={styles.eyebrow}>What we make</p>
                <h2 id="products-heading" className={styles.heading}>
                    Our wholesale range.
                </h2>
                <p className={styles.lead}>
                    Hotels order lunch boxes, croissants and holiday cookies most. Custom flavors,
                    sizes and packaging are available for standing orders and events.
                </p>
                <div className={styles.grid3}>
                    {productCategories.map((category) => (
                        <article key={category.id} id={category.id} className={styles.card}>
                            <figure className={styles.cardPhoto}>
                                <Image
                                    src={category.image}
                                    alt={category.imageAlt}
                                    fill
                                    sizes="(max-width: 560px) 100vw, (max-width: 980px) 50vw, 33vw"
                                />
                            </figure>
                            <div className={styles.cardBody}>
                                <h3>{category.name}</h3>
                                <p>{category.description}</p>
                                <ul className={styles.itemList}>
                                    {category.items.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                                {category.note && <p className={styles.note}>{category.note}</p>}
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <OrderTerms />
            <QuoteBand />
        </div>
    );
}
