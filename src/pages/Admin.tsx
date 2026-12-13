import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { posts as initialPosts } from '@/data/posts'; // 引入初始数据
import type { Post } from '@/types';
import styles from './Admin.module.scss';

const STORAGE_KEY = 'blog_admin_posts';

export default function Admin() {
    const { user } = useAuth();
    const navigate = useNavigate();

    // 视图状态：'list' 列表页 | 'edit' 编辑/新建页
    const [view, setView] = useState<'list' | 'edit'>('list');

    // 文章数据状态
    const [posts, setPosts] = useState<Post[]>([]);
    // 当前正在编辑的文章（如果是新建，则为空模板）
    const [editingPost, setEditingPost] = useState<Post | null>(null);

    // 1. 初始化数据：优先从 localStorage 读取，如果没有则使用默认的 posts
    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            setPosts(JSON.parse(saved));
        } else {
            setPosts(initialPosts);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(initialPosts));
        }
    }, []);

    // 路由守卫
    useEffect(() => {
        if (!user) navigate('/');
    }, [user, navigate]);

    if (!user) return null;

    // 2. 保存文章（新建或更新）
    const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!editingPost) return;

        let newPosts;
        const isExist = posts.find(p => p.slug === editingPost.slug);

        if (isExist) {
            // 更新
            newPosts = posts.map(p => p.slug === editingPost.slug ? editingPost : p);
        } else {
            // 新建（生成一个简单的 slug，补充当前日期）
            const newPost = {
                ...editingPost,
                slug: editingPost.title.trim().toLowerCase().replace(/\s+/g, '-') || `post-${Date.now()}`,
                date: new Date().toISOString().split('T')[0]
            };
            newPosts = [newPost, ...posts];
        }

        setPosts(newPosts);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newPosts));
        setView('list');
        setEditingPost(null);
    };

    // 3. 删除文章
    const handleDelete = (slug: string) => {
        if (window.confirm('确定要删除这篇文章吗？')) {
            const newPosts = posts.filter(p => p.slug !== slug);
            setPosts(newPosts);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(newPosts));
        }
    };

    // 打开新建表单
    const openNewForm = () => {
        setEditingPost({
            slug: '', title: '', summary: '', content: '', tags: [], date: '', readingTime: 5
        });
        setView('edit');
    };

    // 打开编辑表单
    const openEditForm = (post: Post) => {
        setEditingPost({ ...post });
        setView('edit');
    };

    // ================= 渲染：列表视图 =================
    if (view === 'list') {
        return (
            <div className={`container ${styles.admin}`}>
                <div className={styles.header}>
                    <h1>📊 文章管理</h1>
                    <button className="btn" onClick={openNewForm}>➕ 新建文章</button>
                </div>

                <div className={styles.tableContainer}>
                    <table className={styles.table}>
                        <thead>
                        <tr>
                            <th>标题</th>
                            <th>发布时间</th>
                            <th>标签</th>
                            <th>操作</th>
                        </tr>
                        </thead>
                        <tbody>
                        {posts.map(post => (
                            <tr key={post.slug}>
                                <td className={styles.titleCell}>{post.title}</td>
                                <td>{post.date}</td>
                                <td>{post.tags.map(t => `#${t}`).join(' ')}</td>
                                <td className={styles.actions}>
                                    <button onClick={() => openEditForm(post)}>编辑</button>
                                    <button onClick={() => handleDelete(post.slug)} className={styles.deleteBtn}>删除</button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
        );
    }

    // ================= 渲染：编辑/新建视图 =================
    return (
        <div className={`container ${styles.admin}`}>
            <div className={styles.header}>
                <h1>{editingPost?.slug ? '✏️ 编辑文章' : '📝 新建文章'}</h1>
                <button className={styles.cancelBtn} onClick={() => setView('list')}>返回列表</button>
            </div>

            <form onSubmit={handleSave} className={styles.editForm}>
                <div className={styles.formGroup}>
                    <label>标题</label>
                    <input
                        type="text"
                        required
                        value={editingPost?.title || ''}
                        onChange={e => setEditingPost({ ...editingPost!, title: e.target.value })}
                    />
                </div>
                <div className={styles.formGroup}>
                    <label>摘要</label>
                    <input
                        type="text"
                        required
                        value={editingPost?.summary || ''}
                        onChange={e => setEditingPost({ ...editingPost!, summary: e.target.value })}
                    />
                </div>
                <div className={styles.formGroup}>
                    <label>标签 (用逗号分隔)</label>
                    <input
                        type="text"
                        value={editingPost?.tags.join(', ') || ''}
                        onChange={e => setEditingPost({
                            ...editingPost!,
                            tags: e.target.value.split(',').map(t => t.trim()).filter(Boolean)
                        })}
                    />
                </div>
                <div className={styles.formGroup}>
                    <label>阅读时长 (分钟)</label>
                    <input
                        type="number"
                        value={editingPost?.readingTime || 5}
                        onChange={e => setEditingPost({ ...editingPost!, readingTime: Number(e.target.value) })}
                    />
                </div>
                <div className={styles.formGroup}>
                    <label>正文内容 (支持 Markdown)</label>
                    <textarea
                        rows={15}
                        required
                        value={editingPost?.content || ''}
                        onChange={e => setEditingPost({ ...editingPost!, content: e.target.value })}
                    />
                </div>

                <div className={styles.formActions}>
                    <button type="submit" className="btn">保存文章</button>
                </div>
            </form>
        </div>
    );
}