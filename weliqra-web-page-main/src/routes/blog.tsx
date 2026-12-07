import { createFileRoute } from '@tanstack/react-router';
import { BlogPage } from '@/components/weliqra/blog-page';
import { pageHead } from '@/lib/agency-data';
export const Route=createFileRoute('/blog')({head:()=>pageHead('Insights & Perspectives','Fresh perspectives on digital strategy, branding, social media and purposeful marketing from Weliqra.'),component:BlogPage});
