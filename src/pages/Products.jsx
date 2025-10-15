import React from "react";

const Products = () => {
  const products = [
    {
      id: 2,
      name: "Zaptro UltraPods Pro",
      price: "$99",
      image: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 3,
      name: "Zaptro Fusion Laptop",
      price: "$899",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 9,
      name: "Zaptro Drone X5",
      price: "$499",
      image: "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 12,
      name: "Zaptro 4K Action Camera",
      price: "$249",
      image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&q=80",
    },
    // ✅ New products with working images
    
    {
      id: 14,
      name: "Zaptro Gaming Mouse",
      price: "$59",
      image: "https://images.unsplash.com/photo-1593642634315-48f5414c3ad9?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: 15,
      name: "Zaptro Mechanical Keyboard",
      price: "$120",
      image: "https://images.unsplash.com/photo-1593642532400-2682810df593?auto=format&fit=crop&w=600&q=80",
    },
    
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-4xl font-bold mb-6 text-center text-violet-700">
        Our Latest Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl hover:scale-105 transition-transform"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-56 w-full object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold text-gray-800">
                {item.name}
              </h2>
              <p className="text-gray-500">{item.price}</p>
              <button className="mt-3 w-full px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition-colors">
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
