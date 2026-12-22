import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import QuoteBand from "@/components/wholesale/QuoteBand";
import WholesaleHero from "@/components/wholesale/WholesaleHero";
import styles from "@/components/wholesale/Wholesale.module.css";
import { absoluteUrl, SOCIAL_IMAGE } from "@/config/site";

const description =
    "Inside the WhatCoffee bakery and coffee roasting factory in Santa Clara: pastries shaped, proofed and baked by our own team every day, and coffee roasted in house.";

export const metadata: Metadata = {
    title: "Our Factory",
    description,
    alternates: {
        canonical: absoluteUrl("/factory"),
    },
    openGraph: {
        url: absoluteUrl("/factory"),
        title: "Our Factory | WhatCoffee",
        description,
        images: [SOCIAL_IMAGE],
    },
};

const steps = [
    {
        title: "Laminate & shape",
        text: "Butter dough is laminated, cut and shaped by hand into croissants, danish and pain au chocolat.",
    },
    {
        title: "Proof & bake",
        text: "Pastries proof and bake in batches sized for wholesale, every morning.",
    },
    {
        title: "Pack & deliver",
        text: "Standing orders are packed and delivered daily, ready for breakfast service.",
    },
    {
        title: "Made to order",
        text: "Custom flavors, mini sizes and frozen pastries for your kitchen. Ask us what fits.",
    },
];

export default function FactoryPage() {
    return (
        <div className={styles.page}>
            <WholesaleHero
                eyebrow="Our factory"
                title="Made in batches, every day."
                text="WhatCoffee is a bakery and coffee roasting factory on Monroe Street in Santa Clara. We bake for hotels, offices, cafés and caterers."
                image="/images/wholesale/hero-macarons.jpg"
                imagePosition="center 55%"
            >
                <div className={styles.actions}>
                    <Link href="/products" className={styles.btn}>
                        See our products
                    </Link>
                    <Link href="/contact#quote" className={styles.btnGhost}>
                        Request a quote
                    </Link>
                </div>
            </WholesaleHero>

            <section className={styles.section} aria-labelledby="production-heading">
                <div className={styles.container}>
                    <div className={styles.sectionHead}>
                        <div>
                            <p className={styles.eyebrow}>Production</p>
                            <h2 id="production-heading" className={styles.heading}>
                                Tray after tray, by our own team.
                            </h2>
                        </div>
                        <p className={styles.lead}>
                            Our production kitchen laminates dough, fills and shapes pastries, and
                            bakes them in batches sized for wholesale.
                        </p>
                    </div>
                    <div className={styles.mosaic}>
                        <figure>
                            <Image
                                src="/images/wholesale/prod-danish-stack.jpg"
                                alt="Racks of danish pastries in the WhatCoffee kitchen"
                                fill
                                sizes="(max-width: 820px) 100vw, 40vw"
                            />
                            <figcaption>Danish trays</figcaption>
                        </figure>
                        <figure>
                            <Image
                                src="/images/wholesale/prod-pain-choc.jpg"
                                alt="Pain au chocolat ready for the oven"
                                fill
                                sizes="(max-width: 820px) 50vw, 30vw"
                            />
                            <figcaption>Pain au chocolat</figcaption>
                        </figure>
                        <figure>
                            <Image
                                src="/images/wholesale/hero-three-trays.jpg"
                                alt="Three trays of macarons"
                                fill
                                sizes="(max-width: 820px) 50vw, 30vw"
                            />
                            <figcaption>Macarons</figcaption>
                        </figure>
                        <figure>
                            <Image
                                src="/images/wholesale/prod-laminated.jpg"
                                alt="Laminated pastry dough being prepared"
                                fill
                                sizes="(max-width: 820px) 50vw, 30vw"
                            />
                            <figcaption>Laminated dough</figcaption>
                        </figure>
                        <figure>
                            <Image
                                src="/images/wholesale/prod-danish-shaped.jpg"
                                alt="Savory danish shaped on a tray"
                                fill
                                sizes="(max-width: 820px) 50vw, 30vw"
                            />
                            <figcaption>Savory danish</figcaption>
                        </figure>
                    </div>
                </div>
            </section>

            <section
                className={`${styles.section} ${styles.dark}`}
                aria-labelledby="process-heading"
            >
                <div className={styles.container}>
                    <div className={styles.sectionHead}>
                        <div>
                            <p className={styles.eyebrow}>How we work</p>
                            <h2 id="process-heading" className={styles.heading}>
                                From our oven to your kitchen.
                            </h2>
                        </div>
                    </div>
                    <div className={styles.tiles}>
                        {steps.map((step, index) => (
                            <div key={step.title} className={styles.tile}>
                                <span className={styles.tileNumber}>0{index + 1}</span>
                                <h3>{step.title}</h3>
                                <p>{step.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className={styles.section} aria-labelledby="roastery-heading">
                <div className={styles.container}>
                    <div className={styles.split}>
                        <figure className={styles.splitMedia}>
                            <Image
                                src="/images/site/roastery/roaster-machine.jpeg"
                                alt="The WhatCoffee coffee roaster"
                                fill
                                sizes="(max-width: 820px) 100vw, 50vw"
                            />
                        </figure>
                        <div>
                            <p className={styles.eyebrow}>Roastery</p>
                            <h2 id="roastery-heading" className={styles.heading}>
                                Our own roast, for your guests.
                            </h2>
                            <p className={styles.lead}>
                                We roast whole-bean coffee in house for hotel lobbies, offices and
                                cafés. Pair it with our pastries for one simple breakfast order.
                            </p>
                            <div className={styles.actions}>
                                <Link href="/products#coffee" className={styles.btnGhost}>
                                    See our coffee
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <QuoteBand image="/images/wholesale/butter-croissant.jpg" />
        </div>
    );
}
