
import { getImageOrder } from "../config/image-content-config";

export default function AboutSection() {
  const order = getImageOrder("left");

  return (
    <section id="about" className="max-w-[1100px] mx-auto px-4">
      <div className="flex flex-col md:flex-row items-start md:py-16">

        <div className={`md:w-1/2 p-6 ${order.imgWrapper}`}>
          <img
            src="/img_tablesetting2.jpg"
            alt="Table Setting"
            className="rounded-lg opacity-90 w-full h-auto object-cover"
          />
        </div>


        <div className={`md:w-1/2 p-6 pt-23 items-center ${order.textWrapper}`}>
 
          <h1
            className="text-center text-3xl mb-8 tracking-[5px]"
            style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontWeight: 400 }}
          >
            About Catering
          </h1>
          
          


          <h5
            className="text-center text mb-8 tracking-[5px] font-serif pt-4 "
            
          >
            Tradition since 1889
          </h5>
          <p className=" mb-6 text " style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
            The Catering was founded in blabla by Mr. Smith in lorem ipsum dolor sit amet,
            consectetur adipiscing elit consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute
            iruredolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. We only use <span className="bg-gray-100 px-4 py-1">seasonal</span> ingredients.
          </p>

          <p
            className=" text-gray-500 hidden md:block text"
            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
          >
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
            mollit anim id est laborum consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
        </div>
      </div>

      <hr className="my-8 border-gray-200" />
    </section>
  );
}




