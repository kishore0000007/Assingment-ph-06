      import { useEffect, useState } from "react";

const Card = ({ modelPromise, addToCart, activeId }) => {
  const [models, setModels] = useState([]);

  useEffect(() => {
    modelPromise.then((data) => setModels(data));
  }, [modelPromise]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {models.map((model) => {
        const isAdded = activeId === model.id;

        return (
          <div
            key={model.id}
            className={`card bg-base-100 shadow-xl transition-all duration-300 transform 
            hover:-translate-y-2 hover:shadow-2xl hover:scale-[1.02]
            ${isAdded ? "ring-2 ring-green-400 scale-[1.02]" : ""}`}
          >

            {/* IMAGE */}
            <figure className="px-6 pt-6 overflow-hidden">
              <img
                src={model.image}
                className="h-40 w-full object-contain transition-transform duration-300 hover:scale-110"
                alt={model.title}
              />
            </figure>

            {/* BODY */}
            <div className="card-body">
              <h2 className="card-title">{model.title}</h2>

              <p className="text-sm text-gray-600">
                {model.description}
              </p>

              <p className="text-xl font-bold text-primary">
                {model.price === 0 ? "Free" : `$${model.price}/Monthly`}
              </p>

              {/* BUTTON */}
              <button
                onClick={() => addToCart(model)}
                className={`btn w-full mt-4 transition-all duration-300 transform active:scale-95 ${
                  isAdded
                    ? "bg-green-400 text-white scale-105"
                    : "btn-primary hover:scale-105"
                }`}
              >
                {isAdded ? "Added to Cart ✓" : "Buy Now"}
              </button>

            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Card;