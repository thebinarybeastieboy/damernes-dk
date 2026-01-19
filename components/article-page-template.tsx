import { notFound } from 'next/navigation';
import { getContent, ContentType } from '@/lib/content';
import { getArchetype } from '@/lib/archetypes';
import { Container } from '@/components/ui/container';
import { FadeIn } from '@/components/ui/fade-in';
import { TextReveal } from '@/components/ui/text-reveal';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

interface ArticlePageProps {
    type: ContentType | 'archetype';
    slug: string;
    backLink: string;
    backText: string;
}

// Helper to render content that might be a string or an object { title, content }
function getSectionContent(section: string | { title: string; content: string } | undefined): string | null {
    if (!section) return null;
    if (typeof section === 'string') return section;
    return section.content;
}

function getSectionTitle(section: string | { title: string; content: string } | undefined, defaultTitle: string): string {
    if (!section) return defaultTitle;
    if (typeof section === 'string') return defaultTitle;
    return section.title || defaultTitle;
}

export async function ArticlePageTemplate({ type, slug, backLink, backText }: ArticlePageProps) {
    let article: any;
    let imageUrl = '/images/hero.png';

    // Load content based on type
    if (type === 'archetype') {
        article = await getArchetype(slug);
        const archetypeImages: Record<string, string> = {
            'den-opmaerksomme': '/images/hero.png',
            'den-ansvarsbaerende': '/images/responsible.png',
            'den-tilpassede': '/images/adapted.png',
            'den-indre-projektleder': '/images/project_manager.png',
            'den-rolige-overflade': '/images/calm.png',
            'den-selvregulerende': '/images/self_regulating.png',
            'den-foelsomme-navigator': '/images/sensitive.png',
        };
        if (article) imageUrl = archetypeImages[slug] || imageUrl;

    } else {
        article = await getContent(type as ContentType, slug);
    }

    if (!article) {
        notFound();
    }

    const mirrorContent = getSectionContent(article.sections.mirror);
    const shadowContent = getSectionContent(article.sections.shadow);
    const strengthContent = getSectionContent(article.sections.strength);
    const integrationContent = getSectionContent(article.sections.integration);
    const regulationContent = getSectionContent(article.sections.regulation);


    return (
        <article className="min-h-screen bg-stone-900 text-stone-100 font-serif selection:bg-rose-500 selection:text-white overflow-x-hidden">

            {/* Immersive Hero with Overlay Text */}
            <header className="relative h-screen w-full overflow-hidden flex items-end pb-24 md:pb-32 px-6 md:px-12">
                {/* Background Image - Fixed/Parallax feel */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src={imageUrl}
                        alt={article.title}
                        fill
                        className="object-cover opacity-80"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/40 to-transparent mix-blend-multiply"></div>
                    <div className="absolute inset-0 bg-black/20"></div>
                </div>

                {/* Floating Title Overlay */}
                <div className="relative z-10 w-full max-w-7xl mx-auto">
                    <FadeIn>
                        <Link href={backLink} className="inline-block mb-8 text-white/80 font-sans text-xs uppercase tracking-[0.3em] hover:text-white transition-colors border-b border-white/20 hover:border-white pb-1 backdrop-blur-sm">
                            {backText}
                        </Link>
                        <div className="relative">
                            {/* Giant text outline effect behind */}
                            <h1 className="absolute -top-12 md:-top-24 left-0 text-[12vw] md:text-[8rem] lg:text-[10rem] text-transparent stroke-text opacity-20 font-black leading-none pointer-events-none select-none hidden md:block">
                                {article.title}
                            </h1>
                            <h1 className="text-6xl md:text-8xl lg:text-9xl text-stone-50 font-medium tracking-tighter leading-[0.9] drop-shadow-2xl mb-8 md:mb-12 break-words max-w-5xl">
                                <TextReveal delay={0.2} stagger={0.05} duration={0.8}>
                                    {article.title}
                                </TextReveal>
                            </h1>
                        </div>

                        {/* Floating Intro Card */}
                        {(article.sections.entry || article.poetic_entry) && (
                            <div className="bg-white/10 backdrop-blur-md border duration-500 border-white/10 p-8 md:p-12 rounded-t-3xl md:rounded-3xl max-w-2xl text-stone-100/90 shadow-2xl transform translate-y-12 md:translate-y-0">
                                <div className="w-12 h-1 bg-rose-400 mb-8"></div>
                                <div className="text-xl md:text-3xl font-serif italic leading-relaxed">
                                    <TextReveal delay={0.6} stagger={0.01}>
                                        {article.sections.entry || article.poetic_entry}
                                    </TextReveal>
                                </div>
                            </div>
                        )}
                    </FadeIn>
                </div>
            </header>

            {/* Content Flow - Overlay Style */}
            <div className="bg-stone-50 text-stone-900 relative z-20 rounded-t-[3rem] md:rounded-none -mt-12 md:mt-0 pt-24 pb-32">

                {/* Magazine Texture */}
                <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-multiply">
                    <Image src="/images/texture.png" alt="texture" fill className="object-cover" />
                </div>

                <Container className="max-w-6xl relative z-10 px-8">

                    {/* Section 1: The Mirror - Large Editorial Layout */}
                    {mirrorContent && (
                        <section className="mb-32 md:mb-56 grid md:grid-cols-12 gap-12 items-center">
                            <div className="md:col-span-4 md:sticky md:top-32 relative">
                                <FadeIn>
                                    <span className="block text-[10rem] leading-none font-black text-rose-100 absolute -top-20 -left-10 -z-10 select-none">01</span>
                                    <h2 className="text-4xl md:text-6xl font-light font-serif mb-8 text-stone-900 leading-tight">
                                        {getSectionTitle(article.sections.mirror, 'Spejlet')}
                                    </h2>
                                    <div className="w-24 h-[1px] bg-stone-900 mb-8"></div>
                                    <p className="text-stone-500 font-sans text-sm uppercase tracking-widest leading-loose">
                                        Det du genkender<br />uden at ville det.
                                    </p>
                                </FadeIn>
                            </div>
                            <div className="md:col-span-8">
                                <FadeIn delay={0.2}>
                                    <div className="bg-white p-12 md:p-20 shadow-xl shadow-stone-200/50 rounded-tl-[4rem] rounded-br-[4rem] relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-rose-50 rounded-bl-[100%] transition-transform duration-700 group-hover:scale-150"></div>
                                        <div className="prose prose-2xl prose-stone font-serif leading-loose text-stone-800 relative z-10 first-letter:text-8xl first-letter:font-black first-letter:mr-4 first-letter:float-left first-letter:text-stone-200 first-letter:leading-[0.8]">
                                            <p className="whitespace-pre-line">{mirrorContent}</p>
                                        </div>
                                    </div>
                                </FadeIn>
                            </div>
                        </section>
                    )}

                    {/* Section 2: Split Panel (Shadow / Strength) */}
                    {(shadowContent || strengthContent) && (
                        <section className="mb-32 md:mb-56">
                            <div className="grid md:grid-cols-2 gap-8 md:gap-16">
                                {/* Shadow Panel - Dark/Inverted */}
                                {shadowContent && (
                                    <FadeIn delay={0.2} viewport={{ margin: "-10%" }}>
                                        <div className="bg-stone-900 text-stone-300 p-12 md:p-16 h-full rounded-[2rem] relative overflow-hidden">
                                            <span className="absolute top-8 right-8 text-xs font-sans uppercase tracking-[0.3em] text-stone-600 border border-stone-800 px-3 py-1 rounded-full">Skyggen</span>
                                            <h3 className="text-4xl md:text-5xl font-serif text-stone-100 mb-12">
                                                {getSectionTitle(article.sections.shadow, 'Skyggen')}
                                            </h3>
                                            <div className="prose prose-xl prose-invert font-light leading-relaxed">
                                                <p className="whitespace-pre-line">{shadowContent}</p>
                                            </div>
                                        </div>
                                    </FadeIn>
                                )}

                                {/* Strength Panel - Light/Bordered */}
                                {strengthContent && (
                                    <FadeIn delay={0.3} viewport={{ margin: "-10%" }}>
                                        <div className="bg-rose-50 text-stone-900 p-12 md:p-16 h-full rounded-[2rem] relative border border-rose-100">
                                            <span className="absolute top-8 right-8 text-xs font-sans uppercase tracking-[0.3em] text-rose-400 border border-rose-200 px-3 py-1 rounded-full">Styrken</span>
                                            <h3 className="text-4xl md:text-5xl font-serif text-stone-900 mb-12">
                                                {getSectionTitle(article.sections.strength, 'Styrken')}
                                            </h3>
                                            <div className="prose prose-xl prose-stone font-serif leading-relaxed font-medium">
                                                <p className="whitespace-pre-line">{strengthContent}</p>
                                            </div>
                                        </div>
                                    </FadeIn>
                                )}
                            </div>
                        </section>
                    )}

                    {/* Section 3: Integration - Full Width Banner */}
                    {integrationContent && (
                        <section className="mb-32 md:mb-56">
                            <FadeIn viewport={{ margin: "-20%" }}>
                                <div className="relative py-24 md:py-40 px-8 md:px-24 bg-stone-900 rounded-[3rem] overflow-hidden text-center md:text-left">
                                    {/* Background text decoration */}
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] md:text-[20rem] font-black text-white/5 opacity-10 select-none whitespace-nowrap">
                                        INTEGRATION
                                    </div>

                                    <div className="relative z-10 max-w-4xl mx-auto md:mx-0">
                                        <div className="inline-block mb-12">
                                            <h2 className="text-5xl md:text-8xl text-white font-serif tracking-tight leading-none mb-4">
                                                {getSectionTitle(article.sections.integration, 'Integration')}
                                            </h2>
                                            <div className="h-2 bg-gradient-to-r from-rose-500 to-transparent w-full"></div>
                                        </div>

                                        <div className="bg-white/10 backdrop-blur-sm p-8 md:p-16 border border-white/10 rounded-3xl">
                                            <div className="prose prose-2xl prose-invert font-serif font-light leading-loose">
                                                <p className="whitespace-pre-line">{integrationContent}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </FadeIn>
                        </section>
                    )}

                    {/* Section 4: Regulation - Floating text */}
                    {regulationContent && (
                        <section className="mb-32 text-center max-w-3xl mx-auto">
                            <FadeIn>
                                <div className="w-px h-24 bg-rose-400 mx-auto mb-12"></div>
                                <span className="text-rose-400 font-sans text-sm uppercase tracking-[0.4em] mb-8 block">
                                    {getSectionTitle(article.sections.regulation, 'Regulering')}
                                </span>
                                <div className="text-3xl md:text-5xl font-serif italic text-stone-800 leading-tight">
                                    <p className="whitespace-pre-line">{regulationContent}</p>
                                </div>
                                <div className="w-px h-24 bg-rose-400 mx-auto mt-12"></div>
                            </FadeIn>
                        </section>
                    )}

                </Container>

                {/* Footer CTA - Magazine Style */}
                <div className="bg-stone-900 text-stone-400 py-32 md:py-48 px-6 text-center relative overflow-hidden -mb-32 md:-mb-0">
                    <div className="absolute inset-0 z-0 opacity-20">
                        <Image src={imageUrl} alt="" fill className="object-cover grayscale" />
                    </div>
                    <div className="relative z-10">
                        <FadeIn>
                            <h2 className="text-4xl md:text-6xl text-stone-100 font-serif mb-16 max-w-2xl mx-auto">
                                Er du klar til at arbejde dybere med {article.title}?
                            </h2>
                            <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
                                <Button variant="outline" size="lg" className="rounded-full px-12 py-8 text-lg border-stone-500 text-stone-300 hover:bg-white hover:text-stone-900 hover:border-white transition-all duration-300 min-w-[250px]" asChild>
                                    <a href="https://jacobstrachotta.dk/hypnose-uddannelse-og-kursus/" target="_blank" rel="noopener noreferrer">
                                        Uddannelse
                                    </a>
                                </Button>
                                <Button variant="ghost" size="lg" className="text-lg text-stone-400 hover:text-white" asChild>
                                    <a href="https://jacobstrachotta.dk/hypnose-behandling/" target="_blank" rel="noopener noreferrer">
                                        Book en behandling &rarr;
                                    </a>
                                </Button>
                            </div>
                        </FadeIn>
                    </div>
                </div>

            </div>
        </article>
    );
}
