import { useMemo, useState, useEffect } from 'react'; // 👈 引入了 useEffect
import PostCard from '@/components/PostCard';
import { posts as initialPosts } from '@/data/posts'; // 👈 换个名字引入，避免冲突
import styles from '@/pages/Home.module.scss';

const PAGE_SIZE = 5; // 👈 配置每页显示的文章数量（你可以改成 6 或 8 等）

export default function Home() {
    const [keyword, setKeyword] = useState('');
    const [activeTag, setActiveTag] = useState<string | null>(null);

    // 👇 新增：页码状态
    const [currentPage, setCurrentPage] = useState(1);

    // 👇 新增：兼容后台修改的数据
    const [posts, setPosts] = useState(initialPosts);
    useEffect(() => {
        const saved = localStorage.getItem('blog_admin_posts');
        if (saved) {
            setPosts(JSON.parse(saved));
        }
    }, []);

    const allTags = useMemo(
        () => Array.from(new Set(posts.flatMap(p => p.tags))),
        [posts] // 👈 依赖项加上 posts
    );

    const filteredPosts = useMemo(() => {
        const k = keyword.trim().toLowerCase();
        return posts
            .filter(p => (activeTag ? p.tags.includes(activeTag) : true))
            .filter(p =>
                k
                    ? p.title.toLowerCase().includes(k) ||
                    p.summary.toLowerCase().includes(k) ||
                    p.tags.some(t => t.toLowerCase().includes(k))
                    : true
            )
            .sort((a, b) => +new Date(b.date) - +new Date(a.date));
    }, [keyword, activeTag, posts]); // 👈 依赖项加上 posts

    // 👇 新增：当用户改变搜索词或切换标签时，自动回到第一页
    useEffect(() => {
        setCurrentPage(1);
    }, [keyword, activeTag]);

    // 👇 新增：计算当前页应该显示的文章
    const currentPosts = useMemo(() => {
        const startIndex = (currentPage - 1) * PAGE_SIZE;
        return filteredPosts.slice(startIndex, startIndex + PAGE_SIZE);
    }, [filteredPosts, currentPage]);

    // 👇 新增：计算总页数
    const totalPages = Math.ceil(filteredPosts.length / PAGE_SIZE);

    return (
        <div className={`container ${styles.home}`}>
            <section className={styles.homeHero}>
                <p className={styles.homeHello}>👋 Hi，我是 Alex</p>
                <h1 className={styles.homeTitle}>记录思考，分享代码</h1>
                <p className={styles.homeDesc}>
                    这里是我关于前端开发、工程化与个人成长的一些笔记，目前共 {posts.length} 篇。
                </p>
            </section>
            <section className={styles.homeToolbar}>
                <input
                    className={styles.homeSearch}
                    type="search"
                    placeholder="搜索标题、摘要或标签…"
                    value={keyword}
                    onChange={e => setKeyword(e.target.value)}
                />

                <div className={styles.homeTags}>
                    <button
                        type="button"
                        className={activeTag === null ? `${styles.homeTag} ${styles.isActive}` : styles.homeTag}
                        onClick={() => setActiveTag(null)}
                    >
                        全部
                    </button>

                    {allTags.map(tag => (
                        <button
                            key={tag}
                            type="button"
                            className={activeTag === tag ? `${styles.homeTag} ${styles.isActive}` : styles.homeTag}
                            onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                        >
                            #{tag}
                        </button>
                    ))}
                </div>
            </section>

            {/* 👇 修改点：把 filteredPosts 换成 currentPosts 进行渲染 */}
            <section className={styles.homeList}>
                {currentPosts.length > 0 ? (
                    currentPosts.map(post => <PostCard key={post.slug} post={post} />)
                ) : (
                    <p className={styles.homeEmpty}>没有找到匹配的文章，换个关键词试试～</p>
                )}
            </section>

            {/* 👇 新增：底部渲染分页器 */}
            {totalPages > 1 && (
                <div className={styles.pagination}>
                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(prev => prev - 1)}
                    >
                        上一页
                    </button>

                    {/* 生成页码按钮 */}
                    {Array.from({ length: totalPages }).map((_, index) => (
                        <button
                            key={index + 1}
                            className={currentPage === index + 1 ? styles.activePage : ''}
                            onClick={() => setCurrentPage(index + 1)}
                        >
                            {index + 1}
                        </button>
                    ))}

                    <button
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(prev => prev + 1)}
                    >
                        下一页
                    </button>
                </div>
            )}
        </div>
    );
}