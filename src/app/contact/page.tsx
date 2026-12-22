import { Metadata } from "next";
import WholesaleHero from "@/components/wholesale/WholesaleHero";
import styles from "@/components/wholesale/Wholesale.module.css";
import ContactForm from "./components/ContactForm";
import Map from "./components/Map";
import { absoluteUrl, SOCIAL_IMAGE } from "@/config/site";

export const metadata: Metadata = {
    title: "Request a Wholesale Quote",
    description:
        "Request wholesale pricing from WhatCoffee, a bakery and coffee roasting factory in Santa Clara. Call (669) 289-3333 or send us your order details.",
    alternates: {
        canonical: absoluteUrl("/contact"),
    },
    openGraph: {
        url: absoluteUrl("/contact"),
        title: "Request a Wholesale Quote | WhatCoffee",
        description:
            "Request wholesale pricing from WhatCoffee, a bakery and coffee roasting factory in Santa Clara.",
        images: [SOCIAL_IMAGE],
    },
};
export default function Contact() {
    return (
        <div className={styles.page}>
            <WholesaleHero
                eyebrow="Contact sales"
                title="Let's set up your wholesale order."
                text="Tell us what your kitchen, lobby or team needs. Our sales team replies with pricing, delivery days and our current catalog."
                image="/images/wholesale/hero-contact.jpg"
                imagePosition="center 50%"
            />
            <ContactForm />
            <Map />
        </div>
    );
}
