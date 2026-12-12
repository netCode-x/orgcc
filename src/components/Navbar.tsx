import { NavLink } from 'react-router-dom';
import { useTheme } from '@/context/ThemeContext';
import styles from  '@/components/Navbar.module.scss';

const links = [
    { to: '/', label: '首页', end: true },
    { to: '/about', label: '关于', end: false },
];

export default function Navbar() {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className={styles.navbar}>
            <nav className={`container ${styles['navbar__inner']}`}>
                <NavLink to="/" className={styles.navbar__logo}>
                    Alex<span>.dev</span>
                </NavLink>

                <div className={styles.navbar__links}>
                    {links.map(link => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            end={link.end}
                            className={({ isActive }) =>
                                isActive ? `${styles['navbar__link']} ${styles.active}` : styles['navbar__link']
                            }
                        >
                            {link.label}
                        </NavLink>
                    ))}
                    <button
                        type="button"
                        className={styles.navbar__theme}
                        onClick={toggleTheme}
                        aria-label="切换主题"
                        title={theme === 'light' ? '切换到暗色模式' : '切换到亮色模式'}
                    >
                        {theme === 'light' ? '🌙' : '☀️'}
                    </button>
                </div>
            </nav>
        </header>
    );
}