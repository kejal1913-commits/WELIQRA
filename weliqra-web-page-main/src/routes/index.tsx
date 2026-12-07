import { createFileRoute } from '@tanstack/react-router';
import { HomePage } from '@/components/weliqra/home-page';
import { pageHead } from '@/lib/agency-data';
export const Route = createFileRoute('/')({head:()=>pageHead('Beyond Clicks, Into Connection','Weliqra is a people-first digital marketing agency in Udaipur. Discover thoughtful strategy, purposeful creativity and meaningful growth.'), component:HomePage});
