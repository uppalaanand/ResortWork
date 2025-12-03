import { Link } from "react-router-dom";
import { Camera } from "lucide-react";

const GallerySection = () => {
    return (
        <section className="py-0">
         <div className="grid grid-cols-2 md:grid-cols-4 h-64 md:h-80">
            <div className="relative group overflow-hidden">
                <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Gallery" />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/0 transition-colors"></div>
            </div>
            <div className="relative group overflow-hidden">
                <img src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Gallery" />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/0 transition-colors"></div>
            </div>
            <div className="relative group overflow-hidden">
                <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt="Gallery" />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/0 transition-colors"></div>
            </div>
             <div className="relative group overflow-hidden bg-vp-dark flex items-center justify-center cursor-pointer hover:bg-vp-blue transition-colors">
                <Link to="/gallery" className="text-center p-8">
                    <Camera className="w-12 h-12 text-vp-gold mx-auto mb-4" />
                    <h3 className="text-white font-serif text-2xl font-bold">View Full Gallery</h3>
                    <p className="text-gray-400 text-sm mt-2">See more photos</p>
                </Link>
            </div>
         </div>
      </section>
    )
}

export default GallerySection;