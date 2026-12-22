import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import {
    FactoryProcess,
    FactoryStore,
    FeaturedProducts,
    WhoWeServe,
} from "@/app/home/components/HomeWholesale";
import OrderTerms from "@/components/wholesale/OrderTerms";
import PhotoBand from "@/components/wholesale/PhotoBand";
import QuoteBand from "@/components/wholesale/QuoteBand";
import WholesaleHero from "@/components/wholesale/WholesaleHero";
import styles from "@/components/wholesale/Wholesale.module.css";
import { absoluteUrl } from "@/config/site";

export const metadata: Metadata = {
    alternates: {
        canonical: absoluteUrl("/"),
    },
};

export default function Home() {
    return (
        <div className={styles.page}>
            <WholesaleHero
                large
                eyebrow="Wholesale bakery & roastery · Santa Clara"
                title="Fresh pastries and coffee, baked for your business."
                text="WhatCoffee is a bakery and coffee roasting factory. We supply hotels, offices and cafés with croissants, lunch boxes, holiday cookies and house-roasted coffee."
                image="/images/wholesale/hero-home.jpg"
                imagePosition="center 55%"
                facts={[
                    { title: "Baked every morning", text: "In our own production kitchen" },
                    { title: "Delivered daily", text: "Standing orders, $150 minimum" },
                    { title: "Roasted in house", text: "Coffee from our own roastery" },
                ]}
            >
                <div className={styles.actions}>
                    <Link href="/contact#quote" className={styles.btn}>
                        Request a quote
                        <ArrowRight aria-hidden="true" />
                    </Link>
                    <Link href="/products" className={styles.btnGhost}>
                        See our products
                    </Link>
                </div>
            </WholesaleHero>
            <FactoryProcess />
            <FeaturedProducts />
            <PhotoBand
                eyebrow="Inside our kitchen"
                title="Made fresh in our Santa Clara factory."
                photos={[
                    {
                        src: "/images/wholesale/f-macarons-tray.jpg",
                        alt: "A full tray of macarons",
                        caption: "Macarons",
                    },
                    {
                        src: "/images/wholesale/f-danish-savory.jpg",
                        alt: "Savory danish shaped on a tray",
                        caption: "Savory danish",
                    },
                    {
                        src: "/images/wholesale/f-swirls.jpg",
                        alt: "Chocolate swirl pastries on a tray",
                        caption: "Chocolate swirls",
                    },
                    {
                        src: "/images/wholesale/f-roast-pour.jpg",
                        alt: "Fresh roasted coffee beans pouring from the roaster",
                        caption: "Fresh roast",
                    },
                ]}
            />
            <WhoWeServe />
            <OrderTerms />
            <QuoteBand />
            <FactoryStore />
        </div>
    );
}
