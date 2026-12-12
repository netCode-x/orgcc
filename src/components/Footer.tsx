import styles from "@/components/Footer.module.scss"

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerInner}`}>
                <p>© {new Date().getFullYear()} Alex · 用 React + TypeScript 构建</p>

                <div className={styles.footerLinks}>
                    <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
                    <a href="mailto:hello@example.com">Email</a>
                </div>
            </div>
        </footer>
    );
}