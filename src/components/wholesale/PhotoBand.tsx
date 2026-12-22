import Image from "next/image";

import styles from "./Wholesale.module.css";

export interface BandPhoto {
    src: string;
    alt: string;
    caption: string;
}

export default function PhotoBand({
    eyebrow,
    title,
    photos,
}: {
    eyebrow: string;
    title: string;
    photos: BandPhoto[];
}) {
    return (
        <section className={styles.section} aria-label={title}>
            <div className={styles.container}>
                <div className={styles.sectionHead}>
                    <div>
                        <p className={styles.eyebrow}>{eyebrow}</p>
                        <h2 className={styles.heading}>{title}</h2>
                    </div>
                </div>
                <div className={styles.photoBand}>
                    {photos.map((photo) => (
                        <figure key={photo.src}>
                            <Image
                                src={photo.src}
                                alt={photo.alt}
                                fill
                                sizes="(max-width: 820px) 50vw, 25vw"
                            />
                            <figcaption>{photo.caption}</figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}
