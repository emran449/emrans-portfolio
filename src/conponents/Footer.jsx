import { ArrowUp } from 'lucide-react';
import React from 'react';

const Footer = () => {
    return (
        <footer className="py-12 px-4 bg-card border-t border-border mt-12 pt-8 flex flex-wrap justify-between items-center bg-secondary/30 text-foreground text-center relative">
            <p className="text-center text-sm text-muted-foreground">
                &copy; {new Date().getFullYear()} Emran. All rights reserved.
            </p>
            <a href="#hero">
                <ArrowUp className="w-6 h-6 mx-auto mt-4 text-primary hover:text-primary/80 transition-colors" />
            </a>
        </footer>
    );
};

export default Footer;