import { createFileRoute } from '@tanstack/react-router';
import { ContactPage } from '@/components/weliqra/contact-page';
import { pageHead } from '@/lib/agency-data';
export const Route=createFileRoute('/contact')({head:()=>pageHead('Let’s Connect','Start a conversation with Weliqra in Udaipur. Tell us your goals and explore a thoughtful digital marketing partnership.'),component:ContactPage});
