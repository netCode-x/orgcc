import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { posts } from '@/data/posts';
import { formatDate } from '@/utils/format';
import styles from  '@/pages/PostDetail.module.scss';

export default function PostDetail() {
    const { slug } = useParams<{ slug: string }>();
    const post = posts.find(p => p.slug === slug);

    if (!post) {
        return (
            <div className="container post-detail post-detail--empty">
                <h1>文章不存在</h1>
                <p>它可能已被删除，或者链接有误。</p>
                <Link to="/" className="btn">返回首页</Link>
            </div>
        );
    }

    return (
        <article className={`container ${styles['postDetail']}`}>
            <header className={styles.postDetail__header}>
                <Link to="/" className={styles.postDetail__back}>← 返回列表</Link>

                <h1 className={styles.postDetail__title}>{post.title}</h1>

                <div className={styles.postDetail__meta}>
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <span aria-hidden="true">·</span>
                    <span>{post.readingTime} 分钟阅读</span>
                </div>

                <ul className={styles.postDetail__tags}>
                    {post.tags.map(tag => (
                        <li key={tag}>#{tag}</li>
                    ))}
                </ul>
            </header>

            <div className={styles.postDetail__back}>
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
            </div>

            <footer className={styles.postDetail__footer}>
                <Link to="/" className="btn">← 返回文章列表</Link>
            </footer>
        </article>
    );
}