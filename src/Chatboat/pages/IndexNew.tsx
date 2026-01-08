
import { useEffect } from 'react';
import NavbarCh from '../components/NavbarCh';
import { ScrollToTop } from '@/components/common/ScrollToTop';



// import ScrollToTop from '@/components/ScrollToTop';
// import useScrollAnimation from '@/utils/useScrollAnimation';

const Index = () => {
  // Initialize scroll animations
  // useScrollAnimation();

  // Set page title
  useEffect(() => {
    document.title = "Whatapp Marketing";
  }, []);
  
  return (



    <>
    
    
 
       <NavbarCh /> 
      {/* <Hero /> */}
      {/* <Features /> */}
      {/* <HowItWorks />
      <Testimonials />
      <Pricing />
      <FAQ /> */}
      {/* <CTA /> */}
     {/* <ContactUs  />
    <Footer /> */}
      
       <ScrollToTop/> 
   


       </>
  );
};

export default Index;
