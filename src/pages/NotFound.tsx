import { Link } from 'react-router-dom';
import styles from '@/pages/NotFound.module.scss';

export default function NotFound() {
    return (
        <div className={`container ${styles.notFound}`}>
            <p className={styles.notFoundCode}>404</p>
            <h1 className={styles.notFoundTitle}>页面走丢了</h1>
            <p className={styles.notFoundDesc}>你访问的地址不存在，或者页面已被移动。</p>
            <Link to="/" className={styles.btn}>回到首页</Link>
        </div>
    );
}