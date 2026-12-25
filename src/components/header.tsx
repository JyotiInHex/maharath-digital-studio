'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { nav,site } from '@/lib/site';
import { Button } from './ui/button';
export function Header(){const [open,setOpen]=useState(false);
const pathname = usePathname();
const reduced = useReducedMotion();return <header className="sticky top-0 z-30 border-b border-border bg-white/95 backdrop-blur">
<div className="container-main flex h-20 items-center justify-between gap-4">
<Link href="/" className="flex items-center gap-3">
<span className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-xl font-bold text-white">M</span>
<span>
<strong className="block text-sm sm:text-base">{site.name}</strong>
<small className="block text-[9px] text-muted">({site.legal})</small>
</span>
</Link>
<nav className="hidden items-center gap-5 text-sm lg:flex">{nav.map(([label,href])=>
<Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className={pathname === href ? "font-semibold text-brand" : "hover:text-brand"}>{label}</Link>)}</nav>
<Button asChild className="hidden lg:inline-flex">
<Link href="/start-project">Start a project</Link>
</Button>
<button aria-label="Toggle navigation" aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(!open)} className="lg:hidden">{open?<X/>:<Menu/>}</button>
</div>
<AnimatePresence>{open&&<motion.nav id="mobile-navigation" initial={reduced ? false : {opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={reduced ? {opacity:1} : {opacity:0,y:-8}} transition={{duration:reduced ? 0 : 0.2}} className="container-main grid gap-4 border-t py-5 lg:hidden">{[...nav,['Start a project','/start-project']].map(([label,href])=>
<Link onClick={()=>setOpen(false)} key={href} href={href}>{label}</Link>)}</motion.nav>}</AnimatePresence>
</header>}
