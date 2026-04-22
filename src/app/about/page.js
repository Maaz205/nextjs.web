export default function AboutPage() {
  return (
    <div className="bg-black min-h-screen text-white">

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">

       
        <div className="text-center mb-12 sm:mb-16">
          <h1 className="text-3xl sm:text-4xl font-bold">
            About Our Store
          </h1>

          <p className="text-gray-400 mt-3 max-w-2xl mx-auto text-sm sm:text-base">
            We provide high-quality products at affordable prices with fast delivery
            and excellent customer support.
          </p>
        </div>

      
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 items-center mb-16 sm:mb-20">

       
          <div>
            <h2 className="text-xl sm:text-2xl font-bold mb-4">
              Why We Started
            </h2>

            <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
              Our mission is to make online shopping simple, fast, and reliable.
              We carefully select products from trusted suppliers so customers
              always get the best value for their money.
            </p>

            <p className="text-gray-400 mt-4 leading-relaxed text-sm sm:text-base">
              From electronics to fashion, we aim to deliver everything you need
              in one place.
            </p>
          </div>

        
          <div className="bg-gray-900 rounded-xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
              alt="shopping"
              className="w-full h-56 sm:h-64 md:h-72 object-cover"
            />
          </div>

        </div>

        <div className="mb-16 sm:mb-20">
          <h2 className="text-xl sm:text-2xl font-bold text-center mb-8 sm:mb-10">
            What Makes Us Different
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

            <div className="bg-gray-900 p-5 sm:p-6 rounded-xl border border-gray-800">
              <h3 className="font-bold text-lg mb-2">Best Prices</h3>
              <p className="text-gray-400 text-sm">
                We offer competitive pricing on all products.
              </p>
            </div>

            <div className="bg-gray-900 p-5 sm:p-6 rounded-xl border border-gray-800">
              <h3 className="font-bold text-lg mb-2">Fast Delivery</h3>
              <p className="text-gray-400 text-sm">
                Quick and reliable shipping to your doorstep.
              </p>
            </div>

            <div className="bg-gray-900 p-5 sm:p-6 rounded-xl border border-gray-800">
              <h3 className="font-bold text-lg mb-2">Secure Shopping</h3>
              <p className="text-gray-400 text-sm">
                Safe payment system and trusted checkout process.
              </p>
            </div>

          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">

          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <h3 className="text-2xl sm:text-3xl font-bold text-blue-400">10K+</h3>
            <p className="text-gray-400 text-sm sm:text-base">Products Sold</p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <h3 className="text-2xl sm:text-3xl font-bold text-blue-400">5K+</h3>
            <p className="text-gray-400 text-sm sm:text-base">Happy Customers</p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <h3 className="text-2xl sm:text-3xl font-bold text-blue-400">24/7</h3>
            <p className="text-gray-400 text-sm sm:text-base">Support</p>
          </div>

        </div>

      </div>
    </div>
  );
}