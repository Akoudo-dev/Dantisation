

import { Card, CardContent } from "./components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./components/ui/carousel";
import Icon from "@/assets/Icon.png";
import Icon1 from "@/assets/Icon1.png";
import Icon2 from "@/assets/Icon2.png";
import Icon3 from "@/assets/Icon3.png";
import { ArrowUpRight } from "lucide-react";

// This file contains the services offered by the dental clinic, displayed in a carousel format.
const services = [
  {
    id: 1,
    image: Icon3,
    icons: ArrowUpRight,
    title: "Dental Cleaning",
    description: "Removes plaque and tartar to prevent cavities and gum disease, maintaining a healthy and bright smile.",
  },
  {
    id: 2,
    image: Icon,
    icons: ArrowUpRight,
    title: "Teeth Whitening",
    description: "Aesthetic treatment that lightens teeth, removing stains and discoloration for a brighter smile.",
  },
  {
    id: 3,
    image: Icon2,
    icons: ArrowUpRight,
    title: "Cavity Repair",
    description: "Restoration of teeth damaged by cavities with aesthetic materials that blend perfectly with the natural tooth colour.",
  },
  {
    id: 4,
    image: Icon3,
    icons: ArrowUpRight,
    title: "Dental Alignment",
    description: "Correction of misalignments and malocclusions with orthodontic appliances, enhancing the aesthetics and functionality of the smile.",
  },
  {
    id: 5,
    image: Icon1,
    icons: ArrowUpRight,
    title: "Imagerie dentaire",
    description: "radiographies intra-orales et panoramiques, cone-beam ou scan 3D, permettant des diagnostics précis. L’imagerie est une spécialité de la radiologie médicale jouant un rôle central dans le diagnostic et la planification des traitements.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-12 px-4 md:px-16 lg:px-24 xl:px-32">
      <h2 className="text-3xl font-bold  mb-8">Nos Services</h2>
      <Carousel className="w-full max-w-4xl mx-auto">
        <CarouselContent className="-ml-2 md:-ml-4">
          {services.map((service) => (
            <CarouselItem
              key={service.id}
              className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3"
            >
              <Card className="h-full shadow-md rounded-2xl bg-blue-50 ">
                <CardContent className="flex flex-col justify-center  items-center p-6 text-center">
                  {/* Remplace "Icon1"  */}
                  <div className="flex gap-20  items-center">

                  
                  {service.image && (
                    <img
                      src={service.image}
                      className="w-16 h-16 mb-4 rounded-full object-cover "
                    />
                  )}
                  {service.icons && (
                    <div className="mb-4 text-blue-500">
                      <service.icons size={40} />
                    </div>
                  )}
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-600">{service.description}</p>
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
