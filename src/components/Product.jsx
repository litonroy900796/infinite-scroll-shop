import React from "react";

function Product({ product }) {
  return (
    <div>
      <div className="rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition-all duration-300 bg-white overflow-hidden">
        <div className="p-3 text-center">
          <div className="w-full h-40 mb-3">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-full object-contain"
            />
          </div>
          <h2 className="text-base font-semibold leading-tight">
            {product.title}
          </h2>
          <p className="text-gray-500 text-xs">{product.brand}</p>
        </div>

        <div className="px-4 pb-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold">${product.price}</span>
            <span className="text-[10px] bg-gray-200 px-2 py-0.5 rounded">
              {product.category}
            </span>
          </div>

          <div className="text-[12px] text-gray-500 flex items-center justify-between">
            <span>⭐ {product.rating}</span>
            <span>Stock: {product.stock}</span>
          </div>

          <div className="flex flex-wrap gap-1 mt-1">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded text-[10px]"
              >
                {tag}
              </span>
            ))}
          </div>

          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm mt-2">
            Add to Cart
          </button>

          <p className="text-[10px] text-gray-400 text-center mt-1">
            Min Order Qty: {product.minimumOrderQuantity}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Product;
