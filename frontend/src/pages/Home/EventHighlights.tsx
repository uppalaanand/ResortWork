import { Link } from "react-router-dom";
import { useEffect } from "react";
import './animation.css'

const EventHighlights = () => {

    // ---- Manual Animation Trigger ----
      useEffect(() => {
        const items = document.querySelectorAll(".service-card");
    
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("play");
              }
            });
          },
          { threshold: 0.2 }
        );
    
        items.forEach((item) => observer.observe(item));
      }, []);

    return (
        <section className="py-24 bg-vp-blue text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
            <img src="https://images.unsplash.com/photo-1519225421980-715cb0202128?auto=format&fit=crop&w=1500&q=80" className="w-full h-full object-cover grayscale" alt="Banquet" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center gap-16">
            <div className="service-card md:w-1/2">
                <h2 className="text-vp-gold text-sm font-bold tracking-widest uppercase mb-4">Events & Weddings</h2>
                <h3 className="text-5xl font-serif font-bold mb-6 leading-tight">Create Memories that Last Forever</h3>
                <p className="text-gray-300 mb-10 leading-relaxed text-lg font-light">
                    From intimate gatherings to grand celebrations, our banquet halls provide the perfect backdrop. 
                    Experience impeccable service and state-of-the-art facilities.
                </p>
                <Link to="/banquets" className="bg-vp-gold text-vp-dark px-8 py-4 uppercase tracking-widest font-bold hover:bg-white transition-colors inline-block text-sm">
                    Explore Venues
                </Link>
            </div>
            <div className="service-card md:w-1/2 relative">
                <div className="absolute -inset-4 border-2 border-vp-gold/30 rounded-lg transform rotate-3"></div>
                <img src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80" className="rounded-lg shadow-2xl relative z-10 transform -rotate-2 hover:rotate-0 transition-transform duration-500" alt="Wedding" />
            </div>
        </div>
      </section>
    )
}

export default EventHighlights;