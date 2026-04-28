// src/App.jsx
// Composant racine — assemblage de toutes les sections

import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import KPISection from './components/KPISection/KPISection';
import Dashboard from './components/Dashboard/Dashboard';
import ProjectGallery from './components/ProjectGallery/ProjectGallery';
import ContactForm from './components/ContactForm/ContactForm';
import Footer from './components/Footer/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <KPISection />
        <Dashboard />
        <ProjectGallery />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
