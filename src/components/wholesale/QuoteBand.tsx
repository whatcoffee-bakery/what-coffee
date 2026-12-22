import Image from "next/image";
import Link from "next/link";

import { WHOLESALE_PHONE } from "@/config/business";
import styles from "./Wholesale.module.css";

interface QuoteBandProps {
    title?: string;
    text?: string;
    image?: string;
}

export default function QuoteBand({
    title = "Tell us what you need. We'll send a quote.",
    text = "Share your products, head count or daily quantities. Our sales team replies with pricing, delivery days and our current catalog.",
    image = "/images/wholesale/f-macarons-three.jpg",
}: QuoteBandProps) {
    return (
        <section className={styles.section} aria-label="Request a quote">
            <div className={styles.container}>
                <div className={styles.band}>
                    <div className={styles.bandCopy}>
                        <h2>{title}</h2>
                        <p>{text}</p>
                        <div className={styles.actions}>
                            <Link href="/contact#quote" className={styles.btn}>
                                Request a quote
                            </Link>
                            <a href={WHOLESALE_PHONE.href} className={styles.btnGhost}>
                                Call {WHOLESALE_PHONE.display}
                            </a>
                        </div>
                    </div>
                    <figure className={styles.bandMedia}>
                        <Image src={image} alt="" fill sizes="(max-width: 820px) 100vw, 40vw" />
                    </figure>
                </div>
            </div>
        </section>
    );
}
