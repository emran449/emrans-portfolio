import React from 'react';
import ThemeToggle from '../conponents/ThemeToggle';
import StarBackground from '../conponents/StarBackground';
import Navbar from '../conponents/Navbar';
import HeroSection from '../conponents/HeroSection';
import AboutSection from '../conponents/AboutSection';
import SkillsSection from '../conponents/SkillsSection';
import ProjectsSection from '../conponents/ProjectsSection';
import ContactSection from '../conponents/ContactSection';
import Footer from '../conponents/Footer';

const Home = () => {
    return (
        <div className='min-h-screen bg-background text-foreground overflow-x-hidden'>
            <ThemeToggle />
            <StarBackground />
            <Navbar />
            <main>
                <HeroSection />
                <AboutSection />
                <SkillsSection />
                <ProjectsSection />
                <ContactSection />
            </main>
            <Footer />
        </div>
    );
};

export default Home;