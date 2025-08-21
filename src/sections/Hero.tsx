function Hero() {
  return (
    <header
      id="home"
      className="relative w-full max-w-[1600px] min-w-[500px] mx-auto"
    >

      <img
        src="/img_hamburger.jpg" 
        alt="Hamburger Catering"
        className="w-full h-[800px] object-cover"
      />

  
      <div className="absolute bottom-0 left-0 p-6 opacity-60">
        <h1 className="text-4xl md:text-4xl font-['Playfair_Display'] tracking-[5px]">
          Le Catering
        </h1>
      </div>
    </header>
  );
}

export default Hero;
