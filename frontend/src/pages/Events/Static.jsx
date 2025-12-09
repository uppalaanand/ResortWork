import React from "react";
import { useEffect } from "react";
import "./animation.css"; // keep as-is

function Static() {
  // --------------------------
  // ⭐ Manual Animation Control
  // --------------------------
  useEffect(() => {
    const cards = document.querySelectorAll(".service-card");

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

    cards.forEach((card) => observer.observe(card));
  }, []);

  return (
    <div className="pt-24 min-h-screen bg-vp-cream">
      {/* Each section uses an inner constrained card: max-w-5xl to avoid overly wide layout */}

      <header className="max-w-5xl mx-auto px-4 mb-8 text-center">
        <p className="text-sm uppercase tracking-widest font-bold text-vp-gold">
          Events & Experiences
        </p>
        <h1 className="mt-2 text-3xl md:text-4xl font-playfair font-bold text-vp-dark">
          Events that come alive in nature
        </h1>
        <p className="mt-2 text-base text-gray-600">
          Unique venues, curated experiences and end-to-end event support at
          Aura Retreat.
        </p>
      </header>
      {/* SECTION 1 — Destination Weddings */}
      <section className="service-card container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-2xl p-6 flex flex-col md:flex-row items-start gap-6">
          <div className="md:w-5/12 slide-left flex md:justify-start justify-center">
            <img
              src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0"
              alt="Destination Weddings"
              className="rounded-2xl shadow-lg object-cover w-[420px] h-[300px] md:w-[420px] md:h-[300px] sm:w-full sm:h-auto"
            />
          </div>

          <div className="md:w-7/12 slide-right">
            <p className="text-xs uppercase tracking-widest font-bold text-vp-gold">
              NATURE'S BACKDROP FOR YOUR LOVE.
            </p>

            <h2 className="text-2xl md:text-3xl font-playfair font-bold text-vp-dark mb-3">
              Destination Weddings
            </h2>

            <p className="text-base text-gray-600 leading-relaxed">
              Host Your Dream Wedding at Aura Retreat.
            </p>

            <p className="text-base text-gray-600 leading-relaxed mt-3">
              Looking for the perfect venue for a birthday party, reunion or an
              outdoor wedding? Host an intimate and unique get-together in Aura
              Retreat, with different unique venue locations for different
              events.
            </p>

            <button className="mt-5 px-6 py-2 bg-vp-gold text-vp-dark rounded-full text-sm font-bold tracking-wider hover:bg-white hover:text-vp-dark shadow-md transition-all">
              Book Now
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 2 — Receptions */}
      <section className="service-card container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-2xl p-6 flex flex-col md:flex-row items-start gap-6">
          <div className="md:w-7/12 slide-right">
            <p className="text-xs uppercase tracking-widest font-bold text-vp-gold">
              CELEBRATE LOVE AMIDST SCENIC BEAUTY..
            </p>

            <h2 className="text-2xl md:text-3xl font-playfair font-bold text-vp-dark mb-3">
              Receptions
            </h2>

            <p className="text-base text-gray-600 leading-relaxed">
              Celebrate love and joy with friends and family at AURA RETREAT.
              Our versatile spaces provide the ideal backdrop for your
              reception, ensuring a seamless and memorable event filled with
              laughter and happiness.
            </p>

            <button className="mt-5 px-6 py-2 bg-vp-gold text-vp-dark rounded-full text-sm font-bold tracking-wider hover:bg-white hover:text-vp-dark shadow-md transition-all">
              Book Now
            </button>
          </div>
          <div className="md:w-5/12 slide-left flex md:justify-start justify-center">
            <img
              src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0"
              alt="Receptions"
              className="rounded-2xl shadow-lg object-cover w-[420px] h-[300px] md:w-[420px] md:h-[300px] sm:w-full sm:h-auto"
            />
          </div>
        </div>
      </section>

      {/* SECTION 3 — Corporate Events */}
      <section className="service-card container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-2xl p-6 flex flex-col md:flex-row items-start gap-6">
          <div className="md:w-5/12 slide-left flex md:justify-start justify-center">
            <img
              src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0"
              alt="Corporate Events"
              className="rounded-2xl shadow-lg object-cover w-[420px] h-[300px] md:w-[420px] md:h-[300px] sm:w-full sm:h-auto"
            />
          </div>

          <div className="md:w-7/12 slide-right">
            <p className="text-xs uppercase tracking-widest font-bold text-vp-gold">
              PRODUCTIVITY MEETS SERENITY IN LUXURY..
            </p>

            <h2 className="text-2xl md:text-3xl font-playfair font-bold text-vp-dark mb-3">
              Corporate Events
            </h2>

            <p className="text-base text-gray-600 leading-relaxed">
              Elevate your corporate gatherings at AURA RETREAT. With
              state-of-the-art facilities and personalized services, our resort
              offers the perfect setting for productive meetings, team-building
              activities, and memorable corporate events.
            </p>

            <button className="mt-5 px-6 py-2 bg-vp-gold text-vp-dark rounded-full text-sm font-bold tracking-wider hover:bg-white hover:text-vp-dark shadow-md transition-all">
              Book Now
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 5 — Big Birthday Parties */}
      <section className="container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-2xl p-6 flex flex-col md:flex-row items-start gap-6">
          <div className="service-card md:w-7/12 slide-right">
            <p className="text-xs uppercase tracking-widest font-bold text-vp-gold">
              CELEBRATE MILESTONES IN ULTIMATE LUXURY
            </p>

            <h2 className="text-2xl md:text-3xl font-playfair font-bold text-vp-dark mb-3">
              Big Birthday Parties
            </h2>

            <p className="text-base text-gray-600 leading-relaxed">
              Make your birthday celebrations truly special at AURA RETREAT.
              Whether it’s an extravagant bash or an intimate gathering, our
              resort offers the perfect venue to celebrate another trip around
              the sun in style.
            </p>

            <button className="mt-5 px-6 py-2 bg-vp-gold text-vp-dark rounded-full text-sm font-bold tracking-wider hover:bg-white hover:text-vp-dark shadow-md transition-all">
              Book Now
            </button>
          </div>
          <div className="md:w-5/12 slide-left flex md:justify-start justify-center">
            <img
              src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0"
              alt="Big Birthday Parties"
              className="rounded-2xl shadow-lg object-cover w-[420px] h-[300px] md:w-[420px] md:h-[300px] sm:w-full sm:h-auto"
            />
          </div>
        </div>
      </section>

      {/* SECTION 8 — Final CTA */}
      <section className="container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-2xl p-6 flex flex-col md:flex-row items-start gap-6">
          <div className="md:w-5/12 slide-left flex md:justify-start justify-center">
            <img
              src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0"
              alt="Aura Retreat"
              className="rounded-2xl shadow-lg object-cover w-[420px] h-[300px] md:w-[420px] md:h-[300px] sm:w-full sm:h-auto"
            />
          </div>

          <div className="md:w-7/12 slide-right">
            <h2 className="text-2xl md:text-3xl font-playfair font-bold text-vp-dark mb-3">
              Ready to Celebrate at AURA RETREAT?
            </h2>

            <p className="text-base text-gray-600 leading-relaxed">
              Whatever the occasion — wedding, party, shoot, or corporate
              retreat — Aura Retreat provides nature’s finest settings, luxury
              comforts, and expert event support.
            </p>

            <button className="mt-5 px-6 py-2 bg-vp-gold text-vp-dark rounded-full text-sm font-bold tracking-wider hover:bg-white hover:text-vp-dark shadow-md transition-all">
              Book Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Static;

// export default function EventsGrid() {
//   const image =
//     "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0";

//   const cards = [
//     {
//       eyebrow: "NATURE'S BACKDROP FOR YOUR LOVE.",
//       title: "Destination Weddings",
//       text: "Host your dream wedding at Aura Retreat. Intimate or grand — curated venues, themed décor, gourmet dining and full event management.",
//       alt: "couple wedding outdoor reception",
//     },
//     {
//       eyebrow: "CELEBRATE LOVE AMIDST SCENIC BEAUTY.",
//       title: "Receptions",
//       text: "Versatile reception spaces to create a seamless, memorable event filled with laughter, music and gourmet dining.",
//       alt: "elegant reception setup outdoors",
//     },
//     {
//       eyebrow: "PRODUCTIVITY MEETS SERENITY IN LUXURY.",
//       title: "Corporate Events",
//       text: "State-of-the-art meeting facilities, breakout zones and team-building experiences in a serene setting.",
//       alt: "outdoor corporate team event",
//     },
//     {
//       eyebrow: "CELEBRATE MILESTONES IN ULTIMATE LUXURY.",
//       title: "Big Birthday Parties",
//       text: "From intimate dinners to grand bashes — venue, décor and catering to match your vision for an unforgettable celebration.",
//       alt: "birthday party decorations outdoors",
//     },
//     {
//       eyebrow: "READY TO CELEBRATE AT AURA RETREAT?",
//       title: "Plan Your Event",
//       text: "Whatever the occasion — wedding, party, shoot or retreat — Aura Retreat provides nature’s finest settings and expert event support.",
//       alt: "aura retreat event aerial view",
//     },
//   ];

//   return (
//     <section className="pt-16 pb-24 bg-vp-cream">
//       <div className="max-w-6xl mx-auto px-4">
//         {/* Header */}
//         <header className="text-center mb-10">
//           <p className="text-sm uppercase tracking-widest font-bold text-vp-gold">
//             Events & Experiences
//           </p>

//           <h1 className="mt-3 text-3xl md:text-4xl font-playfair font-bold text-vp-dark">
//             Events that come alive in nature
//           </h1>

//           <p className="mt-2 text-base text-gray-600 max-w-2xl mx-auto">
//             Unique venues, curated experiences and end-to-end event support —
//             all set within Aura Retreat’s scenic landscape.
//           </p>
//         </header>

//         {/* Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//           {/* First four cards (two-per-row) */}
//           {cards.slice(0, 4).map((c) => (
//             <article
//               key={c.title}
//               className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col"
//             >
//               <div className="w-full overflow-hidden">
//                 <img
//                   src={image}
//                   alt={c.alt}
//                   loading="lazy"
//                   className="w-full h-56 md:h-64 object-cover"
//                 />
//               </div>

//               <div className="p-6 flex-1 flex flex-col">
//                 <span className="text-xs uppercase tracking-widest font-bold text-vp-gold">
//                   {c.eyebrow}
//                 </span>

//                 <h3 className="mt-3 text-2xl md:text-3xl font-playfair font-bold text-vp-dark">
//                   {c.title}
//                 </h3>

//                 <p className="mt-3 text-base text-gray-600 leading-relaxed flex-1">
//                   {c.text}
//                 </p>

//                 <div className="mt-6">
//                   <button
//                     aria-label={`Book ${c.title}`}
//                     className="w-full md:w-auto px-6 py-3 bg-vp-gold text-vp-dark rounded-full text-sm font-bold tracking-wider hover:bg-white hover:text-vp-dark shadow-md transition-all"
//                   >
//                     Book Now
//                   </button>
//                 </div>
//               </div>
//             </article>
//           ))}

//           {/* 5th card: centered and slightly wider */}
//           <div className="md:col-span-2 flex justify-center">
//             <article className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col w-full max-w-4xl">
//               <div className="w-full overflow-hidden">
//                 <img
//                   src={image}
//                   alt={cards[4].alt}
//                   loading="lazy"
//                   className="w-full h-56 md:h-72 object-cover"
//                 />
//               </div>

//               <div className="p-6 flex-1 flex flex-col">
//                 <span className="text-xs uppercase tracking-widest font-bold text-vp-gold">
//                   {cards[4].eyebrow}
//                 </span>

//                 <h3 className="mt-3 text-2xl md:text-3xl font-playfair font-bold text-vp-dark">
//                   {cards[4].title}
//                 </h3>

//                 <p className="mt-3 text-base text-gray-600 leading-relaxed flex-1">
//                   {cards[4].text}
//                 </p>

//                 <div className="mt-6 flex justify-center">
//                   <button
//                     aria-label={`Book ${cards[4].title}`}
//                     className="px-6 py-3 bg-vp-gold text-vp-dark rounded-full text-sm font-bold tracking-wider hover:bg-white hover:text-vp-dark shadow-md transition-all"
//                   >
//                     Book Now
//                   </button>
//                 </div>
//               </div>
//             </article>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
