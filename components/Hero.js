import styles from "./Hero.module.css";

const wa = "https://wa.me/621256758467?text=Halo,%20saya%20mau%20konsultasi";

export default function Hero() {
    return (
        <section id="beranda" className={styles.hero}>
            <h1>
                Wujudkan Rumah & Ruko Impian Dengan Renov<span className="aksen">Banua</span>
            </h1>
            <p>Jasa bangun baru, renovasi total, maupun perbaikan ringan dengan
                pengerjaan rapi, transparan, dan bergaransi.</p>
            <div className={styles.aksi}>
                <a href={wa} className={styles.utama}>Konsultasi via WhatsApp</a>
                <a href="#portofolio" className={styles.kedua}>Lihat Portofolio</a>
            </div>
        </section>
    );
}