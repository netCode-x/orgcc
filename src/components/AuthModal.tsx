import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import styles from '@/components/AuthModal.module.scss';

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: Props) {
    const [isLoginTab, setIsLoginTab] = useState(true);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const { login, register } = useAuth();

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        const result = isLoginTab
            ? login(username, password)
            : register(username, password);

        if (result.success) {
            setUsername('');
            setPassword('');
            onClose(); // 成功则关闭弹窗
        } else {
            setError(result.message);
        }
    };

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={e => e.stopPropagation()}>
                <button className={styles.closeBtn} onClick={onClose}>×</button>

                <div className={styles.tabs}>
                    <button className={isLoginTab ? styles.active : ''} onClick={() => setIsLoginTab(true)}>登录</button>
                    <button className={!isLoginTab ? styles.active : ''} onClick={() => setIsLoginTab(false)}>注册</button>
                </div>

                <form onSubmit={handleSubmit} className={styles.form}>
                    {error && <p className={styles.error}>{error}</p>}
                    <input
                        type="text"
                        placeholder="用户名"
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder="密码"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />
                    <button type="submit" className="btn" style={{ marginTop: '16px', width: '100%' }}>
                        {isLoginTab ? '登 录' : '注 册'}
                    </button>
                </form>
            </div>
        </div>
    );
}