      import React from 'react'
      import {MdOutlineShoppingBag} from "react-icons/md"

const App = () => {
  return (
      <div className="min-h-screen bg-[#FFF8F0]">

        <nav className="w-full h-[90px] bg-[#1D0800] flex items-center justify-between px-20">

          <h1 className="text-3xl font-bold text-orange-500">
            PizzaShop
          </h1>

          <ul className="flex gap-10 text-white">
            <li>Home</li>
            <li>Menu</li>
            <li>About</li>
            <li>Contact</li>
          </ul>

          <button className="flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-xl">
            <MdOutlineShoppingBag size={24} />
            Cart
          </button>

        </nav>

        <section className="flex items-center justify-between px-20 py-20">

          <div className="w-[550px]">

            <h1 className="text-6xl font-bold text-[#1D0800]">
              Delicious Pizza
              <span className="text-orange-500"> For You!</span>
            </h1>

            <p className="text-gray-500 text-lg mt-6">
              Fresh ingredients, delicious taste and fast delivery.
              Order your favorite pizza now!
            </p>

            <button className="bg-orange-500 text-white px-8 py-4 rounded-xl mt-8">
              Order Now
            </button>

          </div>

          <img
            className="w-[450px] h-[400px] object-cover rounded-full"
            src="https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600"
            alt="Pizza"
          />

        </section>

        <footer className="bg-[#1D0800] text-white text-center py-8">
          PizzaShop © 2026
        </footer>

      </div>
      )
}

      export default App

 