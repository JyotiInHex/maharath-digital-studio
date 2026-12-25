import Link from 'next/link';
import { notFound } from 'next/navigation';
import { site } from '@/lib/site';
import { Divisions } from '@/components/divisions';
import { Button } from '@/components/ui/button';
import { Enquiry } from '@/components/enquiry';
import { pages } from '@/data/pages';
import { Reveal } from '@/components/motion/reveal';

export function generateStaticParams(){return Object.keys(pages).map(slug=>({slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return {title:pages[slug]?.title??'Page not found',description:pages[slug]?.description};}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=pages[slug];if(!p)notFound();return <Reveal immediate>
<section className="container-main section min-h-[60vh]">
<Link href="/" className="text-sm text-muted">Home / </Link>
<p className="eyebrow mt-8">Maharath Digital Studio</p>
<h1 className="heading mt-4">{p.title}</h1>
<p className="mb-10 mt-5 max-w-2xl text-lg leading-relaxed text-muted">{p.description}</p>{slug==='services'&&<Divisions/>}{p.items&&<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{p.items.map(item=>
<article className="panel" key={item}>
<h2 className="font-semibold">{item}</h2>
<p className="mt-3 text-sm text-muted">Contact me to discuss your requirements and availability.</p>
</article>)}</div>}{slug==='software'&&<p className="mt-6 rounded-xl bg-blue-50 p-5 text-sm">SaaS products are upcoming. Custom software enquiries are welcome.</p>}{slug==='csc-services'&&<div className="mt-6 flex flex-wrap gap-4 text-brand">
<Link href="/pan-services">PAN services →</Link>
<Link href="/documents">Document requirements →</Link>
<Link href="/job-updates">Job updates →</Link>
</div>}{(slug==='contact'||slug==='start-project')?<div className="grid gap-8 md:grid-cols-2">
<div className="panel space-y-4">
<h2 className="text-xl font-bold">Contact details</h2>
<p>{site.address}</p>
<p>{site.hours}</p>
<Button asChild>
<a href={`tel:${site.phone}`}>Call {site.phone}</a>
</Button>
<div>
<Button asChild variant="outline">
<a href={site.whatsapp}>WhatsApp</a>
</Button>
</div>
</div>
<Enquiry/>
</div>:<div className="mt-10">
<Button asChild>
<Link href={slug==='development'||slug==='software'?'/start-project':'/contact'}>Get in touch</Link>
</Button>
</div>}</section>
</Reveal>}
