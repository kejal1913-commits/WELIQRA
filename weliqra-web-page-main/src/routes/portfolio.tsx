import {createFileRoute} from '@tanstack/react-router';
import {pageHead} from '@/lib/agency-data';
import {PageIntro,FinalCTA} from '@/components/weliqra/shared';
import {ProjectGallery} from '@/components/weliqra/project-gallery';
export const Route=createFileRoute('/portfolio')({head:()=>pageHead('Our Work','Explore Weliqra’s creative approach through branding, social media, SEO and performance marketing concept case studies.'),component:Portfolio});
function Portfolio(){return <><PageIntro eyebrow="IDEAS WITH INTENT" title="Our work. Your possibilities." description="A look at how strategy and creativity come together. Explore illustrative projects across branding, social, search and performance."/><section className="section"><div className="container"><ProjectGallery/></div></section><FinalCTA/></>}
