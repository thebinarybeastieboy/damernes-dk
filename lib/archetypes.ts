import { promises as fs } from 'fs';
import path from 'path';

export interface ArchetypeSection {
    title: string;
    content: string;
}

export interface Archetype {
    id: string;
    title: string;
    poetic_entry: string;
    sections: {
        mirror: ArchetypeSection;
        shadow: ArchetypeSection;
        strength: ArchetypeSection;
        integration: ArchetypeSection;
        regulation: ArchetypeSection;
    };
    seo: {
        excerpt: string;
        keywords: string[];
    };
}

const contentDir = path.join(process.cwd(), 'content/archetypes');

export async function getAllArchetypes(): Promise<Archetype[]> {
    const filenames = await fs.readdir(contentDir);
    const archetypes = await Promise.all(
        filenames
            .filter((name) => name.endsWith('.json'))
            .map(async (name) => {
                const filePath = path.join(contentDir, name);
                const fileContent = await fs.readFile(filePath, 'utf8');
                return JSON.parse(fileContent) as Archetype;
            })
    );

    // Sort optionally by ID or another criteria if needed
    return archetypes.sort((a, b) => a.title.localeCompare(b.title));
}

export async function getArchetype(slug: string): Promise<Archetype | null> {
    try {
        const filePath = path.join(contentDir, `${slug}.json`);
        const fileContent = await fs.readFile(filePath, 'utf8');
        return JSON.parse(fileContent) as Archetype;
    } catch (error) {
        console.error(`Error loading archetype: ${slug}`, error);
        return null;
    }
}
