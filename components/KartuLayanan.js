import styles from "./Layanan.module.css";

export default function KartuLayanan({ judul, isi }) {
    return (
        <article className={styles.kartu}>
            <h3>{judul}</h3>
            <p>{isi}</p>
        </article>
    );
}