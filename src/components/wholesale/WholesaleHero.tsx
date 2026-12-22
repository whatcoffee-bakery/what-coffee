import Image from "next/image";
import type { ReactNode } from "react";

import styles from "./Wholesale.module.css";

interface Fact {
    title: string;
    text: string;
}

interface WholesaleHeroProps {
    eyebrow: string;
    title: string;
    text: string;
    image: string;
    imagePosition?: string;
    large?: boolean;
    facts?: Fact[];
    children?: ReactNode;
}

export default function WholesaleHero({
    eyebrow,
    title,
    text,
    image,
    imagePosition = "center",
    large = false,
    facts,
    children,
}: WholesaleHeroProps) {
    return (
        <section
            className={`${styles.hero} ${large ? styles.heroLarge : ""}`}
            aria-labelledby="page-heading"
        >
            <div className={styles.heroImage}>
                <Image
                    src={image}
                    alt=""
                    fill
                    priority
                    sizes="100vw"
                    style={{ objectPosition: imagePosition }}
                />
            </div>
            <div className={styles.heroShade} aria-hidden="true" />
            <div className={`${styles.container} ${styles.heroInner}`}>
                <p className={styles.eyebrow}>{eyebrow}</p>
                <h1 id="page-heading" className={styles.heroTitle}>
                    {title}
                </h1>
                <p className={styles.heroText}>{text}</p>
                {children}
                {facts && (
                    <ul className={styles.heroFacts}>
                        {facts.map((fact) => (
                            <li key={fact.title}>
                                <strong>{fact.title}</strong>
                                <span>{fact.text}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    );
}
