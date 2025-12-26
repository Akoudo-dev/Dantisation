import { Card, CardContent } from "./components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./components/ui/carousel";


import image from "./assets/image.png";
import image2 from "./assets/image2.png";
import image3 from "./assets/image3.png";
import image4 from "./assets/image4.png";
import vector from "./assets/vector.png";

// Les   données
const team = [
  {
    id: 1,
    nom: "Dr. John Smith",
    image: image4,
    icons: vector,
    description: "Specialist in Orthodontics",
    bg: "bg-blue-200", 
  },
  {
    id: 2,
    nom: "Dr. Emily Brown",
    image: image3,
    description: "Cosmetic Dentistry Expert",
    bg: "bg-blue-50",
  },
  {
    id: 3,
    nom: "Dr. Daniel White",
    image: image2,
    description: "Pediatric Dentistry",
    bg: "bg-blue-50",
  },
  {
    id: 4,
    nom: "Dr. Sarah Johnson",
    image: image,
    description: "Implantology Specialist",
    bg: "bg-blue-50",
  },
];

export function Meet() {
  return (
    <section id="services" className="py-12 md:mb-60 px-4 md:px-16 lg:px-24 xl:px-32">
      <h2 className="text-3xl font-bold mb-4 text-center">Meet the Team</h2>
      <p className="text-gray-600 mb-8 max-w-2xl mx-auto text-center">
        A team of passionate professionals, ready to guide you with expertise,
        empathy, and care at every stage of your dental journey.
      </p>

      <Carousel className="w-full max-w-5xl mx-auto">
        <CarouselContent className="-ml-2 md:-ml-4">
          {team.map((person) => (
            <CarouselItem
              key={person.id}
              className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3"
            >
              <Card   className={`h-full shadow-lg rounded-2xl hover:shadow-xl transition duration-300 ${person.bg || "bg-white"}`}
            >
                <CardContent className="flex flex-col items-center p-6 text-center">

                {/* Nom */}
                  <h3 className="text-xl font-semibold text-gray-800">
                    {person.nom}
                  </h3>
                  {/* Icône */}
                  {person.icons && (
                    <img
                      src={person.icons}
                      alt="icon"
                      className="w-6 h-6 mt-4  mb-2 object-contain"
                    />
                  )}

                  {/* Image du docteur */}
                  <img
                    src={person.image}
                    alt={person.nom}
                    className="w-40 h-70 mb-4 mt-4  object-cover  "
                  />

                  

                  

                  {/* Description */}
                  {person.description && (
                    <p className="text-gray-600 text-sm">
                      {person.description}
                    </p>
                  )}

                  
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </section>
  );
}