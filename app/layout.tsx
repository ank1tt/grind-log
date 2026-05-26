import React from 'react';
import Navigation from '@/components/Navigation';
import type { Metadata } from 'next';
import './globals.css';
import { Geist, Space_Grotesk } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-display' });

export const metadata: Metadata = {
  title: 'Grind Log',
  description: 'Track your practice progress with a clean UI',
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <html lang="en" className={cn("font-sans", geist.variable, spaceGrotesk.variable)}>
            <body>
                <Navigation />
                {children}
            </body>
        </html>
    );
};

export default RootLayout;