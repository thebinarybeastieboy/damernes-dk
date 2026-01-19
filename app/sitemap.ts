import { getAllArchetypes } from '@/lib/archetypes';
import { getAllContent } from '@/lib/content';
import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = 'https://damernes.dk';

    // Static pages
    const staticPages = [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 1,
        },
        {
            url: `${baseUrl}/arketyper`,
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: 0.9,
        },
    ];

    // Archetype pages
    const archetypes = await getAllArchetypes();
    const archetypePages = archetypes.map((archetype) => ({
        url: `${baseUrl}/arketyper/${archetype.id}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
    }));

    // Situation pages
    const situations = await getAllContent('situations');
    const situationPages = situations.map((item) => ({
        url: `${baseUrl}/situationer/${item.id}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }));

    // Shadow pages
    const shadows = await getAllContent('shadows');
    const shadowPages = shadows.map((item) => ({
        url: `${baseUrl}/skygger/${item.id}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }));

    // Integration pages
    const integrations = await getAllContent('integration');
    const integrationPages = integrations.map((item) => ({
        url: `${baseUrl}/integration/${item.id}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }));

    return [
        ...staticPages,
        ...archetypePages,
        ...situationPages,
        ...shadowPages,
        ...integrationPages,
    ];
}
