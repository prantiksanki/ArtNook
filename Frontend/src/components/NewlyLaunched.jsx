import { Heart, ShoppingCart, Star } from 'lucide-react';

const NewlyLaunched = () => {
  const products = [
    {
      id: 1,
      name: 'Bohemian Tapestry',
      price: 49.99,
      originalPrice: 79.99,
      discount: 37,
      image: 'https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 4.8,
      reviews: 124,
    },
    {
      id: 2,
      name: 'Velvet Throw Pillow Set',
      price: 34.99,
      originalPrice: 54.99,
      discount: 36,
      image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 4.9,
      reviews: 89,
    },
    {
      id: 3,
      name: 'Minimalist Wall Frame',
      price: 29.99,
      originalPrice: 44.99,
      discount: 33,
      image: 'https://images.pexels.com/photos/1579708/pexels-photo-1579708.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 4.7,
      reviews: 156,
    },
    {
      id: 4,
      name: 'Geometric Area Rug',
      price: 89.99,
      originalPrice: 149.99,
      discount: 40,
      image: 'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 4.9,
      reviews: 203,
    },
    {
      id: 5,
      name: 'Abstract Canvas Poster',
      price: 24.99,
      originalPrice: 39.99,
      discount: 37,
      image: 'https://images.pexels.com/photos/1743165/pexels-photo-1743165.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 4.6,
      reviews: 78,
    },
    {
      id: 6,
      name: 'Luxury Bedding Set',
      price: 129.99,
      originalPrice: 199.99,
      discount: 35,
      image: 'https://images.pexels.com/photos/1545590/pexels-photo-1545590.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 5.0,
      reviews: 312,
    },
    {
      id: 7,
      name: 'Knitted Throw Blanket',
      price: 44.99,
      originalPrice: 69.99,
      discount: 36,
      image: 'https://images.pexels.com/photos/1030945/pexels-photo-1030945.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 4.8,
      reviews: 167,
    },
    {
      id: 8,
      name: 'Artisan Mug Rug Set',
      price: 19.99,
      originalPrice: 29.99,
      discount: 33,
      image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 4.7,
      reviews: 91,
    },
  ];

  return (
    <section className="py-16 bg-beige-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-cedarville text-dark-brown mb-3">
            Newly Launched
          </h2>
          <p className="text-dark-brown/70 text-lg">Fresh arrivals to brighten your space</p>
        </div>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-beige-50 rounded-3xl overflow-hidden border border-beige-200 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="relative overflow-hidden aspect-[4/5]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 rounded-t-3xl"
                />

                <div className="absolute top-3 left-3 bg-accent-400 text-white text-xs font-semibold px-3 py-1 rounded-sm">
                  {product.discount}%
                </div>

                {/* vertical Reviews tab */}
                <div className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4">
                  <div className="transform -rotate-90 origin-left bg-accent-400 text-white text-xs font-medium px-3 py-1 rounded-md">Reviews</div>
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-semibold text-dark-200 mb-2 text-sm uppercase tracking-wider">
                  {product.name}
                </h3>

                <div className="flex items-center gap-2 mb-3">
                  <Star size={14} className="text-yellow-400" />
                  <span className="text-sm font-medium text-dark-200">{product.rating}</span>
                  <span className="text-xs text-dark-200/60">({product.reviews})</span>
                </div>

                <div className="mb-4">
                  <div className="text-sm text-dark-200/50 line-through">Rs. {product.originalPrice.toLocaleString('en-IN', {minimumFractionDigits:2})}</div>
                  <div className="text-base font-medium text-dark-200">From Rs. {product.price.toLocaleString('en-IN', {minimumFractionDigits:2})}</div>
                </div>

                <div>
                  <button
                    type="button"
                    aria-label={`Add ${product.name} to cart`}
                    className="w-full rounded-full border border-beige-300 bg-beige-50 py-3 text-dark-200 text-sm hover:bg-beige-100 transition-colors"
                    onClick={() => console.log('Add to cart', product.id)}
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-dark-brown text-white px-10 py-3 rounded-full font-medium hover:bg-accent-rust transition-colors shadow-lg">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default NewlyLaunched;
