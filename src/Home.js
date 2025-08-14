import React from 'react';
import Navigation from './components/Navigation/Navigation';
import Hero from './components/Sections/Hero/Hero';
import { About, Products, Features, Testimonials, FoodTips, Contact, Footer } from './components/Sections';

const Home = () => {
  return (
    <div className="bg-amber-50 text-gray-800">
      <Navigation />
      <Hero />
      <About />
      <Products />
      <Features />
      <Testimonials />
      <FoodTips />
      <Contact />
      <Footer />
    </div>
  );
};

export default Home;