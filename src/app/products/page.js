export default async function ProductsPage() {
  const res = await fetch("https://dummyjson.com/products?limit=100", {
    cache: "no-store",
  });

  const data = await res.json();
  const products = data.products;

  return (
    <div>

      <h1 className="text-3xl font-bold mb-6">All Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {products.map((p) => (
          <div key={p.id} className="bg-white text-black rounded-xl overflow-hidden shadow flex flex-col">

            <img src={p.thumbnail} className="h-44 w-full object-cover" />

            <div className="p-4 flex flex-col flex-1">

              <h2 className="font-semibold">{p.title}</h2>

              <p className="text-sm text-gray-600 line-clamp-2">
                {p.description}
              </p>

              <div className="flex justify-between mt-3">
                <span className="text-green-600 font-bold">${p.price}</span>
                <span>⭐ {p.rating}</span>
              </div>

              <button className="mt-4 bg-blue-600 text-white py-2 rounded-lg">
                Add to Cart
              </button>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}