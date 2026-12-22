import Link from "next/link";

import { WHOLESALE_PHONE } from "@/config/business";
import styles from "./Wholesale.module.css";

interface QuoteBandProps {
    title?: string;
    text?: string;
}

export default function QuoteBand({
    title = "Tell us what you need. We'll send a quote.",
    text = "Share your products, head count or daily quantities, and our sales team will reply with pricing and our full catalog.",
}: QuoteBandProps) {
    return (
        <section className={`${styles.section} ${styles.tight}`} aria-label="Request a quote">
            <div className={styles.band}>
                <div>
                    <h2>{title}</h2>
                    <p>{text}</p>
                </div>
                <div className={styles.actions}>
                    <Link href="/contact#quote" className={styles.bandButton}>
                        Request a quote
                    </Link>
                    <a href={WHOLESALE_PHONE.href} className={styles.bandButtonGhost}>
                        Call {WHOLESALE_PHONE.display}
                    </a>
                </div>
            </div>
        </section>
    );
}
