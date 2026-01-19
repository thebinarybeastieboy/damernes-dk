import Link from 'next/link';
import Image from 'next/image';
import { getAllArchetypes } from '@/lib/archetypes';
import { Container } from '@/components/ui/container';
import { FadeIn } from '@/components/ui/fade-in';
import { Button } from '@/components/ui/button';
import { TextReveal } from '@/components/ui/text-reveal';

export default async function Home() {
  const archetypes = await getAllArchetypes();

  // Map IDs to specific images
  const archetypeImages: Record<string, string> = {
    'den-opmaerksomme': '/images/hero.png', // Mirror fits well
    'den-ansvarsbaerende': '/images/responsible.png',
    'den-tilpassede': '/images/adapted.png',
    'den-indre-projektleder': '/images/project_manager.png',
    'den-rolige-overflade': '/images/calm.png',
    'den-selvregulerende': '/images/self_regulating.png',
    'den-foelsomme-navigator': '/images/sensitive.png',
  };

  return (
    <div className="bg-stone-50 min-h-screen font-serif selection:bg-rose-200 selection:text-stone-900 overflow-x-hidden">

      {/* Hero Section - Magazine Split */}
      <section className="relative min-h-screen flex flex-col md:flex-row">
        {/* Left: Content */}
        <div className="w-full md:w-1/2 p-12 md:p-24 flex flex-col justify-center relative z-10 order-2 md:order-1">
          <FadeIn duration={1.2}>
            <div className="text-xs font-sans tracking-[0.2em] uppercase text-stone-500 mb-8 md:mb-12">
              Vol. 1 — Foraar 2026
            </div>

            <h1 className="text-[15vw] md:text-[7rem] lg:text-[9rem] leading-[0.85] tracking-tighter text-stone-900 mb-12 uppercase font-medium">
              Det <br />
              <span className="italic font-light text-stone-700 lowercase block ml-12 md:ml-24 -mt-2 md:-mt-4 mb-4">Indre</span>
              Spejl
            </h1>

            <div className="max-w-md ml-2 relative">
              <div className="absolute -left-8 top-0 bottom-0 w-[1px] bg-rose-300 transform scale-y-0 animate-scale-y origin-top"></div>
              <div className="pl-6 border-l border-transparent">
                <p className="text-xl md:text-2xl leading-relaxed text-stone-600 mb-8">
                  <TextReveal delay={0.5}>
                    Dine mentale mønstre er ikke fejl. De er tilpasninger, der engang var nødvendige.
                  </TextReveal>
                </p>

                <FadeIn delay={1.5}>
                  <Button asChild size="lg" className="rounded-full px-10 py-8 text-lg bg-stone-900 text-stone-50 hover:bg-rose-400 hover:text-stone-900 transition-colors duration-500">
                    <Link href="#editorial">Start læsningen</Link>
                  </Button>
                </FadeIn>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Right: Image */}
        <div className="w-full md:w-1/2 relative min-h-[50vh] md:min-h-screen bg-stone-200 order-1 md:order-2">
          <FadeIn delay={0.1} duration={1.5} className="h-full w-full">
            <div className="relative h-full w-full">
              <Image
                src="/images/hero.png"
                alt="Kvinde der ser i spejl"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-stone-900/10 mix-blend-multiply"></div>
              {/* Vertical text */}
              <div className="absolute bottom-12 right-12 text-stone-100/50 mix-blend-overlay text-9xl font-black rotate-180 writing-mode-vertical hidden md:block select-none">
                REFLECTIONS
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Editorial Intro */}
      <section id="editorial" className="py-24 md:py-48 px-6 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-40 mix-blend-multiply pointer-events-none">
          <Image src="/images/texture.png" alt="texture" fill className="object-cover" />
        </div>

        <Container className="relative z-10 max-w-6xl">
          <FadeIn>
            <div className="flex flex-col items-center">
              <p className="text-center text-sm md:text-base font-sans uppercase tracking-[0.3em] text-stone-400 mb-12">
                Redaktionelt
              </p>
              <div className="text-3xl md:text-6xl lg:text-7xl text-center leading-[1.15] text-stone-800 font-light max-w-5xl">
                <TextReveal stagger={0.03} duration={0.8}>
                  Du er den, du skal være.
                </TextReveal>
                <div className="h-4 md:h-8"></div>
                <span className="italic font-normal text-stone-900">
                  <TextReveal delay={0.8} stagger={0.03}>
                    Omfavn dine indre mørke og lyse sider.
                  </TextReveal>
                </span>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* Index via Broken Grid */}
      <section className="py-24 md:py-32 bg-stone-50 overflow-hidden">
        <Container className="max-w-none px-6 md:px-12">
          <FadeIn className="mb-24 md:mb-32 px-4 md:px-0 relative">
            <h2 className="text-[15vw] md:text-[20rem] leading-[0.8] text-stone-200 select-none font-bold tracking-tighter absolute -top-20 md:-top-40 -left-10 md:-left-20 -z-10 opacity-50">
              Index
            </h2>
            <div className="text-xl font-sans uppercase tracking-[0.2em] border-b border-stone-900 pb-4 inline-block">
              Arketyperne
            </div>
          </FadeIn>

          <div className="space-y-32 md:space-y-48">
            {archetypes.map((archetype, index) => (
              <FadeIn key={archetype.id} delay={0.2} viewport={{ margin: "-10%" }}>
                <div className={`relative flex flex-col md:flex-row gap-12 md:gap-32 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>

                  {/* Text Column */}
                  <div className="w-full md:w-5/12 z-10 mix-blend-multiply">
                    <div className="flex items-baseline gap-4 mb-4 text-rose-400 font-sans text-sm md:text-base font-bold uppercase tracking-widest">
                      Arketype 0{index + 1}
                    </div>
                    <h3 className="text-5xl md:text-7xl lg:text-8xl text-stone-900 mb-6 md:mb-8 leading-[0.9] tracking-tight hover:italic transition-all duration-500">
                      <Link href={`/arketyper/${archetype.id}`}>
                        {archetype.title}
                      </Link>
                    </h3>
                    <div className="w-16 md:w-24 h-[1px] md:h-[2px] bg-stone-900 mb-6 md:mb-8"></div>
                    <p className="text-xl md:text-2xl text-stone-600 leading-relaxed mb-8 md:mb-12 max-w-md font-serif italic">
                      {archetype.poetic_entry}
                    </p>
                    <Link href={`/arketyper/${archetype.id}`} className="group inline-flex items-center gap-4 text-xs md:text-sm font-sans uppercase tracking-[0.2em] text-stone-900 transition-colors">
                      <span className="w-8 h-[1px] bg-stone-900 group-hover:w-16 transition-all duration-300"></span>
                      Læs Portrættet
                    </Link>
                  </div>

                  {/* Image Column */}
                  <div className="w-full md:w-6/12 relative h-[50vh] md:h-[90vh] mt-8 md:mt-0">
                    <Link href={`/arketyper/${archetype.id}`} className="block h-full w-full overflow-hidden group relative">
                      {/* No overlay, image is fully visible */}
                      <div className="relative h-full w-full transform group-hover:scale-105 transition-transform duration-[2s] ease-out">
                        <Image
                          src={archetypeImages[archetype.id] || '/images/hero.png'}
                          alt={archetype.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 60vw"
                        />
                      </div>
                      {/* Floating decorative Number - Visible but subtle */}
                      <div className={`absolute ${index % 2 === 0 ? '-right-12 top-24' : '-left-12 bottom-24'} text-[6rem] md:text-[10rem] text-transparent stroke-text font-black z-30 opacity-50 transition-opacity duration-700 hidden md:block pointer-events-none`}>
                        {index + 1}
                      </div>
                    </Link>
                  </div>

                </div>
              </FadeIn>
            ))}
          </div>

        </Container>
      </section>

      {/* Footer - Minimal */}
      <footer className="py-24 md:py-32 bg-stone-900 text-stone-400 border-t border-stone-800">
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-start">
            <div className="mb-12 md:mb-0">
              <h2 className="text-4xl md:text-6xl text-stone-100 font-serif mb-8 md:mb-12 tracking-tight">
                Det Indre Spejl
              </h2>
              <div className="flex flex-col gap-4 text-stone-500 font-sans uppercase tracking-widest text-sm">
                <Link href="/" className="hover:text-stone-300 transition-colors">Forside</Link>
                <Link href="#arketyper" className="hover:text-stone-300 transition-colors">Index</Link>
                <Link href="https://jacobstrachotta.dk" className="hover:text-stone-300 transition-colors">Jacob Strachotta</Link>
              </div>
            </div>
            <div className="mt-8 md:mt-0 text-right">
              <p className="text-xs font-sans uppercase tracking-widest mb-4 text-stone-600">Chefredaktør</p>
              <p className="text-stone-200 text-2xl font-serif italic mb-8">Jacob Strachotta</p>
              <p className="text-stone-600 text-sm max-w-xs ml-auto">
                &copy; 2026. Alle rettigheder forbeholdes.
              </p>
            </div>
          </div>
        </Container>
      </footer>

    </div>
  );
}
