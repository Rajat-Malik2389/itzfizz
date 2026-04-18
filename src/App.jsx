import HeroSection from './components/HeroSection';

function App() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      
      {/* Content below hero for scroll testing */}
      <section className="min-h-screen bg-slate-950 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Scroll Further to Explore
          </h2>
          <p className="text-white/70 text-lg">
            The hero animation above responds to your scroll position. 
            Try scrolling up and down to see the smooth, eased motion.
          </p>
        </div>
      </section>
    </main>
  );
}

export default App;