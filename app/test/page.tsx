import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { FadeIn } from '@/components/ui/fade-in';

export default function DesignSystemTest() {
    return (
        <div className="py-20 space-y-20">
            <Container>
                <FadeIn>
                    <h1 className="text-5xl mb-6">Det indre spejl</h1>
                    <p className="text-xl text-stone-800 leading-relaxed mb-8">
                        Dette er en test af typografi og layout. Teksten skal være nem at læse,
                        og farverne skal være varme og rolige. Vi tester her
                        <span className="font-bold"> fed tekst</span>,
                        <span className="italic"> kursiv tekst</span> og forskellige overskrifter.
                    </p>
                </FadeIn>

                <FadeIn delay={0.2} className="space-y-8">
                    <h2 className="text-3xl text-stone-800">Farvepalette</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="h-24 rounded-lg bg-stone-50 border border-stone-200 flex items-center justify-center">Stone 50</div>
                        <div className="h-24 rounded-lg bg-stone-100 flex items-center justify-center">Stone 100</div>
                        <div className="h-24 rounded-lg bg-stone-200 flex items-center justify-center">Stone 200</div>
                        <div className="h-24 rounded-lg bg-stone-800 text-stone-50 flex items-center justify-center">Stone 800</div>

                        <div className="h-24 rounded-lg bg-rose-100 flex items-center justify-center">Rose 100</div>
                        <div className="h-24 rounded-lg bg-rose-300 flex items-center justify-center">Rose 300</div>
                        <div className="h-24 rounded-lg bg-sage-200 flex items-center justify-center">Sage 200</div>
                        <div className="h-24 rounded-lg bg-sage-300 flex items-center justify-center">Sage 300</div>
                    </div>
                </FadeIn>

                <FadeIn delay={0.4} className="space-y-8 mt-12">
                    <h2 className="text-3xl text-stone-800">Knapper</h2>
                    <div className="flex flex-wrap gap-4 items-center">
                        <Button variant="primary">Primary Button</Button>
                        <Button variant="secondary">Secondary Button</Button>
                        <Button variant="outline">Outline Button</Button>
                        <Button variant="ghost">Ghost Button</Button>
                    </div>
                    <div className="flex flex-wrap gap-4 items-center">
                        <Button size="sm">Small</Button>
                        <Button size="md">Medium</Button>
                        <Button size="lg">Large</Button>
                    </div>
                </FadeIn>
            </Container>
        </div>
    );
}
