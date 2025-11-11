import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeatureSection from "./components/FeatureSection";
import More from "./components/More";
import ScheduledFeatures from "./components/ScheduledFeatures";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeatureSection />
      <More />
      <ScheduledFeatures />
      <CTA />
      <Footer />
    </>
  );
}
