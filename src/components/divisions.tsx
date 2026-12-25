import { Landmark, Code2, Cloud, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { divisions } from '@/lib/site';
import { Reveal } from '@/components/motion/reveal';
const icons=[Landmark,Code2,Cloud];
export function Divisions(){return <div className="grid gap-5 md:grid-cols-3">{divisions.map((d,i)=>{const Icon=icons[i];return <Reveal key={d.slug} delay={i * 0.07} className="h-full">
<article className="panel interactive-card flex h-full flex-col">
<div className="mb-7 flex items-center justify-between">
<span className="rounded-xl bg-blue-50 p-3 text-brand">
<Icon size={24}/>
</span>
<span className="text-xs text-muted">{d.number}</span>
</div>
<h3 className="text-xl font-bold">{d.title}</h3>
<p className="mt-3 text-sm leading-relaxed text-muted">{d.description}</p>
<ul className="my-6 space-y-3 text-sm">{d.items.slice(0,4).map(item=>
<li key={item} className="flex gap-2">
<span className="text-brand">•</span>{item}</li>)}</ul>
<Link className="mt-auto flex items-center gap-2 border-t pt-5 text-sm font-semibold text-brand" href={`/${d.slug}`}>Explore services <ArrowUpRight size={16}/>
</Link>
</article>
</Reveal>})}</div>}
