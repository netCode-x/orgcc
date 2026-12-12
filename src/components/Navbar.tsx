import { NavLink } from 'react-router-dom';
import { useTheme } from '@/context/ThemeContext';
import './Navbar.scss';

const links = [
    { to: '/', label: '首页', end: true },
    { to: '/about', label: '关于', end: false },
];

export default function Navbar() {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="navbar">
            <nav className="container navbar__inner">
                <NavLink to="/" className="navbar__logo">
                    Alex<span>.dev</span>
                </NavLink>

                <div className="navbar__links">
                    {links.map(link => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            end={link.end}
                            className={({ isActive }) =>
                                isActive ? 'navbar__link active' : 'navbar__link'
                            }
                        >
                            {link.label}
                        </NavLink>
                    ))}
                    <button
                        type="button"
                        className="navbar__theme"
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