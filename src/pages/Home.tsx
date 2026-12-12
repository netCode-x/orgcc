import { useMemo, useState } from 'react';
import PostCard from '@/components/PostCard';
import { posts } from '@/data/posts';
import styles from '@/pages/Home.module.scss';

export default function Home() {
    const [keyword, setKeyword] = useState('');
    const [activeTag, setActiveTag] = useState<string | null>(null);

    const allTags = useMemo(
        () => Array.from(new Set(posts.flatMap(p => p.tags))),
        []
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
    }, [keyword, activeTag]);

    return (
        <div className={`container ${styles.home}`}>
            {/* 1. 全部改为驼峰：homeHero, homeHello, homeTitle, homeDesc */}
            <section className={styles.homeHero}>
                <p className={styles.homeHello}>👋 Hi，我是 Alex</p>
                <h1 className={styles.homeTitle}>记录思考，分享代码</h1>
                <p className={styles.homeDesc}>
                    这里是我关于前端开发、工程化与个人成长的一些笔记，目前共 {posts.length} 篇。
                </p>
            </section>

            {/* 2. 改为驼峰：homeToolbar */}
            <section className={styles.homeToolbar}>
                {/* 3. 改为驼峰：homeSearch */}
                <input
                    className={styles.homeSearch}
                    type="search"
                    placeholder="搜索标题、摘要或标签…"
                    value={keyword}
                    onChange={e => setKeyword(e.target.value)}
                />

                {/* 4. 改为驼峰：homeTags */}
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

            {/* 7. 改为驼峰：homeList, homeEmpty */}
            <section className={styles.homeList}>
                {filteredPosts.length > 0 ? (
                    filteredPosts.map(post => <PostCard key={post.slug} post={post} />)
                ) : (
                    <p className={styles.homeEmpty}>没有找到匹配的文章，换个关键词试试～</p>
                )}
            </section>
        </div>
    );
}