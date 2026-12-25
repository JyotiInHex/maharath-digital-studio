import Link from 'next/link';
import { site, nav } from '@/lib/site';

export function Footer() {
  return (
    <footer className="border-t bg-slate-50 py-12">
    <div className="container-main grid gap-8 md:grid-cols-3">
    <div>
    <strong>{site.name}</strong>
    <p className="mt-2 text-sm text-muted">Independent digital services & technology studio.</p>
    </div>
    <div className="grid grid-cols-2 gap-3 text-sm">{[...nav,['Job updates','/job-updates'],['Documents','/documents']].map(([label,href])=>
    <Link key={href} href={href}>{label}</Link>)}</div>
    <div className="space-y-2 text-sm text-muted">
    <p>{site.address}</p>
    <a href={`tel:${site.phone}`}>{site.phone}</a>
    <p>{site.hours}</p>
    </div>
    </div>
    <div className="container-main mt-10 text-xs text-muted">© {new Date().getFullYear()} {site.name}</div>
    </footer>
  );
}
