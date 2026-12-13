import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

interface User {
    username: string;
}

interface AuthContextType {
    user: User | null;
    login: (username: string, password: string) => { success: boolean; message: string };
    register: (username: string, password: string) => { success: boolean; message: string };
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const USER_STORAGE_KEY = 'blog-current-user';
const MOCK_DB_KEY = 'blog-mock-users';

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);

    // 初始化时读取本地存储的登录状态
    useEffect(() => {
        const saved = localStorage.getItem(USER_STORAGE_KEY);
        if (saved) {
            try { setUser(JSON.parse(saved)); } catch (e) {}
        }
    }, []);

    // 模拟获取后端数据库
    const getUsers = () => {
        try {
            return JSON.parse(localStorage.getItem(MOCK_DB_KEY) || '[]');
        } catch {
            return [];
        }
    };

    const register = (username: string, password: string) => {
        if (!username || !password) return { success: false, message: '用户名和密码不能为空' };

        const users = getUsers();
        if (users.find((u: any) => u.username === username)) {
            return { success: false, message: '该用户名已被注册' };
        }

        // 保存到模拟数据库
        users.push({ username, password });
        localStorage.setItem(MOCK_DB_KEY, JSON.stringify(users));

        // 注册成功后自动登录
        const newUser = { username };
        setUser(newUser);
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(newUser));
        return { success: true, message: '注册成功' };
    };

    const login = (username: string, password: string) => {
        const users = getUsers();
        const validUser = users.find((u: any) => u.username === username && u.password === password);

        if (validUser) {
            const newUser = { username };
            setUser(newUser);
            localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(newUser));
            return { success: true, message: '登录成功' };
        }
        return { success: false, message: '用户名或密码错误' };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem(USER_STORAGE_KEY);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth 必须在 AuthProvider 内部使用');
    return ctx;
}