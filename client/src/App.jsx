import { BrowserRouter } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import Branches from './components/Branches';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

/**
 * App.jsx — Root component (single-page layout)
 * Menu section removed per client request.
 */
function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <Navbar />
        <main>
          <section id="home"><Hero /></section>
          <section id="about"><About /></section>
          <section id="gallery"><Gallery /></section>
          <section id="branches"><Branches /></section>
          <section id="testimonials"><Testimonials /></section>
          <section id="contact"><Contact /></section>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
