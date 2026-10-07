import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import InstagramFeed from './components/InstagramFeed';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div id="inicio">
      <Navbar />
      <Hero />
      <InstagramFeed />
      <About />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
