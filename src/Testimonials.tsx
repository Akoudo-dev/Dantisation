import { useRef, useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react"; 

const testimonials = [
  {
    id: 1,
    name: "Name Surname",
    role: "Dental cleaning",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "Un accueil chaleureux et un service d’une qualité exceptionnelle. J’ai été impressionné par le professionnalisme et l’attention portée aux détails. Je recommande vivement !",
    rating: 5,
  },
  {
    id: 2,
    name: "Name Surname",
    role: "Dental alignment",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    text: "L’expérience a été globalement très satisfaisante. L’équipe est compétente et à l’écoute, même si j’aurais aimé un temps d’attente un peu plus court. Je reviendrai sans hésiter.",
    rating: 5,
  },
  {
    id: 3,
    name: "Name Surname",
    role: "Tooth Whitening",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "Un environnement moderne et agréable. On se sent immédiatement en confiance et pris en charge. Résultat au-delà de mes attentes, je suis totalement satisfait !",
    rating: 4,
  },
  {
    id: 4,
    name: "Name Surname",
    role: "Tooth Whitening",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "Un environnement moderne et agréable. On se sent immédiatement en confiance et pris en charge. Résultat au-delà de mes attentes, je suis totalement satisfait.",
    rating: 4,
  },
  {
    id: 5,
    name: "Name Surname",
    role: "Tooth Whitening",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "L’expérience a été globalement très satisfaisante. L’équipe est compétente et à l’écoute, même si j’aurais aimé un temps d’attente un peu plus court. Je reviendrai sans hésiter..",
    rating: 4,
  },


];

export default function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // Détection du slide actif
  useEffect(() => {
    const handleScroll = () => {
      if (scrollRef.current) {
        const scrollLeft = scrollRef.current.scrollLeft;
        const width = scrollRef.current.clientWidth;
        const index = Math.round(scrollLeft / width);
        setActiveIndex(index);
      }
    };

    const container = scrollRef.current;
    container?.addEventListener("scroll", handleScroll);
    return () => container?.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="bg-[#F2F8FB] md:mt-64 py-16 ">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className=" mb-10">
          <h2 className="text-3xl font-bold text-gray-900">
            Customer testimonials
          </h2>
          <p className="text-gray-600 mt-2">
            Hear from our satisfied patients about their experiences and
            results.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth snap-x snap-mandatory"
          >
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="flex-shrink-0 w-[350px] bg-white border border-gray-200 rounded-xl shadow-sm snap-center"
              >
                <div className="p-6">
                  {/* Stars */}
                  <div className="flex text-yellow-500 mb-4">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} size={20} fill="currentColor" />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-gray-700 mb-6">"{item.text}"</p>

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        {item.name}
                      </h4>
                      <p className="text-sm text-gray-500">{item.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="absolute -bottom-14 right-4 flex gap-3">
            <button
              onClick={() => scroll("left")}
              className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 bg-white shadow-sm hover:bg-gray-100"
            >
              <ArrowLeft size={20} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 bg-white shadow-sm hover:bg-gray-100"
            >
              <ArrowRight size={20} />
            </button>
          </div>

          {/* Pagination bullets */}
          <div className="absolute -bottom-14 left-1/2 -translate-x-1/2 flex gap-2">
            {testimonials.map((_, index) => (
              <span
                key={index}
                className={`w-3 h-3 rounded-full ${
                  activeIndex === index ? "bg-blue-600" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
