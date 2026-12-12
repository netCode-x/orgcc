export interface Post {
    slug: string;
    title: string;
    summary: string;
    content: string;   // Markdown
    tags: string[];
    date: string;      // ISO
    readingTime: number;
}