import { Button } from '@/components/ui/button';
import { Link, type ErrorComponentProps } from '@tanstack/react-router';
export function DefaultError({reset}:ErrorComponentProps){return <div className="error-page"><p className="eyebrow">A LITTLE INTERRUPTION</p><h1>Let’s reconnect.</h1><p>This page couldn’t load. Please try again.</p><Button onClick={reset}>Try again</Button><Button variant="outline" asChild><Link to="/">Back home</Link></Button></div>}
