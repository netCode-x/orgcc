import { Link } from 'react-router-dom';
import type { Post } from '@/types';
import { formatDate } from '@/utils/format';
import './PostCard.scss';

export default function PostCard({ post }: { post: Post }) {
    return (
        <article className="post-card">
            <div className="post-card__meta">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span aria-hidden="true">·</span>
                <span>{post.readingTime} 分钟阅读</span>
            </div>

            <h2 className="post-card__title">
                <Link to={`/post/${post.slug}`}>{post.title}</Link>
            </h2>

            <p className="post-card__summary">{post.summary}</p>

            <ul className="post-card__tags">
                {post.tags.map(tag => (
                    <li key={tag}>#{tag}</li>
                ))}
            </ul>
        </article>
    );
}