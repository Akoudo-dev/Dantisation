import { Link } from "react-router-dom";
import heroImage from "../assets/heroImage.png";

const Hero = () => {
  return (
    <div
      className="flex flex-col items-start justify-center px-6
      md:px-16 lg:px-24 xl:px-32 text-white 
      bg-no-repeat bg-cover bg-center h-screen"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      
      <h1
        className="font-playfair text-2xl md:text-5xl md:text-[56px] md:leading-[56px]
     font-bold md:font-extrabold max-w-xl mt-4 "
      >
        Have a shining smile With our modern methods
      </h1>
      <p className="max-w-130 mt-2 text-sm md:text-base">
        The health of your smile is our mission. We offer personalised treatments, cutting-edge technology, and a welcoming environment to make you feel safe at all times. Book your appointment today and rediscover the joy of smiling.
      </p>
      <div className="flex flex-col md:flex-row gap-4 w-full md:gap-6">
       <Link to="/" className="bg-[#49B9FF]/50 px-3.5 py-1 rounded-full mt-20 ">
        Book Appointment
      </Link>
       <Link to="/" className=" border-2 px-3.5 py-1 text-xl rounded-full mt-20 ">
        Services
      </Link>
      </div>
     
    </div>
  );
};

export default Hero;
