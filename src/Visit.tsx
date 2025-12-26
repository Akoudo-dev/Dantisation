import myVideo from "./assets/myvideo.mp4";

const Visit = () => {
  return (
    <div className="py-12 px-4 md:px-16 lg:px-24 my-12 xl:px-32" id="visit">
      <div className="w-full h-screen flex flex-col items-center justify-center">
        {/* Texte en haut */}
        <div className="max-w-5xl mx-auto w-full mb-12">
          <div className="flex flex-col lg:flex-row  lg:items-center lg:justify-between gap-6 text-center lg:text-left">
            <h1 className="text-3xl font-bold text-gray-800 sm:text-4xl lg:w-1/4">
              Come and visit us in the Clinic
            </h1>
            <p className="text-gray-600 sm:line-clamp-3 lg:w-1/2">
              Our studio is designed to offer you the utmost comfort: relaxing
              environments, modern technology, and a welcome that makes you feel
              at home. We look forward to meeting you in person!
            </p>
          </div>
        </div>

        {/* Vidéo */}
        <video
          src={myVideo}
          autoPlay
          loop
          muted
          playsInline
          className="rounded-2xl shadow-lg w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl mx-auto "
        />
      </div>
    </div>
  );
};

export default Visit;
