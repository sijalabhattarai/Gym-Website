
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import ClassSchedule from '@/components/ClassSchedule';
import Testimonials from '@/components/Testimonials';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';
import CustomChat from '@/components/CustomChat';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Services />
      <ClassSchedule />
      <Testimonials />
      <ContactForm />
      <Footer />
      <CustomChat />
    </div>
  );
};

export default Index;
