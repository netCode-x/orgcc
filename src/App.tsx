import { Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import PostDetail from '@/pages/PostDetail';
import About from '@/pages/About';
import NotFound from '@/pages/NotFound';
import Admin from "@/pages/Admin.tsx";

export default function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="post/:slug" element={<PostDetail />} />
                <Route path="admin" element={<Admin />} />
                <Route path="about" element={<About />} />
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    );
}