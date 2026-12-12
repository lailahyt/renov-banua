import Image from "next/image";
import { portofolio } from "../data/portofolio";
import styles from "./Portofolio.module.css";

const tahap = ["sebelum", "sesudah"];

export default function Portofolio() {
    return (
        <section id="portofolio" className={styles.portofolio}>
            <h2>Portofolio</h2>
            <p>Contoh ilustrasi, bukan proyek asli.</p>
            <div className={styles.grid}>
                {portofolio.map((p) => (
                    <article key={p.id} className={styles.kartu}>
                        <div className={styles.pasangan}>
                            {tahap.map((t) => (
                                <figure key={t}>
                                    <Image
                                        src={`/portofolio/${p.id}-${t}.jpg`}
                                        alt={`${p.judul}, ${t}`}
                                        width={1200}
                                        height={900}
                                        sizes="(max-width: 768px) 50vw, 25vw"
                                    />
                                    <figcaption>{t === "sebelum" ? "Sebelum" : "Sesudah"}</figcaption>
                                </figure>
                            ))}
                        </div>
                        <div className={styles.info}>
                            <h3>{p.judul}</h3>
                            <p className={styles.lokasi}>{p.lokasi} (Contoh)</p>
                            <p><strong>Masalah:</strong> {p.masalah}</p>
                            <p><strong>Pekerjaan:</strong> {p.pekerjaan}</p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}