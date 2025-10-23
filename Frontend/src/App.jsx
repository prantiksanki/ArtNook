import Header from './components/Header';
import Hero from './components/Hero';
import BenefitsBar from './components/BenefitsBar';
import CategoriesGrid from './components/CategoriesGrid';
import NewlyLaunched from './components/NewlyLaunched';
import InstagramSection from './components/InstagramSection';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <BenefitsBar />
      <CategoriesGrid />
      <NewlyLaunched />
      <InstagramSection />
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
