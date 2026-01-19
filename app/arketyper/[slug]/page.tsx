import { getAllArchetypes, getArchetype } from '@/lib/archetypes';
import { ArticlePageTemplate } from '@/components/article-page-template';
import { Metadata } from 'next';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    const archetypes = await getAllArchetypes();
    return archetypes.map((archetype) => ({
        slug: archetype.id,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const archetype = await getArchetype(slug);

    if (!archetype) {
        return { title: 'Arketype ikke fundet' };
    }

    return {
        title: `${archetype.title} | Det Indre Spejl`,
        description: archetype.seo.excerpt,
        keywords: archetype.seo.keywords,
    };
}

export default async function ArchetypePage({ params }: Props) {
    const { slug } = await params;
    return <ArticlePageTemplate type="archetype" slug={slug} backLink="/" backText="Tilbage til forsiden" />;
}
