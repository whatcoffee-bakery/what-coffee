import { ORDER_TERMS } from "@/config/business";
import styles from "./Wholesale.module.css";

export default function OrderTerms() {
    return (
        <section className={styles.section} aria-labelledby="order-terms-heading">
            <p className={styles.eyebrow}>How ordering works</p>
            <h2 id="order-terms-heading" className={styles.heading}>
                Simple terms for busy kitchens.
            </h2>
            <p className={styles.lead}>
                Open a wholesale account, set your standing order, and we deliver fresh every day.
                Change quantities as your occupancy or events change.
            </p>
            <dl className={styles.terms}>
                {ORDER_TERMS.map((term) => (
                    <div key={term.label}>
                        <dt>{term.label}</dt>
                        <dd>{term.value}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}
