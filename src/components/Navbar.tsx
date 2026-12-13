import { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import AuthModal from './AuthModal';
import styles from '@/components/Navbar.module.scss';

const links = [
    { to: '/', label: '首页', end: true },
    { to: '/about', label: '关于', end: false },
];

export default function Navbar() {
    const { theme, toggleTheme } = useTheme();
    const { user, logout } = useAuth();
    const navigate = useNavigate(); // 👈 用于跳转路由

    const [isAuthOpen, setIsAuthOpen] = useState(false);

    // 👇 下拉框状态
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // 👇 点击页面其他地方自动关闭下拉框
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLogout = () => {
        logout();
        setIsDropdownOpen(false);
        navigate('/'); // 退出后回首页
    };

    return (
        <>
            <header className={styles.navbar}>
                <nav className={`container ${styles.navbarInner}`}>
                    <NavLink to="/" className={styles.navbarLogo}>
                        Alex<span>.dev</span>
                    </NavLink>

                    <div className={styles.navbarLinks}>
                        {links.map(link => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                end={link.end}
                                className={({ isActive }) =>
                                    isActive ? `${styles.navbarLink} ${styles.active}` : styles.navbarLink
                                }
                            >
                                {link.label}
                            </NavLink>
                        ))}

                        {/* 👇 登录/下拉框逻辑 */}
                        {user ? (
                            // Navbar.tsx 中的下拉菜单部分
                            <div className={styles.userDropdown} ref={dropdownRef}>
                                <button
                                    // 加上 active 类名，让按钮在菜单展开时保持高亮
                                    className={`${styles.userBtn} ${isDropdownOpen ? styles.active : ''}`}
                                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                >
                                    👤 {user.username}
                                    <span className={styles.arrow} style={{ transform: isDropdownOpen ? 'rotate(180deg)' : 'none' }}>
            ▾
        </span>
                                </button>

                                {isDropdownOpen && (
                                    <div className={styles.dropdownMenu}>
                                        <button onClick={() => { navigate('/admin'); setIsDropdownOpen(false); }}>
                                            <span>📊</span> 进入后台
                                        </button>
                                        <div className={styles.divider}></div>
                                        <button onClick={handleLogout} className={styles.logoutText}>
                                            <span>🚪</span> 退出登录
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <button
                                type="button"
                                className={styles.loginBtn}
                                onClick={() => setIsAuthOpen(true)}
                            >
                                登录
                            </button>
                        )}

                        <button
                            type="button"
                            className={styles.navbarTheme}
                            onClick={toggleTheme}
                            aria-label="切换主题"
                        >
                            {theme === 'light' ? '🌙' : '☀️'}
                        </button>
                    </div>
                </nav>
            </header>

            <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
        </>
    );
}