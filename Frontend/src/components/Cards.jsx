import React from "react";

function Cards({ item }) {
  const handleBuyNow = () => {
    // Add your buy now logic here
    console.log("Buying:", item.name);
  };

  return (
    <>
      <div className="mt-4 my-3 p-3">
        <div className="card w-92 bg-base-100 shadow-xl hover:scale-105 duration-200 dark:bg-slate-900 dark:text-white dark:border transition-all">
          <figure>
            <img 
              src={item.image} 
              alt={item.name} 
              className="h-64 w-full object-cover"
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">
              {item.name}
              <div className="badge badge-secondary">{item.category}</div>
            </h2>
            <p className="text-gray-600 dark:text-gray-300">{item.title}</p>
            <div className="card-actions justify-between items-center mt-4">
              <div className="badge badge-outline text-lg font-bold">${item.price}</div>
              <button 
                onClick={handleBuyNow}
                className="px-4 py-2 bg-pink-500 text-white rounded-full hover:bg-pink-600 transition-colors shadow-md"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cards;
