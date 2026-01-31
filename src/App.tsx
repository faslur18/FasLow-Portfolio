import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Experience from './components/Experience';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-gray-900 dark:text-gray-100 font-display transition-colors duration-300 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Portfolio />
        <Experience />

        {/* Call to Action Section from Design */}
        <section id="contact" className="container mx-auto px-6 py-24 text-center">
          <h2 className="text-6xl md:text-8xl font-extrabold mb-8">Let's Start A Project</h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto mb-12 text-lg">
            Ready to take your business to the next level?
          </p>
          <a href="mailto:faslurahman9745@gmail.com" className="inline-block bg-primary text-white px-12 py-5 rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-primary/40 transition-all hover:-translate-y-1">
            Let's Talk New Project →
          </a>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
