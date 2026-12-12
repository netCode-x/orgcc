import { Link } from 'react-router-dom';
import type { Post } from '@/types';
import { formatDate } from '@/utils/format';
import styles from  '@/components/PostCard.module.scss';

export default function PostCard({ post }: { post: Post }) {
    return (
        <article className={styles.postCard}>
            <div className={styles.postCard__meta}>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span aria-hidden="true">·</span>
                <span>{post.readingTime} 分钟阅读</span>
            </div>

            <h2 className={styles.postCard__title}>
                <Link to={`/post/${post.slug}`}>{post.title}</Link>
            </h2>

            <p className={styles.postCard__summary}>{post.summary}</p>

            <ul className={styles.postCard__tags}>
                {post.tags.map(tag => (
                    <li key={tag}>#{tag}</li>
                ))}
            </ul>
        </article>
    );
}