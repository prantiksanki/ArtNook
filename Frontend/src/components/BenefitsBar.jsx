import { Gift, Truck, RefreshCw } from 'lucide-react';

const BenefitsBar = () => {
  const benefits = [
    {
      icon: <Gift size={32} />,
      title: 'Exclusive Freebies',
      description: 'Special gifts with every order',
    },
    {
      icon: <Truck size={32} />,
      title: 'Free Shipping',
      description: 'On orders over $50',
    },
    {
      icon: <RefreshCw size={32} />,
      title: 'Easy Returns',
      description: '30-day hassle-free returns',
    },
  ];

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center group hover:transform hover:scale-105 transition-all duration-300"
            >
              <div className="text-accent-rust mb-4 group-hover:text-accent-terracotta transition-colors">
                {benefit.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
              <p className="text-sm text-dark-brown/70">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsBar;
