import CtaSection from '../components/landing/CtaSection';
import DemoSection from '../components/landing/DemoSection';
import Hero from '../components/landing/Hero';

export default function Home() {
  return (
    <main>
      <Hero />
      <DemoSection />
      <CtaSection />
      <footer className="px-4 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-center text-sm text-slate-400">
        Hecho por Brian David Perez Herrera
      </footer>
    </main>
  );
}
