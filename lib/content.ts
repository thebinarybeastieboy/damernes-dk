import { promises as fs } from 'fs';
import path from 'path';

export type ContentType = 'situations' | 'shadows' | 'integration';

export interface Article {
    id: string;
    type: ContentType;
    title: string;
    excerpt?: string;
    sections: {
        entry?: string; // Poetic entry or intro
        mirror?: string;
        shadow?: string;
        strength?: string;
        integration?: string;
        regulation?: string;
        content?: string; // General content for simple articles
    };
    seo: {
        excerpt: string;
        keywords: string[];
    };
    related_archetypes?: string[];
}

export async function getAllContent(type: ContentType): Promise<Article[]> {
    const contentDir = path.join(process.cwd(), 'content', type);
    try {
        const filenames = await fs.readdir(contentDir);
        const articles = await Promise.all(
            filenames
                .filter((name) => name.endsWith('.json'))
                .map(async (name) => {
                    const filePath = path.join(contentDir, name);
                    const fileContent = await fs.readFile(filePath, 'utf8');
                    const data = JSON.parse(fileContent);
                    return { ...data, type } as Article; // Ensure type is injected
                })
        );
        return articles.sort((a, b) => a.title.localeCompare(b.title));
    } catch (e) {
        console.warn(`No content found for type: ${type}`);
        return [];
    }
}

export async function getContent(type: ContentType, slug: string): Promise<Article | null> {
    const contentDir = path.join(process.cwd(), 'content', type);
    try {
        const filePath = path.join(contentDir, `${slug}.json`);
        const fileContent = await fs.readFile(filePath, 'utf8');
        const data = JSON.parse(fileContent);
        return { ...data, type } as Article;
    } catch (error) {
        console.error(`Error loading content: ${type}/${slug}`, error);
        return null;
    }
}
