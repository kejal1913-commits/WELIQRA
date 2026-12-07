import { createFileRoute } from '@tanstack/react-router';
import { AboutPage } from '@/components/weliqra/about-page';
import { pageHead } from '@/lib/agency-data';
export const Route=createFileRoute('/about')({head:()=>pageHead('About Us','Meet Weliqra: independent strategists and creative minds building meaningful brand connections from Udaipur.'),component:AboutPage});
