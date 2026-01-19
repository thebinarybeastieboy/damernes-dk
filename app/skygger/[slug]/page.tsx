import { getAllContent, getContent } from '@/lib/content';
import { ArticlePageTemplate } from '@/components/article-page-template';
import { Metadata } from 'next';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    const articles = await getAllContent('shadows');
    return articles.map((article) => ({
        slug: article.id,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const article = await getContent('shadows', slug);

    if (!article) {
        return { title: 'Skygge ikke fundet' };
    }

    return {
        title: `${article.title} | Det indre spejl`,
        description: article.seo.excerpt,
        keywords: article.seo.keywords,
    };
}

export default async function ShadowPage({ params }: Props) {
    const { slug } = await params;
    return <ArticlePageTemplate type="shadows" slug={slug} backLink="/" backText="Tilbage til forsiden" />;
}
