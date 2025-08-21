
import { getImageOrder } from "../config/image-content-config";

export default function MenuSection() {
  const order = getImageOrder("right");

  return (
    <section id="menu" className="max-w-[1100px] mx-auto py-16 px-4">
      <div className="flex flex-col md:flex-row items-start">

        <div className={`md:w-1/2 p-6 pt-24 md:pr-8 ${order.textWrapper}`}>
          <h1
            className="text-center text-3xl mb-9 tracking-[5px]"
            style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontWeight: 400 }}
          >
            Our Menu
          </h1>

       
          <div className="mb-6">
            <h4 className="text-lg mb-2 tracking-[5px] " style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
              Bread Basket
            </h4>
            
            <p className="text-gray-500 pt-1 text-sm tracking-tight">
              Assortment of fresh baked fruit breads and muffins 5.50
            </p>
          </div>

          <div className="mb-6">
            <h4 className="text-lg tracking-[5px] mb-2 pt-4" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
              Honey Almond Granola with Fruits
            </h4>
            <p className="text-gray-500 pt-3 tracking-tight text-sm">
              Natural cereal of honey toasted oats, raisins, almonds and dates 7.00
            </p>
          </div>

          <div className="mb-6">
            <h4 className="text-lg mb-2 pt-4 tracking-[5px]" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
              Belgian Waffle
            </h4>
            <p className="text-gray-500 pt-3 tracking-tight text-sm">
              Vanilla flavored batter with malted flour 7.50
            </p>
          </div>

          <div className="mb-6">
            <h4 className="text-lg mb-2 pt-4 tracking-[5px]" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
              Scrambled eggs
            </h4>
            <p className="text-gray-500 pt-3 tracking-tight text-sm">
              Scrambled eggs, roasted red pepper and garlic, with green onions 7.50
            </p>
          </div>

          <div>
            <h4 className="text-lg mb-2 pt-4 tracking-[5px]" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
              Blueberry Pancakes
            </h4>
            <p className="text-gray-500 pt-3 tracking-tight text-sm">
              With syrup, butter and lots of berries 8.50
            </p>
          </div>
        </div>


        <div className={`md:w-1/2 p-6 md:pl-8 ${order.imgWrapper}`}>
          <img
            src="/img_tablesetting.jpg"
            alt="Menu"
            className="rounded-lg opacity-90 w-full h-auto object-cover"
          />
        </div>
      </div>


            <hr className="my-8 border-gray-300" />
        
            

    </section>
  );
}

