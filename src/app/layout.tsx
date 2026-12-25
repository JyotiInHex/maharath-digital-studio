import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/header';
import { site,nav } from '@/lib/site';
import './globals.css';
export const metadata:Metadata={title:{default:site.name,template:`%s | ${site.name}`},description:'Independent digital services, website and app development, and software solutions in Assam.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body><Header/><main>{children}</main><footer className="border-t bg-slate-50 py-12"><div className="container-main grid gap-8 md:grid-cols-3"><div><strong>{site.name}</strong><p className="mt-2 text-sm text-muted">Independent digital services & technology studio.</p></div><div className="grid grid-cols-2 gap-3 text-sm">{[...nav,['Job updates','/job-updates'],['Documents','/documents']].map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</div><div className="space-y-2 text-sm text-muted"><p>{site.address}</p><a href={`tel:${site.phone}`}>{site.phone}</a><p>{site.hours}</p></div></div><div className="container-main mt-10 text-xs text-muted">© {new Date().getFullYear()} {site.name}</div></footer></body></html>}
