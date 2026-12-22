import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import ProductCard from "@/components/wholesale/ProductCard";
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
        text: "Boxed lunches for meetings and morning pastry trays for the team.",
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
            <div className={styles.container}>
                <div className={styles.sectionHead}>
                    <div>
                        <p className={styles.eyebrow}>What hotels order most</p>
                        <h2 id="featured-heading" className={styles.heading}>
                            Lunch boxes, croissants and holiday cookies.
                        </h2>
                    </div>
                    <Link href="/products" className={styles.textLink}>
                        See the full wholesale range
                        <ArrowRight aria-hidden="true" />
                    </Link>
                </div>
                <div className={styles.productGrid}>
                    {featured.map((category) => (
                        <ProductCard key={category.id} category={category} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export function FactoryProcess() {
    return (
        <section className={`${styles.section} ${styles.dark}`} aria-labelledby="factory-heading">
            <div className={styles.container}>
                <div className={styles.split}>
                    <div className={styles.mosaic}>
                        <figure>
                            <Image
                                src="/images/wholesale/prod-pain-choc.jpg"
                                alt="Pain au chocolat shaped by hand in the WhatCoffee kitchen"
                                fill
                                sizes="(max-width: 820px) 100vw, 30vw"
                            />
                            <figcaption>Shaped by hand</figcaption>
                        </figure>
                        <figure>
                            <Image
                                src="/images/wholesale/prod-danish-stack.jpg"
                                alt="Trays of danish ready to bake"
                                fill
                                sizes="(max-width: 820px) 50vw, 20vw"
                            />
                        </figure>
                        <figure>
                            <Image
                                src="/images/wholesale/roaster.jpg"
                                alt="The WhatCoffee coffee roaster"
                                fill
                                sizes="(max-width: 820px) 50vw, 20vw"
                            />
                        </figure>
                        <figure>
                            <Image
                                src="/images/wholesale/prod-macarons-oven.jpg"
                                alt="A tray of macarons fresh from the oven"
                                fill
                                sizes="(max-width: 820px) 50vw, 20vw"
                            />
                        </figure>
                        <figure>
                            <Image
                                src="/images/wholesale/prod-laminated.jpg"
                                alt="Laminated pastry dough"
                                fill
                                sizes="(max-width: 820px) 50vw, 20vw"
                            />
                        </figure>
                    </div>
                    <div>
                        <p className={styles.eyebrow}>Our factory</p>
                        <h2 id="factory-heading" className={styles.heading}>
                            Baked and roasted under one roof.
                        </h2>
                        <p className={styles.lead}>
                            Our own team laminates the dough, shapes and proofs every pastry, bakes
                            in batches sized for wholesale, and roasts our coffee in house. That
                            keeps quality steady from the first tray to the last delivery.
                        </p>
                        <div className={styles.actions}>
                            <Link href="/factory" className={styles.btnLight}>
                                Look inside the factory
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export function WhoWeServe() {
    return (
        <section className={styles.section} aria-labelledby="customers-heading">
            <div className={styles.container}>
                <div className={styles.sectionHead}>
                    <div>
                        <p className={styles.eyebrow}>Who we bake for</p>
                        <h2 id="customers-heading" className={styles.heading}>
                            One supplier for pastries, lunches and coffee.
                        </h2>
                    </div>
                </div>
                <div className={styles.tiles}>
                    {customers.map((customer, index) => (
                        <div key={customer.title} className={styles.tile}>
                            <span className={styles.tileNumber}>0{index + 1}</span>
                            <h3>{customer.title}</h3>
                            <p>{customer.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function FactoryStore() {
    return (
        <section
            className={`${styles.section} ${styles.sectionTight}`}
            aria-labelledby="store-heading"
        >
            <div className={styles.container}>
                <div className={`${styles.split} ${styles.splitReverse}`}>
                    <figure className={styles.splitMedia}>
                        <Image
                            src="/images/site/interiors/coffee-santa-clara-1.jpeg"
                            alt="The WhatCoffee factory store on Monroe Street"
                            fill
                            sizes="(max-width: 820px) 100vw, 50vw"
                        />
                    </figure>
                    <div>
                        <p className={styles.eyebrow}>Factory store</p>
                        <h2 id="store-heading" className={styles.heading}>
                            Taste it first at our factory store.
                        </h2>
                        <p className={styles.lead}>
                            The same pastries and coffee we bake for our wholesale partners, fresh
                            from the kitchen at 1002 Monroe Street, Santa Clara.
                        </p>
                        <div className={styles.actions}>
                            <a
                                href={CLOVER_ORDER_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.btn}
                            >
                                Order online
                            </a>
                            <Link href="/menu" className={styles.btnGhost}>
                                See the store menu
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
