import Link from 'next/link';
import { ArrowUpRight, Globe, Smartphone, Layers, FileText, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/motion/reveal';

export function Hero() {
  return (
    <Reveal immediate>
      <section className="container-main grid items-center gap-12 py-20 md:grid-cols-2 md:py-28">
      <div>
      <p className="eyebrow">Independent digital studio · Assam</p>
      <h1 className="mt-5 text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl">Digital work.<br/>Made <span className="text-brand">simple.</span>
      </h1>
      <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">From everyday online services to websites, mobile apps and software — practical digital solutions for individuals and businesses.</p>
      <div className="mt-8 flex flex-wrap gap-3">
      <Button asChild>
      <Link href="/services">Explore services <ArrowUpRight size={16}/>
      </Link>
      </Button>
      <Button asChild variant="outline">
      <Link href="/start-project">Start a project</Link>
      </Button>
      </div>
      <p className="mt-7 flex items-center gap-2 text-sm text-muted">
      <span className="h-2 w-2 rounded-full bg-emerald-500"/> Direct communication. Personal attention.</p>
      </div>
      <div className="rounded-3xl border border-blue-100 bg-slate-50 p-5 sm:p-8">
      <div className="mb-5 flex items-center justify-between text-xs font-semibold text-muted">
      <span>MAHARATH / DIGITAL STUDIO</span>
      <span>01 — 03</span>
      </div>
      <div className="grid grid-cols-2 gap-3">{[{Icon:Globe,title:'Websites',sub:'Design & build'},{Icon:Smartphone,title:'Mobile apps',sub:'Digital products'},{Icon:FileText,title:'Digital services',sub:'Everyday assistance'},{Icon:Layers,title:'Software',sub:'Business solutions'}].map(({Icon,title,sub})=>
      <div key={title} className="rounded-xl border bg-white p-5">
      <Icon className="mb-8 text-brand" size={28}/>
      <strong className="block text-sm">{title}</strong>
      <span className="text-xs text-muted">{sub}</span>
      </div>)}</div>
      <div className="mt-4 flex items-center gap-2 rounded-xl bg-brand p-4 text-sm text-white">
      <CheckCircle2 size={18}/> One studio. Multiple solutions.</div>
      </div>
      </section>
    </Reveal>
  );
}
