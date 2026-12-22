import { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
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
        <div>
            <PageHeader
                title="Let's set up your wholesale order."
                subtitle="Contact sales"
                image="/images/wholesale/kitchen.jpg"
                imagePosition="center 60%"
            >
                <p>
                    Tell us what your kitchen, lobby or team needs. Our sales team replies with
                    pricing, delivery days and our current catalog.
                </p>
            </PageHeader>
            <ContactForm />
            <Map />
        </div>
    );
}
