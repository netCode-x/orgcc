import styles from  '@/pages/About.module.scss';

const skills = ['React', 'TypeScript', 'SCSS', 'Vite', 'Node.js', '工程化'];

export default function About() {
    return (
        <div className={`container ${styles.about}`}>
            <div className={styles.about__avatar}>A</div>

            <h1 className={styles.about__title}>关于我</h1>
            <p className={styles.about__text}>
                你好，我是 Alex，一名前端开发者。日常工作是写 React 和 TypeScript，
                业余时间喜欢折腾构建工具与设计系统。
            </p>
            <p className={styles.about__text}>
                这个博客是我的第二个大脑，用来沉淀技术笔记和阶段性的思考。
                如果这里的内容帮到了你，欢迎通过下面的方式联系我。
            </p>

            <section className={styles.about__section}>
                <h2>技能栈</h2>
                <ul className={styles.about__skills}>
                    {skills.map(skill => (
                        <li key={skill}>{skill}</li>
                    ))}
                </ul>
            </section>

            <section className={styles.about__section}>
                <h2>联系方式</h2>
                <ul className={styles.about__contacts}>
                    <li><span>GitHub</span><a href="https://github.com" target="_blank" rel="noreferrer">github.com/alex</a></li>
                    <li><span>Email</span><a href="mailto:hello@example.com">hello@example.com</a></li>
                    <li><span>Twitter</span><a href="https://twitter.com" target="_blank" rel="noreferrer">@alex_dev</a></li>
                </ul>
            </section>
        </div>
    );
}