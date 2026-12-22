import Link from "next/link";
import { ArrowRight } from "lucide-react";

import styles from "./Hero.module.css";
import factoryStyles from "./FactoryHero.module.css";
import SimpleSlider from "./SimpleSlider";

const factorySlides = [
    {
        image: "/images/wholesale/prod-three-trays.jpg",
        caption: "Baked in batches every morning",
    },
    {
        image: "/images/wholesale/butter-croissant.jpg",
        caption: "Butter croissants",
    },
    {
        image: "/images/wholesale/prod-danish-stack.jpg",
        caption: "Danish trays ready for delivery",
    },
    {
        image: "/images/wholesale/sandwich-monroe.jpg",
        caption: "Lunch boxes for teams and banquets",
    },
    {
        image: "/images/wholesale/roastery.jpg",
        caption: "Coffee roasted in house",
    },
];

export default function FactoryHero() {
    return (
        <section className={styles.hero} aria-labelledby="hero-heading">
            <div className={styles.copy}>
                <p className={factoryStyles.eyebrow}>
                    Wholesale bakery &amp; roastery · Santa Clara
                </p>
                <h1 id="hero-heading" className={factoryStyles.title}>
                    Fresh pastries and coffee, baked for your business.
                </h1>
                <p className={styles.intro}>
                    WhatCoffee is a bakery and coffee roasting factory supplying hotels, offices and
                    cafés with croissants, lunch boxes, holiday cookies and house-roasted coffee,
                    delivered every day.
                </p>
                <div className={styles.actions}>
                    <Link href="/contact#quote" className={styles.primaryAction}>
                        Request a quote
                        <ArrowRight aria-hidden="true" />
                    </Link>
                    <Link href="/products" className={factoryStyles.secondaryAction}>
                        See our products
                    </Link>
                </div>
            </div>

            <div className={styles.sliderArea}>
                <div className={styles.sliderFrame}>
                    <SimpleSlider slides={factorySlides} />
                </div>
            </div>
        </section>
    );
}
