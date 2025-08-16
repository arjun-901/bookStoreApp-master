import React from "react";


function Banner() {
  return (
    <>
      <div className="max-w-screen-2xl bg-white text-black container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-10">
        <div className="w-full order-2 md:order-1 md:w-1/2 mt-12 md:mt-36">
          <div className="space-y-8">
            <h1 className="text-2xl md:text-4xl font-bold">
              Welcome to Our Book Haven - <span className="text-pink-500">Discover Your Next Adventure!</span>
            </h1>
            <p className="text-sm md:text-xl">
              Explore our vast collection of books across all genres. From bestsellers to hidden gems, we have something for every reader. Start your literary journey today!
            </p>
            {/* <label className="input input-bordered flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="currentColor"
                className="w-4 h-4 opacity-70"
              >
                <path d="M2.5 3A1.5 1.5 0 0 0 1 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l6.598-3.185A.755.755 0 0 1 15 5.293V4.5A1.5 1.5 0 0 0 13.5 3h-11Z" />
                <path d="M15 6.954 8.978 9.86a2.25 2.25 0 0 1-1.956 0L1 6.954V11.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5V6.954Z" />
              </svg>
              <input type="text" className="grow" placeholder="Search books..." /> */}
           
          </div>
          {/* <button className="btn mt-6 btn-secondary hover:scale-105 transition-transform duration-300 shadow-lg">
            Browse Collection
          </button> */}
        </div>
        <div className="order-1 w-full mt-20 md:w-1/2">
          <img
            src="book.jpg" // Replace with your actual image path
            className="md:w-[550px] md:h-[460px] md:ml-12 rounded-lg shadow-xl"
            alt="Book Collection"
          />
        </div>
      </div>
    </>
  );
}

export default Banner;
