import Link from 'next/link';
import { Reveal } from '@/components/motion/reveal';

export function AboutSection() {
  return (
    <Reveal >
      <section className="container-main section grid gap-8 md:grid-cols-2">
      <div>
      <p className="eyebrow">About the studio</p>
      <h2 className="heading mt-3">Independent work.<br/>Personal attention.</h2>
      </div>
      <div className="space-y-5 text-muted">
      <p className="leading-relaxed">Maharath is a solo-operated digital service and development studio. I personally handle communication, planning, design and development, keeping the process straightforward.</p>
      <Link href="/about" className="font-semibold text-brand">More about Maharath →</Link>
      </div>
      </section>
    </Reveal>
  );
}
