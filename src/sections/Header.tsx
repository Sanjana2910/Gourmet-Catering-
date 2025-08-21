function Header() {
  return (
    <div className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="flex justify-between items-center px-8 py-4 tracking-[4px]">

        <a href="#home" className="text-sm font-serif">
          Gourmet au Catering
        </a>


        <div className="hidden md:flex space-x-6">
          <a href="#about" className="text-sm font-serif hover:underline">
            About
          </a>
          <a href="#menu" className="text-sm font-serif hover:underline">
            Menu
          </a>
          <a href="#contact" className="text-sm font-serif hover:underline">
            Contact
          </a>
        </div>
      </div>
    </div>
  );
}

export default Header;
