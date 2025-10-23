const CategoriesGrid = () => {
  const categories = [
    {
      name: 'Wall Frames',
      image: 'https://images.pexels.com/photos/1579708/pexels-photo-1579708.jpeg?auto=compress&cs=tinysrgb&w=600',
      gradient: 'from-accent-sage to-accent-sage/80'
    },
    {
      name: 'Pillows',
      image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=600',
      gradient: 'from-accent-rust to-accent-rust/80'
    },
    {
      name: 'Tapestry',
      image: 'https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg?auto=compress&cs=tinysrgb&w=600',
      gradient: 'from-accent-terracotta to-accent-terracotta/80'
    },
    {
      name: 'Rugs',
      image: 'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=600',
      gradient: 'from-beige-400 to-beige-500'
    },
    {
      name: 'Posters',
      image: 'https://images.pexels.com/photos/1743165/pexels-photo-1743165.jpeg?auto=compress&cs=tinysrgb&w=600',
      gradient: 'from-accent-sage to-accent-sage/80'
    },
    {
      name: 'Mug Rugs',
      image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600',
      gradient: 'from-accent-rust to-accent-rust/80'
    },
    {
      name: 'Bedding',
      image: 'https://images.pexels.com/photos/1545590/pexels-photo-1545590.jpeg?auto=compress&cs=tinysrgb&w=600',
      gradient: 'from-accent-terracotta to-accent-terracotta/80'
    },
    {
      name: 'Throws',
      image: 'https://images.pexels.com/photos/1030945/pexels-photo-1030945.jpeg?auto=compress&cs=tinysrgb&w=600',
      gradient: 'from-beige-400 to-beige-500'
    },
  ];

  return (
    <section className="py-16 bg-beige-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-cedarville text-center mb-12 text-dark-brown">
          Shop by Category
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group cursor-pointer relative overflow-hidden rounded-2xl aspect-square"
            >
              <img
                src={category.image}
                alt={category.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-60 group-hover:opacity-50 transition-opacity duration-300`}></div>
              <div className="relative h-full flex flex-col items-center justify-center p-6">
                <h3 className="text-white font-bold text-center text-lg md:text-xl drop-shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                  {category.name}
                </h3>
              </div>
              <div className="absolute inset-0 border-2 border-white/20 rounded-2xl group-hover:border-white/40 transition-colors duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesGrid;
