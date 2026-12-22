import type { Metadata } from "next";

import FactoryHero from "@/app/home/components/FactoryHero";
import {
    FactoryPeek,
    FactoryStore,
    FeaturedProducts,
    WhoWeServe,
} from "@/app/home/components/HomeWholesale";
import Testimonials from "@/app/home/components/Testimonials";
import OrderTerms from "@/components/wholesale/OrderTerms";
import QuoteBand from "@/components/wholesale/QuoteBand";
import { absoluteUrl } from "@/config/site";

export const metadata: Metadata = {
    alternates: {
        canonical: absoluteUrl("/"),
    },
};

export default function Home() {
    return (
        <>
            <FactoryHero />
            <FeaturedProducts />
            <WhoWeServe />
            <FactoryPeek />
            <OrderTerms />
            <QuoteBand />
            <FactoryStore />
            <Testimonials />
        </>
    );
}
