import Link from 'next/link';
import { getAllArchetypes } from '@/lib/archetypes';
import { Container } from '@/components/ui/container';
import { FadeIn } from '@/components/ui/fade-in';
import { Button } from '@/components/ui/button';

export const metadata = {
    title: 'De 7 Arketyper | Det indre spejl',
    description: 'Udforsk de 7 kvindelige arketyper. Find dit spejl, forstå din skygge og integrer din styrke.',
};

export default async function ArchetypesIndexPage() {
    const archetypes = await getAllArchetypes();

    return (
        <div className="py-20 bg-stone-50 min-h-screen">
            <Container>
                <FadeIn>
                    <h1 className="text-5xl md:text-6xl font-serif text-stone-900 mb-8 tracking-tight">
                        De 7 Arketyper
                    </h1>
                    <p className="text-xl text-stone-600 max-w-2xl mb-16 leading-relaxed font-serif">
                        Arketyperne er tilstande, ikke identiteter. De kan være aktive samtidigt og skifte over tid.
                        Klik dig ind og find det spejl, du har brug for i dag.
                    </p>
                </FadeIn>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {archetypes.map((archetype, index) => (
                        <FadeIn key={archetype.id} delay={index * 0.1}>
                            <Link href={`/arketyper/${archetype.id}`} className="group block h-full">
                                <article className="bg-white p-8 rounded-2xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
                                    <h2 className="text-2xl font-serif text-stone-800 mb-4 group-hover:text-rose-400 transition-colors">
                                        {archetype.title}
                                    </h2>
                                    <p className="text-stone-600 italic mb-6 flex-grow">
                                        {archetype.poetic_entry}
                                    </p>
                                    <span className="text-stone-400 text-sm font-medium uppercase tracking-widest group-hover:text-stone-800 transition-colors">
                                        Læs mere →
                                    </span>
                                </article>
                            </Link>
                        </FadeIn>
                    ))}
                </div>

                <FadeIn className="mt-20 text-center" delay={0.8}>
                    <Link href="/" className="text-stone-500 hover:text-stone-800 transition-colors border-b border-stone-300 pb-1">
                        Tilbage til forsiden
                    </Link>
                </FadeIn>
            </Container>
        </div>
    );
}
