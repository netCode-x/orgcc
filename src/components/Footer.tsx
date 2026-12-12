import './Footer.scss';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container footer__inner">
                <p>© {new Date().getFullYear()} Alex · 用 React + TypeScript 构建</p>
                <div className="footer__links">
                    <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
                    <a href="mailto:hello@example.com">Email</a>
                </div>
            </div>
        </footer>
    );
}