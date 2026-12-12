import { useMemo, useState } from 'react';
import PostCard from '@/components/PostCard';
import { posts } from '@/data/posts';
import './Home.scss';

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
        <div className="container home">
            <section className="home__hero">
                <p className="home__hello">👋 Hi，我是 Alex</p>
                <h1 className="home__title">记录思考，分享代码</h1>
                <p className="home__desc">
                    这里是我关于前端开发、工程化与个人成长的一些笔记，目前共 {posts.length} 篇。
                </p>
            </section>

            <section className="home__toolbar">
                <input
                    className="home__search"
                    type="search"
                    placeholder="搜索标题、摘要或标签…"
                    value={keyword}
                    onChange={e => setKeyword(e.target.value)}
                />

                <div className="home__tags">
                    <button
                        type="button"
                        className={activeTag === null ? 'home__tag is-active' : 'home__tag'}
                        onClick={() => setActiveTag(null)}
                    >
                        全部
                    </button>
                    {allTags.map(tag => (
                        <button
                            key={tag}
                            type="button"
                            className={activeTag === tag ? 'home__tag is-active' : 'home__tag'}
                            onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                        >
                            #{tag}
                        </button>
                    ))}
                </div>
            </section>

            <section className="home__list">
                {filteredPosts.length > 0 ? (
                    filteredPosts.map(post => <PostCard key={post.slug} post={post} />)
                ) : (
                    <p className="home__empty">没有找到匹配的文章，换个关键词试试～</p>
                )}
            </section>
        </div>
    );
}