import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import PageHeader from "@/components/PageHeader";
import QuoteBand from "@/components/wholesale/QuoteBand";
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

const strengths = [
    {
        title: "Baked every morning",
        text: "Croissants, danish, muffins and scones are shaped, proofed and baked by our own team each day.",
    },
    {
        title: "Roasted in house",
        text: "We roast our own coffee beans, so the coffee you serve is as fresh as the pastries.",
    },
    {
        title: "Delivered daily",
        text: "Standing orders arrive every day, ready for breakfast service, meeting rooms and events.",
    },
    {
        title: "Made to order",
        text: "Custom flavors, sizes, quantities and frozen pastries for your kitchen. Ask us what fits.",
    },
];

export default function FactoryPage() {
    return (
        <div>
            <PageHeader
                title="Made in batches, every day."
                subtitle="Our factory"
                image="/images/wholesale/prod-three-trays.jpg"
                imagePosition="center 50%"
            >
                <p>
                    WhatCoffee is a bakery and coffee roasting factory on Monroe Street in Santa
                    Clara. We bake for hotels, offices, cafés and caterers.
                </p>
                <div className={styles.actions}>
                    <Link href="/products" className={styles.primaryButton}>
                        See our products
                    </Link>
                    <Link href="/contact#quote" className={styles.secondaryButton}>
                        Request a quote
                    </Link>
                </div>
            </PageHeader>

            <section className={styles.section} aria-labelledby="production-heading">
                <p className={styles.eyebrow}>Production</p>
                <h2 id="production-heading" className={styles.heading}>
                    Tray after tray, by our own team.
                </h2>
                <p className={styles.lead}>
                    Our production kitchen laminates dough, fills and shapes pastries, and bakes
                    them in batches sized for wholesale.
                </p>
                <div className={styles.photoRow}>
                    <figure>
                        <Image
                            src="/images/wholesale/prod-danish-stack.jpg"
                            alt="Racks of danish pastries in the WhatCoffee kitchen"
                            fill
                            sizes="(max-width: 800px) 100vw, 45vw"
                        />
                        <figcaption>Danish trays</figcaption>
                    </figure>
                    <figure>
                        <Image
                            src="/images/wholesale/prod-laminated.jpg"
                            alt="Laminated pastry dough being prepared"
                            fill
                            sizes="(max-width: 800px) 50vw, 28vw"
                        />
                        <figcaption>Laminated dough</figcaption>
                    </figure>
                    <figure>
                        <Image
                            src="/images/wholesale/prod-pain-choc.jpg"
                            alt="Pain au chocolat ready for the oven"
                            fill
                            sizes="(max-width: 800px) 50vw, 28vw"
                        />
                        <figcaption>Pain au chocolat</figcaption>
                    </figure>
                </div>
            </section>

            <section
                className={`${styles.section} ${styles.tight}`}
                aria-labelledby="roastery-heading"
            >
                <div className={styles.split}>
                    <figure className={styles.splitPhoto}>
                        <Image
                            src="/images/wholesale/roastery.jpg"
                            alt="The WhatCoffee coffee roastery"
                            fill
                            sizes="(max-width: 800px) 100vw, 50vw"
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
                        <Link href="/products#coffee" className={styles.textLink}>
                            See our coffee
                        </Link>
                    </div>
                </div>
            </section>

            <section className={`${styles.section} ${styles.tight}`} aria-labelledby="why-heading">
                <p className={styles.eyebrow}>Why WhatCoffee</p>
                <h2 id="why-heading" className={styles.heading}>
                    A factory that works like your own kitchen.
                </h2>
                <div className={styles.grid4}>
                    {strengths.map((item) => (
                        <div key={item.title} className={styles.tile}>
                            <span className={styles.tileMark} aria-hidden="true" />
                            <h3>{item.title}</h3>
                            <p>{item.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <QuoteBand />
        </div>
    );
}
