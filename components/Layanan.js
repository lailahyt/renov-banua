import { layanan } from "../data/layanan";
import KartuLayanan from "./KartuLayanan";
import styles from "./Layanan.module.css";

export default function Layanan() {
  return (
    <section id="layanan" className={styles.layanan}>
      <h2>Layanan Kami</h2>
      <div className={styles.grid}>
        {layanan.map((item) => (
          <KartuLayanan key={item.judul} judul={item.judul} isi={item.isi} />
        ))}
      </div>
    </section>
  );
}