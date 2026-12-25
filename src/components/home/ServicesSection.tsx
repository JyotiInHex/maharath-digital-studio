import { Divisions } from '@/components/divisions';
import { Reveal } from '@/components/motion/reveal';

export function ServicesSection() {
  return (
    <Reveal >
      <section className="section border-y bg-slate-50">
      <div className="container-main">
      <p className="eyebrow">What I do</p>
      <h2 className="heading mb-8 mt-3">Three ways to help.</h2>
      <Divisions/>
      </div>
      </section>
    </Reveal>
  );
}
