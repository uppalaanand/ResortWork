import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Star, Wifi, ArrowRight } from "lucide-react";
import "./animation.css"; // keep as-is
import rooms from "../../data/rooms.json";


const FeaturedRooms = () => {
  const [featuredRooms, setFeaturedRooms] = useState([]);

  // --------------------------
  // ⭐ Load MOCK ROOMS instead of backend
  // --------------------------
  useEffect(() => {
    const topThree = rooms
      .sort((a, b) => b.averageRating - a.averageRating)
      .slice(0, 4);

    setFeaturedRooms(topThree);
  }, []);

  // --------------------------
  // ⭐ Manual Animation Control
  // --------------------------
  useEffect(() => {
    const cards = document.querySelectorAll(".featured-card");

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("play");
          }
        });
      },
      { threshold: 0.2 }
    );

    cards.forEach(card => observer.observe(card));
  }, [featuredRooms]);

  return (
    <section className="py-24 bg-vp-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-vp-gold text-sm font-bold tracking-widest uppercase mb-2">
              Accommodation
            </h2>
            <h3 className="text-4xl font-serif font-bold text-vp-dark">
              Featured Rooms
            </h3>
          </div>
          <Link
            to="/rooms"
            className="hidden md:flex items-center gap-2 text-vp-dark font-bold uppercase tracking-wider hover:text-vp-gold transition-colors"
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {featuredRooms.map(room => (
            <div
              key={room._id}
              className="featured-card bg-white rounded-xl shadow-lg group overflow-hidden flex flex-col h-full"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={room.images[0]}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-full font-bold text-xs flex items-center gap-1">
                  <Star size={10} className="text-vp-gold fill-current" /> {room.averageRating}
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <h4 className="text-2xl font-bold mb-2 font-serif text-vp-dark">{room.name}</h4>

                <div className="flex gap-4 text-xs text-gray-400 uppercase font-bold mb-6">
                  {room.amenities.slice(0, 3).map(am => (
                    <span key={am} className="flex items-center gap-1">
                      <Wifi size={10} /> {am}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex justify-between items-center">
                  <div>
                    <span className="text-2xl font-bold text-vp-gold">${room.pricePerNight}</span>
                    <span className="text-xs text-gray-400">/night</span>
                  </div>

                  <Link
                    to={`/rooms/${room._id}`}
                    className="text-vp-dark hover:text-vp-gold font-bold border-b-2 border-vp-dark hover:border-vp-gold transition-colors pb-1 uppercase text-xs tracking-widest"
                  >
                    Details
                  </Link>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturedRooms;
