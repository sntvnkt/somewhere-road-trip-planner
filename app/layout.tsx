import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Somewhere | The Road Trip Planner', description: 'A more beautiful way to plan your Margaret River escape.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
