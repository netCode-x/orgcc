import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from  '@/components/Layout.module.scss';

export default function Layout() {
    const { pathname } = useLocation();

    // 切换路由时回到顶部
    useEffect(() => {
        window.scrollTo({ top: 0 });
    }, [pathname]);

    return (
        <div className={styles.layout}>
            <Navbar />
            <main className={styles.layoutMain}>
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}