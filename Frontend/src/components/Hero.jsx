const Hero = () => {
  return (
    <section className="relative h-[75vh] md:h-[85vh] overflow-hidden">
      {/* Background image with soft fade */}
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-60"></div>

      {/* soft light overlay */}
      <div className="absolute inset-0 bg-white/40 backdrop-blur-sm"></div>

      {/* subtle decorative blobs */}
      <div className="absolute top-20 left-10 w-32 h-32 md:w-48 md:h-48 bg-accent-50/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-40 right-20 w-40 h-40 md:w-64 md:h-64 bg-accent-400/10 rounded-full blur-3xl"></div>

      <div className="relative h-full container mx-auto px-4 flex flex-col items-center justify-center text-center">
        <div className="animate-fade-in">
          <h1 className="text-6xl md:text-[7.5rem] lg:text-[9rem] font-cedarville text-dark-500 mb-6 drop-shadow-[0_6px_20px_rgba(45,27,19,0.2)]">
            ArtNook
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl font-light text-dark-500/80 mb-8 tracking-wide">
            Transform Your Space, Elevate Your Style
          </p>
          <button className="bg-orange-500 text-white px-12 py-4 rounded-full font-medium transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 text-lg">
            Explore Collection
          </button>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"></div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-dark-400/50" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
