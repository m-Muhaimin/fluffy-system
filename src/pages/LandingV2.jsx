import React from 'react';
import Header from '../components/landing/Header';
import AnimatedHero from '../componentsv2/AnimatedHero';
import ValueProposition from '../components/landing/ValueProposition';
import MultiStepSignup from '../componentsv2/MultiStepSignup';
import IdeaCarousel from '../componentsv2/IdeaCarousel';
import ROICalculator from '../componentsv2/ROICalculator';
import Testimonials from '../components/landing/Testimonials';
import LiveSocialProof from '../componentsv2/LiveSocialProof';
import Footer from '../components/landing/Footer';

export default function LandingV2() {
  return (
    <div className="min-h-screen bg-[#FAFAF9]">
      <Header />
      <main>
        <AnimatedHero />
        <ValueProposition />
        <IdeaCarousel />
        <ROICalculator />
        <MultiStepSignup />
        <Testimonials />
      </main>
      <Footer />
      <LiveSocialProof />
    </div>
  );
}