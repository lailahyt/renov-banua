"use client";

import { useEffect, useState } from "react";
import styles from "./Navbar.module.css";

const menu = ["Beranda", "Layanan", "Portofolio", "Alur", "Kontak"];

export default function Navbar() {
    const [digulir, setDigulir] = useState(false);

    useEffect(() => {
        const cek = () => setDigulir(window.scrollY > 50);
        cek();
        window.addEventListener("scroll", cek);
        return () => window.removeEventListener("scroll", cek);
    }, []);

    return (
        <nav className={`${styles.navbar} ${digulir ? styles.gelap : ""}`}>
            <a href="#beranda" className={styles.logo}>
                Renov<span className="aksen">Banua</span>
            </a>
            <ul className={styles.menu}>
                {menu.map((item) => (
                    <li key={item}>
                        <a href={`#${item.toLowerCase()}`}>{item}</a>
                    </li>
                ))}
            </ul>
            <a href="#kontak" className={styles.tombol}>Konsultasi Gratis</a>
        </nav>
    );
}