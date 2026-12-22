import Image from "next/image";
import Link from "next/link";

import styles from "@/components/wholesale/Wholesale.module.css";
import { productCategories } from "@/app/products/products-data";
import { CLOVER_ORDER_URL } from "@/config/business";

const customers = [
    {
        title: "Hotels",
        text: "Breakfast buffets, lobby coffee, banquets and guest-room holiday cookies.",
    },
    {
        title: "Offices",
        text: "Lunch boxes for meetings and morning pastry trays for the team.",
    },
    {
        title: "Cafés & markets",
        text: "Croissants, danish and muffins delivered ready for your pastry case.",
    },
    {
        title: "Events & caterers",
        text: "Desserts, boxed lunches and coffee sized to your head count.",
    },
];

export function FeaturedProducts() {
    const featured = productCategories.filter((category) => category.featured);

    return (
        <section className={styles.section} aria-labelledby="featured-heading">
            <p className={styles.eyebrow}>What hotels order most</p>
            <h2 id="featured-heading" className={styles.heading}>
                Lunch boxes, croissants and holiday cookies.
            </h2>
            <div className={styles.grid3}>
                {featured.map((category) => (
                    <article key={category.id} className={styles.card}>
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
                        </div>
                    </article>
                ))}
            </div>
            <Link href="/products" className={styles.textLink}>
                See the full wholesale range
            </Link>
        </section>
    );
}

export function WhoWeServe() {
    return (
        <section
            className={`${styles.section} ${styles.tight}`}
            aria-labelledby="customers-heading"
        >
            <p className={styles.eyebrow}>Who we bake for</p>
            <h2 id="customers-heading" className={styles.heading}>
                One supplier for pastries, lunches and coffee.
            </h2>
            <div className={styles.grid4}>
                {customers.map((customer) => (
                    <div key={customer.title} className={styles.tile}>
                        <span className={styles.tileMark} aria-hidden="true" />
                        <h3>{customer.title}</h3>
                        <p>{customer.text}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export function FactoryPeek() {
    return (
        <section className={`${styles.section} ${styles.tight}`} aria-labelledby="factory-heading">
            <div className={styles.split}>
                <figure className={styles.splitPhoto}>
                    <Image
                        src="/images/wholesale/prod-macarons-oven.jpg"
                        alt="Trays of pastries coming out of the WhatCoffee oven"
                        fill
                        sizes="(max-width: 800px) 100vw, 50vw"
                    />
                </figure>
                <div>
                    <p className={styles.eyebrow}>Our factory</p>
                    <h2 id="factory-heading" className={styles.heading}>
                        Baked and roasted under one roof.
                    </h2>
                    <p className={styles.lead}>
                        Our team shapes, proofs and bakes every pastry in our Santa Clara production
                        kitchen, and roasts our coffee in house. That is how we keep quality steady
                        from the first tray to the last delivery.
                    </p>
                    <Link href="/factory" className={styles.textLink}>
                        Look inside the factory
                    </Link>
                </div>
            </div>
        </section>
    );
}

export function FactoryStore() {
    return (
        <section className={`${styles.section} ${styles.tight}`} aria-labelledby="store-heading">
            <div className={styles.split}>
                <div>
                    <p className={styles.eyebrow}>Factory store</p>
                    <h2 id="store-heading" className={styles.heading}>
                        Stop by our factory store on Monroe.
                    </h2>
                    <p className={styles.lead}>
                        The same pastries and coffee we bake for our wholesale partners, fresh from
                        the kitchen at 1002 Monroe Street. Order ahead for pickup or delivery.
                    </p>
                    <div className={styles.actions}>
                        <a
                            href={CLOVER_ORDER_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.primaryButton}
                        >
                            Order online
                        </a>
                        <Link href="/menu" className={styles.secondaryButton}>
                            See the store menu
                        </Link>
                    </div>
                </div>
                <figure className={styles.splitPhoto}>
                    <Image
                        src="/images/site/interiors/coffee-santa-clara-1.jpeg"
                        alt="The WhatCoffee factory store on Monroe Street"
                        fill
                        sizes="(max-width: 800px) 100vw, 50vw"
                    />
                </figure>
            </div>
        </section>
    );
}
