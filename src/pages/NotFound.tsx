import { Link } from 'react-router-dom';
import './NotFound.scss';

export default function NotFound() {
    return (
        <div className="container not-found">
            <p className="not-found__code">404</p>
            <h1 className="not-found__title">页面走丢了</h1>
            <p className="not-found__desc">你访问的地址不存在，或者页面已被移动。</p>
            <Link to="/" className="btn">回到首页</Link>
        </div>
    );
}