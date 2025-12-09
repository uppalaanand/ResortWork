import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <img
          src="..//../home.jpg"
          alt="Resort Background"
          className="w-full h-full object-cover animate-scaleSlow"
        />
        {/* <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-vp-dark"></div> */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-black/60 p-6 text-white h-full w-full"></div>
        </div>
      </div>

      <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto mt-10 md:mt-0">
        <div className="animate-slideUp">
          <h2 className="text-sm md:text-lg tracking-[0.4em] uppercase mb-6 text-vp-gold font-bold">
            Welcome to Paradise
          </h2>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-8 leading-tight drop-shadow-lg">
            Luxury Meets <br />{" "}
            <span className="bg-gradient-to-r from-white to-gray-400">
              Nature
            </span>
          </h1>
          <p className="text-lg md:text-2xl text-gray-200 mb-12 font-light max-w-3xl mx-auto leading-relaxed drop-shadow-md">
            Unwind in the heart of serenity. Four Leaf Resort offers an
            unforgettable escape with world-class amenities and exquisite
            dining.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/rooms"
              className="bg-vp-gold text-vp-dark px-10 py-4 uppercase tracking-widest font-bold text-sm hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Book Your Stay
            </Link>
            <Link
              to="/gallery"
              className="border border-white backdrop-blur-sm text-white px-10 py-4 uppercase tracking-widest font-bold text-sm hover:bg-white hover:text-vp-dark transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              View Gallery
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
