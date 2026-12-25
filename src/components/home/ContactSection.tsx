import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/motion/reveal';

export function ContactSection() {
  return (
    <Reveal >
      <section className="container-main pb-16">
      <div className="rounded-2xl bg-ink p-8 text-white md:p-12">
      <h2 className="text-3xl font-bold">Have something in mind?</h2>
      <p className="my-4 text-slate-300">Let's discuss your digital service or next project.</p>
      <Button asChild>
      <Link href="/contact">Get in touch</Link>
      </Button>
      </div>
      </section>
    </Reveal>
  );
}
