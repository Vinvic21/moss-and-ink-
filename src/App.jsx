import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import PhotoStrip from './components/PhotoStrip.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import Gallery from './components/Gallery.jsx';
import Visit from './components/Visit.jsx';
import Footer from './components/Footer.jsx';
import FloatingWhatsApp from './components/FloatingWhatsApp.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <PhotoStrip />
        <About />
        <Services />
        <Gallery />
        <Visit />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}