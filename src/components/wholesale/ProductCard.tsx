import Image from "next/image";

import type { ProductCategory } from "@/app/products/products-data";
import styles from "./Wholesale.module.css";

export default function ProductCard({
    category,
    showItems = false,
}: {
    category: ProductCategory;
    showItems?: boolean;
}) {
    return (
        <article id={category.id} className={styles.productCard}>
            <figure className={styles.productPhoto}>
                {category.featured && <span className={styles.productTag}>Hotel favorite</span>}
                <Image
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    sizes="(max-width: 560px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    style={{ objectPosition: category.imagePosition ?? "center" }}
                />
            </figure>
            <div className={styles.productBody}>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                {showItems && (
                    <p className={styles.productItems}>
                        <strong>Includes: </strong>
                        {category.items.join(" · ")}
                        {category.note ? `. ${category.note}` : ""}
                    </p>
                )}
            </div>
        </article>
    );
}
