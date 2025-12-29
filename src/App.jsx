import React from 'react';
import { Routes, Route, useLocation } from "react-router-dom";
import Home from './pages/Home';
import Nav from './component/Nav';
import Hero from './component/Hero';
import Testimonials from './component/Testimonials';
import Pricing from './component/Pricing';
import FAQ from './component/FAQ';
import Footer from './component/Footer';
import Features from './component/Features.jsx';
import FeatureDetails from './component/FeatureDetails';
import ContactForm from './pages/Form.jsx';

const App = () => {
  const location = useLocation();

  // Components to hide on certain routes
  const hideOnRoutes = ["/contact"];

  const shouldHideComponents = hideOnRoutes.includes(location.pathname);

  return (
    <div className="bg-amber-50">
      <Nav />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/feature" element={<Features />} />
        <Route path="/feature-details" element={<FeatureDetails />} />
        <Route path="/contact" element={<ContactForm />} />
      </Routes>

      {/* Conditionally render the components based on route */}
      {!shouldHideComponents && (
        <>
          <Hero />
          <Testimonials />
          <Pricing />
          <FAQ />
          <Footer />
        </>
      )}
    </div>
  );
};

export default App;
