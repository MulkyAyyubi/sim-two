function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-lg transition duration-300">
      <img
        src={`http://localhost:5000/uploads/${product.image}`}
        alt={product.name}
        className="w-full h-64 object-cover"
      />

      <div className="p-5">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          {product.name}
        </h2>

        <p className="text-gray-500 text-sm mb-4">{product.description}</p>

        <div className="flex items-center justify-between">
          <p className="text-lg font-bold text-black">Rp {product.price}</p>

          <button className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition">
            Buy
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
