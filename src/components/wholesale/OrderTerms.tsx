import { ORDER_TERMS } from "@/config/business";
import styles from "./Wholesale.module.css";

export default function OrderTerms() {
    return (
        <section
            className={`${styles.section} ${styles.cream}`}
            aria-labelledby="order-terms-heading"
        >
            <div className={styles.container}>
                <div className={styles.sectionHead}>
                    <div>
                        <p className={styles.eyebrow}>How ordering works</p>
                        <h2 id="order-terms-heading" className={styles.heading}>
                            Simple terms for busy kitchens.
                        </h2>
                    </div>
                    <p className={styles.lead}>
                        Open a wholesale account, set a standing order, and change quantities as
                        your occupancy or events change.
                    </p>
                </div>
                <dl className={styles.terms}>
                    {ORDER_TERMS.map((term) => (
                        <div key={term.label}>
                            <dt>{term.label}</dt>
                            <dd>
                                <strong>{term.value}</strong>
                                <span>{term.detail}</span>
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
