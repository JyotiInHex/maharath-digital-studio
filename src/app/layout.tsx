import type { Metadata } from 'next';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/header';
import { site } from '@/lib/site';
import './globals.css';
export const metadata:Metadata={title:{default:site.name,template:`%s | ${site.name}`},description:'Independent digital services, website and app development, and software solutions in Assam.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en">
<body>
<a className="skip-link" href="#main-content">Skip to content</a>
<Header/>
<main id="main-content">{children}</main>
<Footer />
</body>
</html>}
