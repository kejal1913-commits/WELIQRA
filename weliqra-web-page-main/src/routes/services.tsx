import { createFileRoute } from '@tanstack/react-router';
import { ServicesPage } from '@/components/weliqra/services-page';
import { pageHead } from '@/lib/agency-data';
export const Route=createFileRoute('/services')({head:()=>pageHead('Digital Marketing Services','Explore social media, SEO, paid ads, branding, content, web development, influencer marketing and analytics with Weliqra.'),component:ServicesPage});
