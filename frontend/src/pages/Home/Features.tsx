import { Star, Coffee, MapPin} from 'lucide-react';
import { useEffect } from 'react'
import './animation.css'

const Features = () => {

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
        <section className="py-24 bg-white relative z-20 -mt-10 rounded-t-[3rem] shadow-2xl block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
             <span className="text-vp-gold font-bold tracking-widest uppercase text-sm">Why Choose Us</span>
             <h2 className="text-4xl font-serif font-bold text-vp-dark mt-2">The Four Leaf Experience</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
  {[
    { icon: Star, title: "5-Star Luxury", text: "World-class service and premium amenities for absolute comfort." },
    { icon: Coffee, title: "Fine Dining", text: "Exquisite culinary delights prepared by expert chefs." },
    { 
      icon: MapPin, 
      title: "Prime Location", 
      text: "Located just 10 minutes from Thukkuguda.\n Located Just 30 minutes from airpost.",
      link: "https://www.google.com/maps/place/Thukkuguda" // Add the Google Maps link here
    }
  ].map((feature, idx) => {
    const content = (
      <div className="service-card p-8 rounded-2xl hover:bg-vp-cream transition-colors duration-300 group cursor-pointer">
        <div className="bg-vp-blue w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
          <feature.icon className="text-vp-gold w-8 h-8" />
        </div>
        <h3 className="text-2xl font-serif font-bold mb-4 text-vp-dark">{feature.title}</h3>
        <p className="text-gray-600 leading-relaxed">{feature.text}</p>
      </div>
    );

    // If feature has a link, wrap in <a>, else just render the card
    return feature.link ? (
      <a key={idx} href={feature.link} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    ) : (
      <div key={idx}>{content}</div>
    );
  })}
</div>
        </div>
      </section>
    )
}

export default Features;